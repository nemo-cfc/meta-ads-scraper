# Brief: are website-widget competitors advertising to our target industries?

Paste this file's contents into a new Claude Code session to begin. Written 16 Dec 2026.

## Goal
Verify, with evidence, which competitors run **website chat, voice or AI-agent widget** ads aimed at the industries below, on Google, Meta, LinkedIn and any other platform with a public ad library. Find as many competitors as possible. For each competitor, say whether it targets each industry, and back every "yes" with an ad ID or URL, a date and the ad's wording.

VoiceGun (widget.voicegun.ai) is a voice AI widget for a business's website. Phone AI receptionists are out of scope. If a vendor sells both, count only the ads that promote its website chat or widget.

## Industries (markets: US, Canada outside Quebec, UK)
- First wave: kitchen & bath remodelers and renovators; planned HVAC, plumbing, furnace, boiler and heat-pump installers; law firms (family, estate planning, wills and probate, immigration) and UK solicitors; Canadian immigration consultants.
- Also check: roofing; UK estate & letting agents (and US real estate); wedding & event venues; landscaping & design-build; private schools; any umbrella "home services" or "contractors" targeting.

## Competitor seeds
- Earlier Meta teardown: `competitor-ads/website-agents/README.md` lists 24 advertisers and about 80 non-advertisers.
- Vertical vendors to add: Blazeo (formerly ApexChat), Ngage Live Chat, Intaker, LawDroid, Gideon, Smith.ai (chat), Ruby (chat), Juvo Leads, Podium webchat, Birdeye, Broadly, Kenect, Leadferno, LeadTruffle, Hatch, Homeflow, Yomdel, Moneypenny (live chat), Structurely, LeaseHawk, Delta Media Group, VenueAI, Perfect Venue, Tripleseat, AddSalt, Finalsite (Ask AI), Mainstay, Ivy.ai, Roofle (RoofQuote PRO), Roofr. Add any others you find by searching "AI chatbot / live chat for <industry>".
- Mark quote or estimate widgets (such as Roofle and Roofr) as "adjacent, not conversational".

## Data sources
All are Firecrawl Alexandria providers; read each contract first with `alexandria_library_search`. `alexandria_library_read` runs up to 20 calls at a time, so batch them.
- **Google search ads, live:** `dataforseo` `serp/google-organic` returns `paid` items at 1 credit a call. Location codes: US 2840, UK 2826, CA 2124. Run each industry keyword (for example "law firm chatbot", "live chat for law firms", "hvac website chat", "chatbot for contractors", "estate agent live chat", "solicitors live chat", "wedding venue software") in each market.
- **Google ads by domain:** `adyntel` `google/ads` with `extract_text: true`, or `adstransparency-google-com` `suggest` and `list_ads`.
- **A domain's past Google paid keywords:** `dataforseo` `domains/ranked-keywords` with `item_types: ["paid"]`.
- **Bing ads, live:** `searchapi` `bing/ads` (US, GB and CA markets).
- **Meta:** `adyntel` `meta-ads/library/search` (by keyword) and `meta-ads/library/advertiser` (by domain or page).
- **LinkedIn:** `adyntel` `linkedin/keyword-search` and `linkedin/company-ads`.
- **TikTok:** `adyntel` `tiktok-ads/company`.
- Optional: `particle` podcast sponsorships (25 credits a call), only for the biggest vendors.

Expected Firecrawl spend: about 1,500–2,000 credits in total, or 500–800 for a lean pass (Meta and Google only, about 25 competitors).

## Output
1. A CSV at `competitor-ads/industry-ads/matrix.csv`, one row per ad: competitor, platform, market, industry, widget-related (yes/no), ad ID or URL, first and last seen dates, headline and body.
2. A section "Who already advertises to these industries" added to the shortlist artifact https://claude.ai/artifact/6yTuD9nNfVDzCFyam3jhzB. Read it first with the Artifact tool, then publish to that `url`. The section should hold a competitor × industry table (platform badges in each cell, linked evidence) and a list of the competitors checked that showed no industry ads.
3. Commit to branch `claude/sleepy-mayer-shf5l7`.

## Rules
- Every "targets industry X" claim needs an ad that names the industry, or an industry landing page that the ad links to. A vendor's industry page with no ad behind it is not evidence of ad targeting; record it separately.
- An empty result from an ad library means "none found in that library", not "doesn't advertise".
- Meta and Google don't publish spend or targeting for US, UK or Canadian commercial ads. Use dates and the count of live ads as the signal.
