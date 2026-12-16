# Deep ad check: who advertises website chat/AI to our first-wave industries

This check ran on 16 December 2026 and follows `competitor-ads/DEEP-AD-CHECK-BRIEF.md`. The evidence is row by row in [deep-check.csv](deep-check.csv), which has 58 rows.

Scope: only website widgets and website chat count. Phone receptionists, call answering, SMS and re-engagement tools, and AI-search agencies are listed as `excluded`.

## Matrix

| Industry | US | Canada (outside Quebec) | UK |
|---|---|---|---|
| **Remodel / kitchen & bath / renovation / fitters** (incl. roofing) | **Confirmed:** ZipTier (Meta, Google, LinkedIn); StoneSystems (website AI chatbot bundle for contractors). **Targets without ads:** CrafterQ (Google ads live, text unreadable) | **No sign** (ZipTier showed 1 Google ad in CA in Nov, text unreadable) | **No sign** |
| **HVAC / plumbing / furnace, heat pump / boiler** | **Targets without ads:** Hyperleap, Foxxr, Onvert, SchedulingKit, Podium webchat, LeadTruffle, Leadferno. **Excluded:** Podium Operator, FirstQuote, Hatch, Couplr (phone or SMS) | **Confirmed:** ZipTier (Meta HVAC ad, ad 1187071566997927) | **No sign.** **Excluded:** Scale Certified (voice-first kit sold to agencies), GrandRanker |
| **Law** (family, estate, immigration / lawyers & immigration consultants / solicitors) | **Confirmed:** ZipTier (law-firm ad, general law); Ignition Systems ("AI-responsive website", law firms). **Targets without ads:** Intaker, Ngage, Gideon, LawDroid, CaseYak, AttorneyConnect, SiteGPT, LiveChat, Elfsight. **Excluded:** Smith.ai, Blazeo/ApexChat, intakeIQ, Lawtte, Legal Touch AI and other phone receptionists | **No sign** | **Targets without ads:** FastBots (Google ads live, text unreadable), Intellistart (live ads sell its agency, not chat), IMsupporting (Google ads, text unreadable) |

What this means:
- Only three advertisers have live ads that name one of these industries and sell website chat or AI: ZipTier, StoneSystems and Ignition Systems. ZipTier is the only one running industry-specific ads across markets.
- No confirmed ad names family law, estate planning or immigration specifically. The law-firm ads from ZipTier and Ignition are general.
- Canada has a single confirmed HVAC ad. The UK has none.
- Most law-specialist chat vendors (Intaker, Ngage, Gideon, CaseYak) have industry pages but no ads we could see.

## What was searched

Vendors: 36 domains, plus advertisers found through keyword searches.
- The seed vendors came from the brief.
- More came from Upspring `find_similar_advertisers` on ZipTier (Intaker failed, see below), from web searches for law, HVAC and UK chat vendors, and from the keyword sweep.

Searches per vendor:
- **Meta:** adyntel `meta-ads/library/advertiser`, live ads, by domain. Where the domain returned nothing, the search was repeated by Facebook page id from Upspring.
- **Google:** adstransparency `list_ads`.
  - By domain with region "anywhere", for all vendors.
  - By region (US, CA, GB) for ZipTier, CrafterQ, Intellistart, IMsupporting and FastBots.
- **Google paid keywords:** DataForSEO `domains/ranked-keywords`, paid only. That is 72 calls: 36 domains × US and UK.
- **LinkedIn:** adyntel `linkedin/company-ads`, live, for all 36 domains.

Meta keyword sweep: 61 keyword searches across the US, Canada and GB, plus 14 advertiser lookups by page id.
- New in this pass: 43 phrases, such as "AI receptionist law firm", "website chat attorneys", "AI sales rep contractors", "AI chat furnace" (CA), "website chat solicitors" (GB) and "boiler installer AI chat" (GB).
- Reused: 18 phrases from the first pass.
- An ad counted as a hit when its copy had both a product word and an industry word. Hits were then grouped by advertiser and read by hand.

## What failed or came back empty

- **DataForSEO paid keywords:** 33 of the 36 domains have no paid keywords in the US or UK. Only Moneypenny, LiveChat and Birdeye had any, and none were industry keywords. Most of these vendors are too small for the database to sample.
- **Google Transparency:** previews are images or rendered video, so the ad text can't be read, and `regions` is null for non-political ads. Region was checked by filtering for each region instead, which shows where an ad ran but not what it said. Google ads therefore confirm an industry only when the same ad also appears on Meta.
- **Adyntel Meta by domain** returned 0 for many vendors that do have Facebook pages. Lookup by page id fixed a few, but most still had no live ads.
- **Meta country:** the library shows no country for each ad. The market comes from which country search found the ad, and ads found by advertiser lookup have no market (ZipTier's law ad is assumed to be US).
- **Upspring:** Intaker was "not found" in `find_similar_advertisers`. It could be onboarded, but that was not done because it needs your approval.
- **Two first-pass Meta calls** returned provider errors.
- **UK and Canada keyword searches** returned almost no product-plus-industry ads. 12 of the 14 GB phrases had no hit.

## Limits

- **Meta targeting can't be seen outside the EU.** For US, Canadian and UK ads the library doesn't show targeting or reach, only that the ad ran. Market is inferred from the country searched.
- **Google results vary by place and time.** Transparency Center and SERP snapshots depend on region and date, so this is a snapshot taken on 16 December 2026.
- "No sign" means nothing was visible in these sources. It does not mean the vendor does not sell to the industry.
- Agency bundles (StoneSystems, Ignition Systems) were counted as confirmed because the ad sells a website AI chat. They are resellers rather than widget vendors.
- Industry pages were found by web search and URL. Not every page was opened, and the pages for Yomdel and Juvo were not checked.
