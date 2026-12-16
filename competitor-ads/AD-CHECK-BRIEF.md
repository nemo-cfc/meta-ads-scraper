# Brief: find two website-widget advertisers per industry (basic pass)

Work on branch `claude/sleepy-mayer-shf5l7` of nemo-cfc/meta-ads-scraper. Keep this pass small: aim for about 10 turns, and batch lookups.

## Goal
For each industry and market below, find **two competitors currently running ads for a website chat, voice or AI-agent widget aimed at that industry**, or confirm that fewer than two exist. Stop searching an industry and market once two are confirmed.

- **Context:** VoiceGun (widget.voicegun.ai) is a voice AI widget for a business's website.
- **Out of scope:** phone AI receptionists, such as Onecom Halo, Becki, Rosie and Smith.ai's receptionist ads. A vendor that sells both counts only for ads promoting its website chat or widget.

## Industries
Markets: US, Canada outside Quebec, UK.
1. Kitchen & bath remodelers and renovation contractors (UK: kitchen and bathroom fitters)
2. HVAC, plumbing, furnace, boiler and heat-pump installers
3. Law firms (family, estate planning, immigration), UK solicitors, Canadian immigration consultants
4. Optional, only if turns remain: plumbers and electricians

## Method
All calls go through Firecrawl `alexandria_library_read`, up to 20 calls per request. Read each provider's contract once with `alexandria_library_search` before using it.
1. **Google search ads, live.** Use `dataforseo` `serp/google-organic`; keep only the items with `type: "paid"`. Options: `language_code: "en"`, and `location_code` 2840 for the US, 2124 for Canada or 2826 for the UK. Run about 4 keywords per industry and market:
   - Remodel: "chatbot for contractors", "website chat for contractors", "ai chatbot for remodeling companies", "ai receptionist for contractors website"
   - HVAC and plumbing: "hvac chatbot", "hvac website chat", "plumbing chatbot", "ai chat for home services". UK extras: "chatbot for heating engineers", "live chat for plumbers".
   - Law: "law firm chatbot", "live chat for law firms", "legal intake chatbot", "ai receptionist for law firms". UK: "live chat for solicitors", "solicitors chatbot". Canada: "chatbot for immigration consultants".
2. **Meta ad library by keyword.** Use `adyntel` `meta-ads/library/search` with the same themes, for example "chatbot for contractors", "AI chat HVAC", "live chat law firm", "AI website assistant lawyers", "solicitors live chat".
3. **Confirm each candidate.** Pull its ads with `adyntel` `meta-ads/library/advertiser` (`company_domain`), or `adyntel` `google/ads` (`company_domain`, `extract_text: true`). An ad counts only if both of these hold:
   - the ad or its landing page names the industry;
   - the product is a website widget.
4. **Starting candidates to check first:**
   - Law: Blazeo, Ngage Live Chat, Intaker, LawDroid, Gideon, Smith.ai chat, Juvo Leads; UK: Moneypenny live chat, Yomdel.
   - Home services: Podium webchat, Leadferno, LeadTruffle, Hatch, Broadly, Kenect, Birdeye.
   - From our earlier Meta teardown (`competitor-ads/website-agents/README.md`): Mainstay Front Desk, CrafterQ, Tidio.

## Output
1. Write `competitor-ads/industry-ads/two-per-industry.csv`, one row per confirmed ad, with these columns: industry, market, competitor, platform, ad_id_or_url, first_seen, last_seen, headline_or_text, landing_url.
2. Add a short section, "Who already advertises to these industries", to the artifact https://claude.ai/artifact/6yTuD9nNfVDzCFyam3jhzB. First read it with the Artifact tool (`action: read`), then publish to that `url`. The section is one table with industries as rows and US / Canada / UK as columns. Each cell holds up to two linked competitors, or "fewer than two found".
3. Commit and push to `claude/sleepy-mayer-shf5l7`.

## Rules
- An empty search means "none found in that library", not "doesn't advertise".
- A vendor's industry landing page with no ad behind it is not ad evidence. You may note it separately.
- Meta and Google show no spend or targeting for US, UK or Canadian ads, so report dates and whether the ad is live.
