/**
 * Import Ad Library records captured outside the browser scraper (e.g. a third-party
 * Ad Library API returning Meta's `snapshot` shape) into normal runs, one run per
 * advertiser page. Media is downloaded exactly as a browser run would, so the
 * resulting runs work with the web UI, `analyze` and `report`.
 *
 *   npx tsx src/import-json.ts --pages 1457896924071025=becki,... file1.json file2.json
 */
import { readFileSync } from 'node:fs';
import { parseArgs } from './lib/args.ts';
import { ensureDirs } from './config.ts';
import type { Ad, Creative, RunMeta } from './types.ts';
import { defaultFilters, snapshotUrl } from './scraper/url.ts';
import { downloadAdMedia } from './download/media.ts';
import { createRun, saveAd, updateRun, writeIndexCsv } from './download/store.ts';

const args = parseArgs(process.argv.slice(2));
const pages = new Map(
  (args.list('pages') ?? []).map((pair) => {
    const [id, label] = pair.split('=');
    return [id!, label ?? id!] as const;
  }),
);
const files = process.argv.slice(2).filter((a, i, all) => !a.startsWith('--') && all[i - 1] !== '--pages');

/* eslint-disable @typescript-eslint/no-explicit-any */
function collectRecords(node: any, out: any[]): void {
  if (Array.isArray(node)) {
    for (const item of node) collectRecords(item, out);
  } else if (node && typeof node === 'object') {
    if (typeof node.ad_archive_id === 'string' && node.snapshot) {
      out.push(node);
      return;
    }
    for (const value of Object.values(node)) collectRecords(value, out);
  }
}

function toAd(r: any): Ad {
  const s = r.snapshot ?? {};
  const creatives: Creative[] = [];
  for (const v of s.videos ?? []) {
    const url = v.video_hd_url || v.video_sd_url;
    if (url) creatives.push({ kind: 'video', url, thumbnailUrl: v.video_preview_image_url ?? undefined });
  }
  for (const img of s.images ?? []) {
    const url = img.original_image_url || img.resized_image_url;
    if (url) creatives.push({ kind: 'image', url });
  }
  for (const c of s.cards ?? []) {
    const video = c.video_hd_url || c.video_sd_url;
    const url = video || c.original_image_url || c.resized_image_url;
    if (!url) continue;
    creatives.push({
      kind: video ? 'video' : 'image',
      url,
      thumbnailUrl: video ? c.video_preview_image_url ?? undefined : undefined,
      title: c.title || undefined,
      body: c.body || undefined,
      caption: c.caption || undefined,
      linkUrl: c.link_url || undefined,
      ctaText: c.cta_text || undefined,
    });
  }
  return {
    adArchiveId: r.ad_archive_id,
    pageId: r.page_id ?? s.page_id,
    pageName: r.page_name ?? s.page_name,
    pageProfileUrl: s.page_profile_uri,
    body: s.body?.text || undefined,
    title: s.title || undefined,
    caption: s.caption || undefined,
    linkUrl: s.link_url || undefined,
    ctaText: s.cta_text || undefined,
    ctaType: s.cta_type || undefined,
    displayFormat: s.display_format || undefined,
    isActive: r.is_active,
    startDate: r.start_date ?? undefined,
    endDate: r.end_date ?? undefined,
    publisherPlatforms: r.publisher_platform ?? [],
    impressionsText: r.impressions_with_index?.impressions_text ?? undefined,
    spendText: r.spend ?? undefined,
    currency: r.currency ?? undefined,
    snapshotUrl: snapshotUrl(r.ad_archive_id),
    creatives,
    capturedAt: new Date().toISOString(),
  };
}

async function main(): Promise<void> {
  ensureDirs();
  const records: any[] = [];
  for (const file of files) collectRecords(JSON.parse(readFileSync(file, 'utf8')), records);

  const byPage = new Map<string, Map<string, Ad>>();
  for (const r of records) {
    const pageId = r.page_id ?? r.snapshot?.page_id;
    if (!pages.has(pageId)) continue;
    const ads = byPage.get(pageId) ?? new Map<string, Ad>();
    if (!ads.has(r.ad_archive_id)) ads.set(r.ad_archive_id, toAd(r));
    byPage.set(pageId, ads);
  }

  const stamp = new Date().toISOString().slice(0, 16).replace(/:/g, '');
  for (const [pageId, label] of pages) {
    const ads = [...(byPage.get(pageId)?.values() ?? [])].sort(
      (a, b) => (b.startDate ?? 0) - (a.startDate ?? 0),
    );
    const slug = `${stamp}-${label}-ALL`;
    const meta: RunMeta = {
      slug,
      filters: defaultFilters({ viewAllPageId: pageId, activeStatus: 'all', limit: ads.length }),
      startedAt: new Date().toISOString(),
      adCount: ads.length,
      downloadedCount: 0,
      analyzedCount: 0,
    };
    createRun(meta);
    let downloaded = 0;
    let failed = 0;
    for (const ad of ads) {
      const res = await downloadAdMedia(slug, ad);
      downloaded += res.downloaded;
      failed += res.failed;
      for (const e of res.errors) console.warn(`   ! ${e}`);
      saveAd(slug, ad);
    }
    writeIndexCsv(slug, ads);
    updateRun(slug, {
      finishedAt: new Date().toISOString(),
      adCount: ads.length,
      downloadedCount: downloaded,
      stopReason: 'imported: all ads (active + inactive)',
    });
    console.log(`${label}: ${ads.length} ads, ${downloaded} files downloaded, ${failed} failed -> ${slug}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
