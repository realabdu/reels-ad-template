# B-roll manifest

Status: complete (v2). 67 screenshots and 8 clips, all looked at. Captured 12 December 2026 (file dates).

## How to use

- Copy the file you need into your own ad folder (`ads/<slug>/...`) and reference the copy. Do not edit or move anything in `broll/`.
- The clips (`*/video/`) are not in git, like the footage: they stay on the disk they were captured on. The stills and this file are in git.
- Rectangles are `[x, y, width, height]` in the **original file's pixels**, origin top-left. Text boxes were measured by OCR (within about 5 px, already padded a little). Boxes around pictures, phones, buttons and cards were measured on reduced copies (within about 20 px): leave a margin when you ring them.
- "Clean" means: no cookie banner, no popup, no login wall, nothing that matters cut off.
- Wording in quotes is copied from the picture. Do not claim more than the quoted words say.
- Everything is English unless the file is under `pricing/ar/`. All prices are Saudi riyal, per month.
- Source URLs are given only where the files themselves show them. Otherwise "source: not recorded".
- **Three things to know before you pick:**
  1. `pricing/price-*.png` cut the bottom of the price digits. Do not use them; crop the price from `card-*.png`.
  2. The plan cards list "Projects" only from Plus up, but the comparison table on the same page shows Projects on all four plans. Do not say projects are Plus-only.
  3. No clip is vertical, and `openai-dots-launch-film.mp4` is nearly all actors. For product pictures use the five "Your dot can …" films, the blog hero clip and the mobile demo.

## Facts on the pages

**Plans and prices as shown (pricing page, Individual tab):**

| Plan | Tagline | Price as shown | Arabic page |
|---|---|---|---|
| Free | "Intelligence for everyday tasks" | "SAR 0 / month" | "Free (المجانية)" · "0 ر.س. / شهر" |
| Go | "Expanded access" | "SAR 35 / month" | "35 ر.س. / شهر" |
| Plus | "Do more with advanced intelligence" | "SAR 90 / month" | "90 ر.س. / شهر" |
| Pro | "Maximize your productivity" | "From SAR 430 / month" | "ابتداءً من 430 ر.س. / شهر" |

**Which plans list Dots, in these words:**

- Free: not listed on the card. Comparison table, row "Dots": "—".
- Go: not listed on the card. Comparison table: "—".
- Plus: "Dots, your proactive assistant" (Arabic: "dots، مساعدك الاستباقي"). Comparison table: check mark. Footnote under the card: "Dots include extended usage for a limited time." (Arabic: "تمنحك الخطة حدودًا أعلى لاستخدام dots لفترة محدودة.")
- Pro: "Dots that can take on more" (Arabic: "dots قادرة على تولّي المزيد من المهام"). Comparison table: check mark. Same footnote (Arabic: "تتضمن dots حدود استخدام أعلى لفترة محدودة.").
- The @OpenAI post adds Business and Enterprise: "Dots are now included in Plus, Pro, Business, and Enterprise plans worldwide."

**Other lines editors asked about:**

| Topic | Free | Go | Plus | Pro |
|---|---|---|---|---|
| Image creation (cards) | "Limited image creation" | "More image creation" | "More complex and accurate image creation" | "Unlimited and faster image creation" (footnote: "Unlimited subject to abuse guardrails.") |
| Image generation (table) | "Limited" | check | check | check |
| Image generation with Thinking (table) | — | — | check | check |
| Projects (cards) | not listed | not listed | "Projects, scheduled tasks, and custom GPTs" | "Expanded projects, tasks, and custom GPTs" |
| Projects (table) | check | check | check | check |
| Scheduled tasks (table) | — | check | check | check |
| API credits (cards) | not listed | not listed | not listed | "Up to SAR 2,150 in monthly API credits to build your own apps and agents.****" |
| Monthly API credits (table) | — | — | — | "SAR 430 with Pro 100, SAR 900 with Pro 200, or SAR 2,150 with Pro 500.****" |
| Model named on the card | "Unlimited text chats with GPT-6" | (none) | "Advanced reasoning models with GPT-6.3" | "Pro reasoning powered by GPT-6 Astra" |

- The four-asterisk footnote, in full: "****Activation and eligibility requirements apply. First grant is prorated. Unused credits expire at the end of the applicable billing cycle. Annual Business plans receive credits annually. The API credit benefit is subject to change or discontinuation, including credit amounts and future renewals. More information available here." So say "up to", never a flat amount.
- Pro card also says "Your choice of 3 usage tiers" (the table names them Pro 100, Pro 200, Pro 500).
- Go card footnote: "This plan may include ads." Plus card footnote: "Limits apply."

**The official announcement (X, @OpenAI, "5:39 PM · Dec 2, 2026", 16.7K likes, 1.5K replies):**

> Dots are now included in Plus, Pro, Business, and Enterprise plans worldwide.
>
> Yes, even for the EU, the UK, Iceland, Norway, Switzerland, and Liechtenstein.
>
> Rolling out now in ChatGPT.
>
> openai.com/index/bringing…

**The earlier launch post (X, @OpenAI, "8:19 PM · Sep 29, 2026", 37.9K likes, 2.3K replies):**

> Introducing dots, powered by GPT-6 Astra.
>
> Remarkably capable, always-on agents built to handle everything.

**What OpenAI's pages say a dot can do.** Page "Bringing dots to more people in ChatGPT" (December 2, 2026), subline "Now with ChatGPT Plus, you get a remarkably capable, proactive assistant."

"In everyday life, your dot will:"
- "Save you money by catching an unexpected increase in your internet bill and look for a better deal."
- "Notice that a TV you bought a few weeks ago is on sale for $300 cheaper, check the store's price-match policy, and start a refund request once you approve."
- "Keep an eye out for apartments across websites that match your budget and preferences."
- "Spot a scheduling conflict at the volunteer event you're organizing and help rearrange shifts."
- "Help you build a website and create a launch video to get your side hustle off the ground, then keep looking for leads as your business grows."

"At work, that same proactive help means your dot can:"
- "Find a promising lead overnight and help you tailor your pitch, update your deck, edit a short demo, and identify a partner who could help you win the deal."
- "Flag a bug that could disrupt your launch and help fix it before your announcement goes out."
- "Keep your sales pipeline moving by tracking what you've promised each prospect, flagging deals that go quiet, and drafting follow-ups that pick up where you left off."

"Your dot spots what needs to be done and helps take care of it, so you can focus on what matters to you."

Apps (section "Dots work with the apps and websites you already use"): "You can connect your email and calendar from Google, Microsoft, or iCloud and add Google Drive for your files." · "Ask it to book a reservation with OpenTable, order groceries through Instacart, dinner from DoorDash, or restock essentials or find the perfect gift from Walmart, Best Buy, or Shop. At work, your dot can create designs in Figma, pull updates from HubSpot and Atlassian, or upload files to Microsoft Sharepoint or Google Drive." · "You can browse the full list of 10,000+ plugins in ChatGPT in the Plugin directory."

Activity view: "See what your dot is working on and what it's keeping an eye on in the background." The text above it ends: "… what's in progress across ChatGPT, Slack, and text, and what your dot is keeping an eye on in the background. You can also review recent results and delete tasks you no longer want it to handle."

Control (`openai-dots-privacy-controls-original.png`): "Choose what your dot can access" · "Set your own rules" (example rule: "Always ask me before sending emails") · "Choose when your dot acts" (the dot says: "Nothing has been sent yet. Let me know if you are ready to send.").

Mobile: "We're also rolling out an updated mobile experience for all Plus, Pro, and Business users that makes it faster to get to your dot and the parts of ChatGPT you use the most. You can pin your favorite features to the tab bar, and click into the new More tab to discover more of what ChatGPT can do."

Launch page "Introducing dots" (September 29, 2026): "Dots are remarkably capable, always-on agents built to handle everything." Note on the page: "Update on November 3, 2026: We're expanding the family of frontier models that power dots to include GPT-6.1 Terra. Your dot can draw on different models for different parts of its work."

In the clips the dot always asks before it acts: it shows a draft with a "Review draft" button and sends only after the user says so. Its own work on websites is shown in a window titled "<name>'s computer" with a pill "<name> has control · Take over".

---

## dots/

| File | Pixels | What it shows | Clean? |
|---|---|---|---|
| `x-dots-plus.png` | 1652 x 2162 | The @OpenAI post of Dec 2, 2026 (Dots in Plus, Pro, Business, Enterprise), as an embedded-post card on white. Video preview: salmon, "keep your business moving", orange dot with a magnifier | Yes. A blue play button and a "Watch on X" pill sit on the video preview and the play button covers part of its caption. No login wall |
| `x-dots-launch.png` | 1652 x 1802 | The @OpenAI launch post of Sep 29, 2026, same card style | Text clean. The video preview is a dark blurred frame with a play button: do not show it large |
| `openai-dots-plus-page-hero.png` | 2880 x 1800 | Top of OpenAI's page "Bringing dots to more people in ChatGPT": white cloud-shaped dot with two eyes, date, headline, subline, "Meet your dot" button, OpenAI nav bar | Yes |
| `openai-dots-plus-page-hero-crop.png` | 1900 x 1500 | The same hero without the nav bar (= `[490, 200, 1900, 1500]` of the file above) | Yes. Best single "it is official" still |
| `openai-dots-plus-page-what-dots-do.png` | 2880 x 1800 | The two bullet lists with nav bar and the page's side menu | Usable. Faded tops of the prompt cards along the bottom edge (below y = 1640); use the crop |
| `openai-dots-plus-page-what-dots-do-crop.png` | 1440 x 1480 | The two bullet lists only, black on white (= `[720, 140, 1440, 1480]` of the file above) | Yes. Text-heavy: zoom on one bullet at a time |
| `openai-dots-plus-page-prompt-cards.png` | 2880 x 1800 | Three prompt cards in a carousel, and below them the top of the use-case video row | Partly. Cards at the far left and right are cut and faded; video tiles are cut at the bottom |
| `openai-dots-plus-page-prompt-cards-crop.png` | 2240 x 480 | The three whole prompt cards only (= `[420, 300, 2240, 480]` of the file above) | Yes |
| `openai-dots-plus-page-usecase-videos.png` | 2880 x 1800 | Row of use-case video tiles (centre: light blue "find your dream apartment", player bar "00:00 | 00:32") and the paragraph on the updated mobile experience | Partly. Left and right tiles cut off; a faint play triangle sits on the centre title |
| `openai-dots-plus-page-activity-view.png` | 2880 x 1800 | Page section with the two-phone activity picture, its caption, then the next heading | Yes, but the phones are small. Use the original below |
| `openai-dots-activity-view-original.png` | 1920 x 1080 | The two-phone picture alone on light blue: left phone "Dot" task list, right phone "Rivera cabinet delivery" progress, white dot with a cursor | Yes. 16:9. Strong product still. Phones run off the bottom by design |
| `openai-dots-plus-page-apps.png` | 2880 x 1800 | Section "Dots work with the apps and websites you already use": three paragraphs, a logo strip (JB Hi-Fi, Carrefour, Gumtree, MakeMyTrip, ixigo), the plugins line | Yes |
| `openai-dots-privacy-controls-original.png` | 1920 x 1080 | Three phones on pink under the captions "Choose what your dot can access", "Set your own rules", "Choose when your dot acts" | Yes. 16:9. English captions are part of the picture |
| `openai-dots-launch-page-hero.png` | 2880 x 1800 | Top of the launch page "Introducing dots": grey-blue ring logo, date "September 29, 2026", buttons "Create your dot" / "Contact sales", "Listen to article 8:20", the Nov 3 update note | Yes. The last text line at the bottom edge is cut |
| `openai-dots-carousel-analysis-original.png` | 3819 x 2148 | Product picture on light green: desktop chat with frog dot "Todd" on the left, a Gmail draft "Coating study: repeat-test findings" with a chart on the right | Yes. 16:9. A dot drafting an email |
| `openai-dots-carousel-content-original.png` | 3819 x 2148 | Product picture on lilac: phone with an Instagram-style post "Look closer." and a phone chat with pink heart dot "Jojo" | Yes. 16:9. The sample post shows a woman's face |
| `openai-dots-carousel-feedback-original.png` | 3819 x 2148 | Product picture on pink: chat with dot "Iggy" (headphones) next to a dark app "fieldnotes", iOS beta release checklist | Yes. 16:9. Developer use case |
| `openai-dots-carousel-launch-original.png` | 3819 x 2148 | Product picture on light blue: chat with blue dot "Felipe" (beret) next to a slide editor with two variants | Yes. 16:9 |
| `openai-dots-carousel-proposal-original.png` | 3819 x 2148 | Product picture on light yellow: chat with yellow dot "Alfred" (glasses, bow tie) next to a slide "Next steps" | Yes. 16:9 |

Source: the `openai-dots-*` pages are openai.com (OpenAI nav bar in the picture; the X post links to "openai.com/index/bringing…", cut off there). Exact URLs: not recorded. Which page the `*-original.png` pictures came from: not recorded. The `x-*` files are posts by @OpenAI on X; post URLs: not recorded.

### Rectangles and wording, dots/

**`x-dots-plus.png`** (1652 x 2162)
- Avatar + name row ("OpenAI" with gold check, "@OpenAI · Follow"): `[50, 40, 565, 140]`; avatar alone `[52, 42, 135, 135]`; X logo `[1528, 43, 68, 66]`
- Post text, all three paragraphs: `[45, 220, 1340, 510]`
- Paragraph 1 "Dots are now included in Plus, Pro, Business, and Enterprise plans worldwide.": `[45, 220, 1340, 150]`
- Paragraph 2 "Yes, even for the EU, the UK, Iceland, Norway, Switzerland, and Liechtenstein.": `[45, 436, 1340, 145]`
- Paragraph 3 "Rolling out now in ChatGPT.": `[45, 652, 760, 77]`
- Link "openai.com/index/bringing…": `[45, 796, 770, 77]`
- Media preview: `[51, 903, 1550, 873]`
- Date line "5:39 PM · Dec 2, 2026": `[45, 1805, 465, 57]`
- Likes "16.7K": `[55, 1915, 215, 70]`; button "Read 1.5K replies": `[51, 2012, 1550, 93]`

**`x-dots-launch.png`** (1652 x 1802)
- Avatar + name row: `[50, 40, 545, 140]`
- Post text: `[45, 220, 1450, 292]`; first line "Introducing dots, powered by GPT-6 Astra.": `[45, 220, 1140, 77]`
- Media preview (dark, blurred): `[51, 544, 1548, 870]`
- Date line "8:19 PM · Sep 29, 2026": `[45, 1445, 490, 58]`; likes "37.9K": `[55, 1562, 210, 62]`

**`openai-dots-plus-page-hero.png`** (2880 x 1800). For the crop file subtract 490 from x and 200 from y.
- Nav bar: `[0, 0, 2880, 125]`; "OpenAI" wordmark `[62, 42, 132, 40]`
- The dot (white cloud, two eyes): `[1228, 368, 420, 460]`
- Date line "December 2, 2026  Product": `[1245, 1004, 392, 44]`
- Headline "Bringing dots to more people in ChatGPT" (two lines): `[845, 1118, 1195, 255]`
- Subline "Now with ChatGPT Plus, you get a remarkably capable, proactive assistant.": `[950, 1410, 982, 50]`
- Button "Meet your dot": `[1293, 1515, 294, 82]`

**`openai-dots-plus-page-what-dots-do-crop.png`** (1440 x 1480). For the full-page file add 720 to x and 140 to y. Wording: see "Facts on the pages".
- "In everyday life, your dot will:": `[40, 22, 445, 52]`
- Bullet, internet bill: `[60, 125, 1280, 105]`
- Bullet, TV $300 cheaper and refund request: `[60, 247, 1310, 115]`
- Bullet, apartments: `[60, 383, 1210, 107]`
- Bullet, scheduling conflict: `[60, 511, 1190, 108]`
- Bullet, website and launch video: `[60, 635, 1260, 112]`
- "At work, that same proactive help means your dot can:": `[38, 814, 840, 52]`
- Bullet, promising lead overnight: `[60, 918, 1260, 108]`
- Bullet, flag a bug: `[60, 1046, 1300, 110]`
- Bullet, sales pipeline: `[60, 1174, 1300, 110]`
- Closing line "Your dot spots what needs to be done …": `[38, 1350, 1350, 108]`

**`openai-dots-plus-page-prompt-cards-crop.png`** (2240 x 480). For the full-page file add 420 to x and 300 to y.
- Card 1 `[27, 24, 687, 370]`: "Help me get an idea off the ground" / "Ask me about an idea I've been wanting to pursue and who I want to reach. Help me build a website and create a short launch video, then keep looking for opportunities to grow it."
- Card 2 `[763, 24, 687, 416]`: "Find my next opportunity" / "Ask me about my business and the kinds of customers I want to reach. Overnight, find a promising prospect, tailor my pitch deck and demo to their needs, and identify a potential partner who could help me win the deal."
- Card 3 `[1499, 24, 687, 416]`: "Catch issues before a launch" / "Ask me what I'm getting ready to launch and when. Review the latest work for anything that could go wrong, walk through the flow and flag the biggest risks, and help me fix them before launch day."
- In the full-page file also: carousel arrows `[1390, 970, 100, 40]`; centre video tile, cut at the bottom `[683, 1072, 1514, 728]`

**`openai-dots-plus-page-usecase-videos.png`** (2880 x 1800)
- Centre tile "find your dream apartment": `[683, 251, 1514, 852]`; its title text `[975, 555, 925, 270]`; player bar "00:00 | 00:32" `[700, 1010, 1480, 60]`
- Left tile, cut ("…n …ill hike", lime, frog): `[0, 251, 634, 852]`; right tile, cut ("stay … schoo…", pink): `[2245, 251, 635, 852]`
- Mobile paragraph: `[755, 1283, 1335, 215]`

**`openai-dots-plus-page-activity-view.png`** (2880 x 1800)
- Picture: `[765, 446, 1350, 760]`; caption "See what your dot is working on and what it's keeping an eye on in the background.": `[765, 1232, 1060, 40]`
- Paragraph above: `[815, 140, 1280, 160]`; next heading: `[765, 1532, 1130, 160]`

**`openai-dots-activity-view-original.png`** (1920 x 1080)
- Left phone: `[226, 158, 680, 922]`; right phone: `[1017, 155, 678, 925]`
- "Dot" header with the dot's face: `[507, 258, 120, 185]`
- Task 1 `[281, 500, 570, 125]`: "Rivera cabinet delivery" / "Delivery is confirmed for tomorrow, 10 AM–noon, and the crew has been not…"
- Task 2 `[281, 710, 570, 125]`: "Open deals & follow-ups" / "3 follow-ups sent and your deal tracker updated. One client replied an…"
- Task 3 `[281, 918, 570, 125]`: "Sonoma campsite watch" / "Your campsite is booked for your first-choice weekend. The confirmation is…"
- Right phone title "Rivera cabinet delivery": `[1162, 396, 368, 42]`; summary "The cabinet delivery is delayed. A revised crew schedule moves installation to Friday.": `[1072, 480, 524, 76]`
- "Progress" list `[1072, 640, 480, 430]`: "Delivery tracking started" (Yesterday · 9:41 AM), "Delivery delay flagged" / "The cabinets won't arrive in time for the original installation." (Today · 10:34 AM), "Schedule revised"
- Floating dot with cursor: `[1484, 573, 248, 290]`

**`openai-dots-plus-page-apps.png`** (2880 x 1800)
- Heading "Dots work with the apps and websites you already use": `[760, 190, 1140, 150]`
- Paragraph 1 (email, calendar, Google Drive): `[757, 395, 1275, 162]`; paragraph 2 (Health and Finances plugins): `[757, 610, 1360, 162]`; paragraph 3 (OpenTable, Instacart, DoorDash, Walmart, Best Buy, Shop, Figma, HubSpot, Atlassian): `[757, 826, 1365, 330]`
- Logo strip: `[236, 1312, 2428, 104]`: JB Hi-Fi `[237, 1314, 102, 100]`, Carrefour `[789, 1314, 152, 100]`, Gumtree `[1279, 1330, 322, 66]`, MakeMyTrip `[1902, 1328, 228, 76]`, ixigo `[2520, 1328, 146, 72]`
- Plugins paragraph ("10,000+ plugins"): `[757, 1578, 1340, 165]`

**`openai-dots-privacy-controls-original.png`** (1920 x 1080)
- Captions: "Choose what your dot can access" `[146, 122, 420, 114]`; "Set your own rules" `[740, 176, 430, 62]`; "Choose when your dot acts" `[1408, 122, 314, 114]`
- Phones: `[98, 312, 514, 768]`, `[703, 312, 514, 768]`, `[1308, 312, 514, 768]`
- Phone 1: "Plugins" list (Installed, Recommended: Gmail, Google …, Health "Monitor your health and wellness"); menu "Chat / Settings / Uninstall" `[274, 727, 304, 206]`
- Phone 2: "Behavior" / "Choose how ChatGPT responds to you and handles tasks for you."; tabs "ChatGPT | Iggy"; "How Iggy handles tasks"; rule box "Always ask me before sending emails" `[736, 820, 448, 136]`
- Phone 3: dot "Iggy"; card "Draft to Priya and Marcus" with "Review draft" `[1340, 578, 372, 188]`; "Nothing has been sent yet. Let me know if you are ready to send." `[1340, 795, 372, 90]`; user bubble "Great! Let's send." `[1590, 912, 194, 66]`

**`openai-dots-launch-page-hero.png`** (2880 x 1800)
- Ring logo: `[1327, 304, 226, 226]`; date line "September 29, 2026  Product  Company": `[1150, 608, 580, 50]`
- Headline "Introducing dots": `[985, 718, 912, 130]`
- Buttons "Create your dot" `[1137, 906, 310, 82]`, "Contact sales" `[1485, 906, 258, 82]`
- "Listen to article 8:20 … Share" bar: `[765, 1180, 1352, 66]`; update note (italic): `[757, 1385, 1360, 220]`

**The five `openai-dots-carousel-*-original.png`** (3819 x 2148 each). Shared layout: app window `[505, 185, 2810, 1765]`, chat on the left from x = 614, second panel on the right to x = 3306.
- `analysis`: chat `[614, 286, 1405, 1656]`; Gmail draft window `[2046, 469, 1236, 1400]`; chart in the draft `[2122, 1023, 1015, 554]`; name tag "Todd · Clarifying the experiment goal" `[1105, 295, 423, 237]`; user bubble "Can you draft an email with the main findings and what we should test next? I need to share it with Diana. Include the plot and a link to the updated study." `[813, 1358, 1165, 197]`; dot's reply "The draft for Diana is ready, with the plot and study link." `[655, 1680, 821, 82]`; big frog, bottom left `[346, 1814, 464, 334]`
- `content`: left phone (post "Look closer. / A conversation about noticing the everyday", account "small.wonders") `[614, 218, 1370, 1930]`; right phone (chat with "Jojo") `[2182, 218, 1023, 1930]`; dot's bubble "The new interview's caption, show notes, and two clip ideas are ready for review, all unpublished." `[2245, 715, 728, 300]`; user bubble "Call it "Look closer." Keep the photo and shorten the caption." `[2537, 1064, 606, 205]`; big heart dot `[3418, 499, 401, 352]`
- `feedback`: chat `[614, 286, 1370, 1656]`; app panel "fieldnotes · iOS beta · Version 1.8.0 · TestFlight · Release checklist" `[1986, 382, 1320, 1560]`; dot's bubble "People are reporting that they can't find the iOS beta checklist after our last deployment. I checked, and it's missing from the sidebar for new users. Want me to fix it?" `[647, 1037, 1146, 164]`; "The sidebar fix is ready for review. The iOS beta checklist for version 1.8.0 is back where it belongs. Review the fix" `[647, 1350, 1146, 194]`; big dot, left edge `[0, 213, 409, 455]`
- `launch`: chat `[614, 286, 1430, 1656]`; slide editor `[2051, 286, 1255, 1656]`; the slide (Variant A "See your day more clearly." / Variant B "Your day, in one view.") `[2100, 867, 1058, 595]`; user bubble "Yes, let's update slide 5 for the daily view. Can you show me a couple of options? I'd like to keep the same look." `[1017, 816, 988, 123]`; big dot, left edge `[0, 1050, 355, 437]`
- `proposal`: chat `[614, 286, 1290, 1656]`; slide editor `[1910, 286, 1396, 1656]`; the slide "Next steps · 500 → 750 seats · $360,000 proposed annual value" `[1953, 791, 1211, 682]`; dot's bubble "Quick update on Alder: they want 750 seats instead of 500. That brings the proposal to $360k a year. Want to walk through what's left to close?" `[655, 1037, 1058, 125]`; big dot, bottom right `[3418, 1869, 401, 279]`

---

## dots/video/

| File | Size, rate, length | Shape | What it is | Burned-in English text? |
|---|---|---|---|---|
| `x-openai-dots-plus-2026-12-02.mp4` | 1920 x 1080, 30 fps, 35.4 s, h264 + aac | 16:9 | The video on the Dec 2, 2026 @OpenAI post: "Your dot can keep your business moving" (orange dot "Iris", a gardening business) | Yes: title cards at start and end; all interface text is English |
| `openai-dots-plus-best-deal.mp4` | 1920 x 1080, 30 fps, 22.9 s, h264 + aac | 16:9 | "Your dot can get you the best deal" (white dot "Dot", a TV price drop, a $300 refund) | Yes, same pattern |
| `openai-dots-plus-dream-apartment.mp4` | 1920 x 1080, 30 fps, 32.0 s, h264 + aac | 16:9 | "Your dot can find your dream apartment" (white dot "Dot", listing found, tour booked) | Yes, same pattern |
| `openai-dots-plus-internet-hike.mp4` | 1920 x 1080, 30 fps, 29.5 s, h264 + aac | 16:9 | "Your dot can spot an internet bill hike" (green frog dot "Todd") | Yes, same pattern |
| `openai-dots-plus-school-logistics.mp4` | 1920 x 1080, 30 fps, 27.2 s, h264 + aac | 16:9 | "Your dot can stay on top of school logistics" (pink dot "Iggy") | Yes, same pattern |
| `openai-dots-launch-blog-hero.mp4` | 1920 x 1080, 30 fps, 27.8 s, h264 + aac | 16:9, one phone in the centre | One continuous phone recording on light green: dot "Todd" texts dinner options, then the ChatGPT app. No people, no title cards | Interface text only. No promo caption |
| `openai-dots-launch-film.mp4` | 1920 x 1080, 30 fps, 146.2 s, h264 + aac | 16:9 | The filmed launch ad: actors in a studio set talking to dots on wall screens. Dark, cinematic | Title "dots" at the start, logo at the end; screens in the set show English |
| `openai-dots-mobile-vnext-demo.mp4` | 1080 x 1350, 60 fps, 20.8 s, h264, **no audio** | 4:5 portrait, the only clip that is not 16:9 | Screen demo of the updated mobile app, dark theme, phone on a blue-violet gradient. No people, no title cards | Interface text only |

Source of the clips: the first is named after the X post; the `openai-dots-plus-*` four match the use-case tiles on the Plus page; the rest are from OpenAI's Dots pages by their names. URLs: not recorded.

Notes for all clips:
- None is vertical. In the five "Your dot can …" films and the X clip the phone sits in the middle of a flat colour, so a centre crop to vertical works for the phone parts. The filmed parts and the "computer" parts need the full width.
- Audio was not listened to (music or voice unknown). Mute it.
- Times are seconds from the start. Ranges marked "cuts" start and end on exact cuts (scene detection). Times inside an animated phone part are within about 1 s: check the frame before you cut.
- **PRODUCT** marks the best ranges: interface only, no face to camera, no big promo caption.

### Shot lists

**`x-openai-dots-plus-2026-12-02.mp4`** (35.4 s), salmon background, orange dot "Iris"
| Time | On screen | Use |
|---|---|---|
| 0.0 – 3.7 | Title cards "Your dot can" then "keep your business moving", orange dot with magnifier | Promo caption. Skip, or 2.5 – 3.6 if you want the official title |
| 3.7 – 6.6 (cuts) | Filmed: hands cutting plants, no face. Notification "Iris 7:41 AM: Morning! Here's your morning brief. Timesheets are approved for payroll. The Trelaw invoice is nine days overdue." | Good: a dot writes to you first. Full width |
| 6.6 – 10.0 | Phone chat. Dot: "Here is your morning brief and what needs your attention: Friday's payroll: The crew's timesheets are in and approved. You're all set. Overdue invoice: The Trelaw's invoice #1048 is nine days overdue. Want me to send them a reminder?" | **PRODUCT** (morning brief) |
| 10.0 – 16.0 | User: "Yes, please send a reminder." Card "Draft to Evan Trelaw" with "Review draft". User: "Looks good. Please send." Dot: "Sent. I'll keep an eye on your inbox for a reply or payment." | **PRODUCT, best range of this clip** (drafts an email, sends after approval) |
| 16.0 – 20.2 | New phone screen (5:23). User: "Just finished at the Bennetts. They want an estimate for the hedges. I'll call you from the truck." Dot: "Sounds good! I will wait for your call." | **PRODUCT** (short) |
| 20.2 – 23.5 (cuts) | White background, black call card "Iris 04:03", caption of the dot's spoken reply "Got it. Let me get started on that estimate." | **PRODUCT** (voice call with a dot) |
| 23.5 – 28.5 (cuts) | Window "Iris's computer": the dot, with a cursor, fills in "Estimate #1052 · Draft – Needs review" in a web app; pill "Iris has control · Take over" | **PRODUCT** (dot working on its own computer in the background). Full width |
| 28.5 – 31.8 (cuts) | Filmed: man on a sofa with a dog, face out of frame. Notification "Iris 6:45 PM: Good evening! The Trelaw's paid invoice #1048. I marked it paid and saved the receipt." | Good closing beat. Full width |
| 31.8 – 35.4 | End card "Meet your dot in" then the ChatGPT logo | Promo caption. Skip |

**`openai-dots-plus-best-deal.mp4`** (22.9 s), light blue background, white dot "Dot"
| Time | On screen | Use |
|---|---|---|
| 0.0 – 3.7 | Title cards "Your dot can" / "get you the best deal" | Skip |
| 3.7 – 6.7 (cuts) | Filmed: man at a clothes rack, head out of frame. Notification "Dot 11:30 AM: The TV you bought last week is $300 less for Black Friday. Want me to ask for the difference back?" | Good. Full width |
| 6.7 – 11.0 | Phone chat. Dot: "The TV you bought last week dropped in price for Black Friday. Want me to request the $300 difference?" User: "Yes, but don't accept store credit or start a return." | **PRODUCT** (price watching) |
| 11.0 – 15.6 | Dot: "I found your order and confirmed that the purchase falls within the retailer's holiday price-adjustment window." Card "Draft to customer support" with "Review draft". User: "Thanks, send it!" | **PRODUCT, best range** (drafts the refund request, waits for approval) |
| 15.6 – 18.8 (cuts) | Filmed: man wrapping a gift. Notification "Dot 12:31 PM: Good news, your $300 refund was approved. Want it to go back to the card you paid with?" | Good. Full width |
| 18.8 – 22.9 | End card "Meet your dot in" / "ChatGPT" | Skip |

**`openai-dots-plus-dream-apartment.mp4`** (32.0 s), light blue background, white dot "Dot"
| Time | On screen | Use |
|---|---|---|
| 0.0 – 3.7 | Title cards "Your dot can" / "find your dream apartment" | Skip |
| 3.7 – 7.3 (cuts) | Filmed: two people packing boxes, faces turned away. Notification "Dot 11:30 AM: I found a one-bedroom that just went on the market for $2,625/month with in-unit laundry and dogs allowed." | Good. Full width |
| 7.3 – 10.0 | Phone chat. Dot: "I found a strong match for your apartment hunt:" with a listing card "482 Grove Street · $2,625/month · 720 sq. ft. · 1 bed / 1 bath" | **PRODUCT** (dot finds a listing) |
| 10.0 – 13.5 | Dot: "There's an open house Saturday at 11 AM, but you have a conflict." User: "Could you email the lease manager and ask if I could come at 9am on Sunday?" Card "Apartment viewing request" with "Review draft" | **PRODUCT** |
| 13.5 – 19.2 | Task page "Apartment search": "Your tour at 482 Grove Street is confirmed for Sunday, December 27 at 9 AM. The one-bedroom is $2,625/month and allows dogs." Progress: Task started, Apartment found, Details confirmed, Tour confirmed | **PRODUCT, best range** (progress of a background task) |
| 19.2 – 23.6 (cuts) | Window "Dot's computer": the dot, with a cursor, adds a calendar event "Tour 482 Grove St"; pill "Dot has control · Take over" | **PRODUCT** (booking on its own computer). Full width |
| 23.6 – 27.7 (cuts) | Filmed: café, people out of focus. Notification "Dot 2:05 PM: Apartment tour confirmed. Sunday, December 27 · 9:00 AM · 482 Grove Street. Added to your calendar. Tour checklist ready" | Good. Full width |
| 27.7 – 32.0 | End card | Skip |

**`openai-dots-plus-internet-hike.mp4`** (29.5 s), lime background, green frog dot "Todd"
| Time | On screen | Use |
|---|---|---|
| 0.0 – 3.7 | Title cards "Your dot can" / "spot an internet bill hike" | Skip |
| 3.7 – 7.6 (cuts) | Filmed: kitchen, person at a coffee machine, no face. Notification "Todd 11:30 AM: Your next internet bill is $40 higher than usual. I'm checking why." | Good. Full width |
| 7.6 – 10.0 | Phone chat. Dot: "I checked your Flintwillow Internet bills in Gmail. Your discount ends this month, so your bill goes from $65 to $105. I'll check rates for the same speed." | **PRODUCT** (bill watching) |
| 10.0 – 13.5 | Dot: "I'm now comparing internet plans with similar speeds to find you the best offer." A browsing card with plan prices | **PRODUCT** |
| 13.5 – 17.5 | Card "Draft to Flintwillow Internet" with "Review draft". Dot: "I found the same speed for $78 a month. Want me to ask Flintwillow to match it?" User: "let's send!" | **PRODUCT, best range** |
| 17.5 – 20.1 | Task page "Bill change watch": Task started, Bill change detected, Renewal terms checked, Price increase confirmed | **PRODUCT** (background task progress) |
| 20.1 – 24.2 (cuts) | Filmed: record player, person behind out of focus. Notification "Todd 3:30 PM: Flintwillow offered $78 a month for six months. That's $27 less each month, same speed, no new contract. Want me to accept?" | Good. Full width |
| 24.2 – 29.5 | End card | Skip |

**`openai-dots-plus-school-logistics.mp4`** (27.2 s), pink background, pink dot "Iggy" with headphones
| Time | On screen | Use |
|---|---|---|
| 0.0 – 4.0 | Title cards "Your dot can" / "stay on top of school logistics" | Skip |
| 4.0 – 7.5 (cuts) | Filmed: adult and child from behind making a packed lunch. Notification "Iggy 11:30 AM: Saturday's game moved up an hour and the setup volunteer can't make it in time." | Good. Full width |
| 7.5 – 10.0 | Phone chat. Dot: "Saturday's game moved to 4:00 PM. Jamie is on setup but said "I can't help until five." I found two parents whose availability fits and drafted a message asking if they can swap with Jamie." | **PRODUCT** |
| 10.0 – 13.5 | Card "Draft to Priya and Marcus" with "Review draft". Dot: "Nothing has been sent yet. Let me know if you are ready to send." User: "Great! Let's send." | **PRODUCT, best range** (asks before sending) |
| 13.5 – 17.9 (cuts) | Window "Iggy's computer": the dot, with a cursor, edits a calendar event "Basketball game", 4:00 PM, "Save changes"; pill "Iggy has control · Take over" | **PRODUCT**. Full width |
| 17.9 – 21.8 (cuts) | Filmed: person in a black hoodie from behind at a basketball game. Notification "Iggy 12:50 PM: Priya confirmed she can cover setup on Saturday. I updated your calendar." | Good. Full width |
| 21.8 – 27.2 | End card "Meet your dot in" / logo | Skip |

**`openai-dots-launch-blog-hero.mp4`** (27.8 s), one continuous take, light green background, phone in the centre (about `[580, 40, 760, 1040]` of the 1920 x 1080 frame), a frog dot peeking in at the left edge
| Time | On screen | Use |
|---|---|---|
| 0.0 – 2.0 | Lock screen "Tuesday, September 29 · 11:30" with a "Priority Notifications" banner from Todd | **PRODUCT** (a dot notifies you first) |
| 2.0 – 10.0 | Text-message thread with Todd: "I noticed Launch Prep has you working through dinner tonight. Here are two options for MB2 around 6 p.m.: Mexican: Cazadores carnitas super burrito, about $29. Thai: Thai Curry basil chicken, rice and fried egg, $41.33. These cart quotes include delivery, fees, tax and a $5 tip allowance each. …" User types and sends "Let's go with Mexican." | **PRODUCT, best range** (the dot reaches you by text message) |
| 10.0 – 14.0 | Keyboard, then the lock and home screen; the ChatGPT app is opened | Transition; usable as "open the app" |
| 14.0 – 20.0 | ChatGPT app, chat with Todd: "I'd focus on the blog now and eat before Launch Prep: 1:30–3:00: Blog work … 4:30–9:00: Launch Prep. All Pacific time. Your connected calendar shows no other afternoon commitments. …" User: "Pull up the dinner option details I picked over text" | **PRODUCT** (plans the day from the calendar) |
| 20.0 – 27.8 | Dot lists the quote: "Burrito: $17.25, Delivery: $0, Service fee: $2.59, Regulatory fee: $2.00, Estimated tax: $1.88, Tip allowance: $5.00 … Grubhub requires login to confirm the final checkout total. … No order has been placed." User: "Ok, let's order this at 6pm. Thanks, Todd" | **PRODUCT** (ordering food; the screen says no order has been placed yet) |

**`openai-dots-mobile-vnext-demo.mp4`** (20.8 s, 1080 x 1350, no audio), one continuous take
| Time | On screen | Use |
|---|---|---|
| 0.0 – 2.0 | Home tab: "Hey there 👋 What's cooking tonight?", a suggestion card slides in, "Ask anything" box, tab bar | **PRODUCT** (new home screen) |
| 2.0 – 4.0 | Two proactive cards: "Your LA Marathon registration needs a quick fix … Want me to draft a reply?" [Draft my reply] and "Rincon looks good for an early surf tomorrow …" [Find a surf window] | **PRODUCT, best range** (proactive suggestions) |
| 4.0 – 8.0 | Prompt typed: "Draft a short reply to Kathy about my LA Marathon registration. …" then the drafted reply "Hi Kathy, Thanks for flagging the missing phone number …" | **PRODUCT** (replying to mail) |
| 8.0 – 10.0 | Side menu: Home, Dot, More, and a list of chats | Usable (where the dot lives in the app) |
| 10.0 – 16.0 | Dot chat: "Thursday's book club moved to Juniper Café at 42 Oak Street. … Want me to update the address and add a note about the entrance?" User: "Did my TV refund come through?" Dot: "Yes, the return tracker shows a refund was issued on Dec 1 for $289.85. …" | **PRODUCT** (dot chat inside the app) |
| 16.0 – 20.8 | "More" tab: grid of Projects, Images, Scheduled, Codex, Plugins, Customize, Health, Finance, Sites; a "Reorder / Pin to tab bar" menu appears | **PRODUCT** (pin features to the tab bar) |

**`openai-dots-launch-film.mp4`** (146.2 s). About 70 short shots in dark wood studio sets: two women and a man talking to dots shown on wall screens. Almost every shot has a face or a body in it, and the interface is only seen on a screen inside the set, small, at an angle, usually with the back of a head in front. **Weakest clip for product b-roll.** Use it only for a second of "big launch" mood.
| Time | On screen | Use |
|---|---|---|
| 0.0 – 4.9 | Wide dark studio, glowing title "dots" | Promo title. Usable as a 1 s mood shot |
| 4.9 – 18.6 | Woman walks in, smiles, touches a green dot on a wall screen; wall of framed screens with dot characters | Person to camera. Skip |
| 18.6 – 20.7 (cuts) | Wall screen close: ChatGPT menu "Your dot, Scheduled, Library, Customize, Explore", no person, wood wall around it | **PRODUCT, the only clean screen shot** (2 s) |
| 20.7 – 31.3 | Faces; framed dots on the wall (blue beret, red triangle, green, yellow "Alfred") with heads in front | Skip |
| 31.3 – 33.7 (cuts) | Purple heart dot with sunglasses fills a screen, dark shoulder at the right edge | Mascot only, no interface |
| 33.7 – 44.5 | Faces. 38.6 – 40.2: screen with Alfred's chat "I've been getting your website ready for the fall launch using your approved designs." 41.0 – 42.7: screen with Felipe's chat "The latest consumer experience numbers came in on Teams. I've been updating your board meeting deck." Both small, with a head in frame | Weak |
| 44.5 – 46.6 (cuts) | Blue screen: the dot's cursor edits a slide "Consumer experience" with a chart, label "Felipe's Computer"; head silhouette at the left | **PRODUCT** (dot working on a deck), dim |
| 49.3 – 51.1 (cuts) | Screen close: Jojo's chat "So I caught the app migration in your Google Meet notes. I've already mapped out the changes."; head silhouette at the right | **PRODUCT**, dim |
| 51.1 – 104.1 | Faces and bodies: woman talking, man cooking in a kitchen set | Skip |
| 104.1 – 106.1 (cuts) | Screen on a stand shows a "board update" slide; woman small at a desk behind | Weak |
| 108.0 – 110.4 (cuts) | Pink screen on a stand in a park set: voice call with a dot (timer, mute and hang-up buttons), blurred shoulder in front | **PRODUCT** (call with a dot), dim |
| 110.4 – 132.5 | Woman on a bench with a phone; man at a counter; 121.9 – 123.9 yellow screen on a stand; 125.5 – 127.5 big screen with Felipe's chat, partly readable | Weak |
| 132.5 – 146.2 | Two people walk out; wide dark studio with the ChatGPT logo | End card. Skip |

---

## pricing/

The ChatGPT pricing page, English, Individual tab, SAR. Title "Pricing", subline "See pricing for our individual, business, and enterprise plans." Source: the brief names chatgpt.com/pricing; no file shows the address bar, so the URL is not recorded in the files. No cookie banner or popup anywhere.

| File | Pixels | What it shows | Clean? |
|---|---|---|---|
| `pricing-plans-en-sar.png` | 2850 x 2830 | Top of the page: ChatGPT nav bar, "Pricing", Individual / Business & Enterprise switch, the four cards complete (= the top 2830 px of the full page) | Yes. Best wide establishing shot. "Log in" / "Sign up for free" buttons top right |
| `pricing-full-en-sar.png` | 2850 x 15292 | The whole page | Clean, but far too tall to show whole. Crop from it; map below |
| `cards-row-en-sar.png` | 5700 x 3506 | The four cards only, at double resolution | Yes |
| `card-free.png` | 1337 x 3506 | Free card (= x 128 to 1465 of the row) | Yes |
| `card-go.png` | 1337 x 3506 | Go card (= x 1497 to 2834 of the row) | Yes |
| `card-plus.png` | 1337 x 3506 | Plus card (= x 2866 to 4203 of the row) | Yes |
| `card-pro.png` | 1337 x 3506 | Pro card (= x 4235 to 5572 of the row) | Yes |
| `price-free.png`, `price-go.png`, `price-plus.png`, `price-pro.png` | 1337 x 760 each | Top 760 px of each card: name, tagline, price | **No. The bottom of the price digits is cut off** (the price runs to y = 779). Use `card-*.png` cropped to `[36, 36, 1268, 800]` instead |
| `line-free-image-creation.png` | 1232 x 164 | Check mark + "Limited image creation" | Yes |
| `line-go-image-creation.png` | 1232 x 164 | "More image creation" | Yes |
| `line-plus-dots.png` | 1232 x 164 | "Dots, your proactive assistant" | Yes |
| `line-plus-dots-extended-usage-note.png` | 1232 x 212 | Grey footnote "Dots include extended usage for a limited time." (no check mark) | Yes |
| `line-plus-image-creation.png` | 1232 x 256 | "More complex and accurate image creation" (two lines) | Yes |
| `line-plus-projects.png` | 1232 x 256 | "Projects, scheduled tasks, and custom GPTs" (two lines) | Yes |
| `line-pro-dots.png` | 1232 x 164 | "Dots that can take on more" | Yes |
| `line-pro-image-creation.png` | 1232 x 164 | "Unlimited and faster image creation" | Yes |
| `line-pro-projects.png` | 1232 x 256 | "Expanded projects, tasks, and custom GPTs" (two lines) | Yes |
| `line-pro-usage-tiers.png` | 1232 x 164 | "Your choice of 3 usage tiers" | Yes |
| `line-pro-api-credits.png` | 1232 x 256 | "Up to SAR 2,150 in monthly API credits to build your own apps and agents.****" (two lines) | Yes |
| `table-features-en-sar.png` | 2140 x 4620 | The "Features" block of the comparison table: header Free / Go / Plus / Pro and 36 rows from "ChatGPT Work" to "Monthly API credits" | Yes. Tall; crop rows |
| `table-dots.png` | 2140 x 216 | Header + row "Dots": — / — / check / check | Yes. Best proof that Dots start at Plus |
| `table-image-generation.png` | 2140 x 328 | Header + "Image generation" (Limited / check / check / check) + "Image generation with Thinking" (— / — / check / check) | Yes |
| `table-projects-scheduled-tasks.png` | 2140 x 328 | Header + "Projects" (check on all four) + "Scheduled tasks" (— / check / check / check) | Yes |
| `table-api-credits.png` | 2140 x 372 | Header + "Monthly API credits": — / — / — / "SAR 430 with Pro 100, SAR 900 with Pro 200, or SAR 2,150 with Pro 500.****" | Yes |

In the `line-*` files the check mark is at about `[55, 45, 70, 75]` and the text starts at x = 190.

### Rectangles and wording, pricing/

**`card-plus.png`** (1337 x 3506). The card outline is `[36, 36, 1268, 3434]` in every card file. In `cards-row-en-sar.png` the same boxes apply with x + 2866.
- Name "Plus": `[100, 125, 240, 105]`; tagline "Do more with advanced intelligence": `[100, 285, 1090, 78]`
- Price "SAR 90 / month": `[100, 630, 850, 160]`; "SAR 90" alone: `[100, 630, 640, 160]`
- Button "Get Plus": `[104, 887, 1128, 168]`
- "Everything in Go and:": `[100, 1160, 690, 85]`
- "Advanced reasoning models with GPT-6.3": `[100, 1415, 990, 155]`
- **"Dots, your proactive assistant": `[100, 1642, 900, 86]`**
- "Expanded messages and uploads": `[100, 1782, 1000, 80]`
- "More complex and accurate image creation": `[100, 1922, 860, 172]`
- "Expanded deep research": `[100, 2154, 780, 80]`
- "Expanded memory and context": `[100, 2294, 950, 80]`
- "Projects, scheduled tasks, and custom GPTs": `[100, 2434, 910, 162]`
- "Expanded Codex usage": `[100, 2666, 750, 86]`
- "Early access to new features": `[100, 2806, 870, 86]`
- "Limits apply.": `[95, 3100, 330, 76]`
- "Dots include extended usage for a limited time.": `[95, 3232, 860, 136]`

**`card-pro.png`** (row: x + 4235)
- Name "Pro": `[100, 125, 200, 105]`; tagline "Maximize your productivity": `[100, 285, 830, 78]`
- "From": `[96, 512, 165, 68]`; price "SAR 430 / month": `[100, 630, 960, 160]`; "From" and price together: `[96, 512, 965, 280]`
- Button "Get Pro": `[104, 887, 1128, 168]`
- "Everything in Plus and:": `[100, 1165, 720, 80]`
- "Your choice of 3 usage tiers": `[100, 1415, 840, 85]`
- "Pro reasoning powered by GPT-6 Astra": `[100, 1551, 1125, 85]`
- "Longer ChatGPT and Codex sessions.": `[100, 1691, 1100, 85]`
- **"Dots that can take on more": `[100, 1831, 840, 85]`**
- "Unlimited and faster image creation": `[100, 1971, 1050, 85]`
- "Maximum deep research": `[100, 2111, 780, 80]`
- "Maximum memory and context": `[100, 2251, 945, 80]`
- "Expanded projects, tasks, and custom GPTs": `[100, 2391, 905, 162]`
- "Research preview of new features": `[100, 2623, 1000, 85]`
- "Up to SAR 2,150 in monthly API credits to build your own apps and agents.****": `[100, 2763, 1125, 172]`
- "Unlimited subject to abuse guardrails. Learn more": `[95, 3032, 955, 132]`
- "Dots include extended usage for a limited time.": `[95, 3232, 860, 136]`

**`card-free.png`** (row: x + 128)
- Name "Free": `[100, 125, 245, 105]`; tagline "Intelligence for everyday tasks": `[100, 285, 925, 78]`; price "SAR 0 / month": `[100, 630, 740, 160]`; button "Get Free": `[104, 887, 1128, 168]`
- "Unlimited text chats with GPT-6": `[100, 1168, 950, 82]`
- "Limited messages with uploads": `[100, 1308, 945, 82]`
- "Limited image creation": `[100, 1444, 735, 82]`
- "Limited voice chats": `[100, 1584, 645, 82]`
- "Limited deep research": `[100, 1724, 715, 82]`
- "Limited memory and context": `[100, 1864, 885, 82]`
- "Limited Codex access": `[100, 2004, 705, 82]`
- "Limited ChatGPT Work access on desktop": `[100, 2144, 920, 170]`
- Footer "Have an existing plan? See billing help / Unlimited text chats subject to abuse guardrails. Learn more": `[95, 3160, 965, 220]`

**`card-go.png`** (row: x + 1497)
- Name "Go": `[100, 125, 165, 105]`; tagline "Expanded access": `[100, 285, 545, 78]`; price "SAR 35 / month": `[100, 630, 850, 160]`; button "Get Go": `[104, 887, 1128, 168]`
- "Everything in Free and:": `[100, 1160, 730, 85]`
- "More messages with tools": `[100, 1416, 810, 80]`
- "More uploads": `[100, 1552, 500, 82]`
- "More image creation": `[100, 1692, 675, 82]`
- "More voice chats": `[100, 1832, 585, 82]`
- "Longer memory": `[100, 1972, 560, 80]`
- Footer "This plan may include ads. Learn more": `[95, 3164, 975, 76]`

**`cards-row-en-sar.png`** (5700 x 3506): each of the four cards
- Free `[164, 36, 1268, 3434]`, Go `[1533, 36, 1268, 3434]`, Plus `[2902, 36, 1268, 3434]`, Pro `[4271, 36, 1268, 3434]`
- Prices: "SAR 0 / month" `[228, 630, 740, 160]`, "SAR 35 / month" `[1597, 630, 850, 160]`, "SAR 90 / month" `[2966, 630, 850, 160]`, "From SAR 430 / month" `[4331, 512, 965, 280]`
- Dots lines: Plus `[2966, 1642, 900, 86]`, Pro `[4335, 1831, 840, 85]`

**`pricing-plans-en-sar.png`** (2850 x 2830); the same boxes hold in `pricing-full-en-sar.png`
- ChatGPT logo: `[62, 36, 240, 58]`; nav item "Pricing": `[1695, 45, 105, 44]`
- Small "ChatGPT" label: `[1374, 339, 134, 39]`; title "Pricing": `[1245, 455, 395, 140]`; subline: `[976, 645, 928, 50]`
- Switch "Individual | Business & Enterprise": `[930, 855, 1022, 114]`
- Cards: Free `[81, 1036, 643, 1717]`, Go `[773, 1036, 643, 1717]`, Plus `[1465, 1036, 643, 1717]`, Pro `[2157, 1036, 643, 1717]`
- Prices: Free `[110, 1328, 380, 90]`, Go `[802, 1328, 435, 90]`, Plus `[1494, 1328, 435, 90]`, Pro with "From" `[2185, 1272, 490, 146]`
- "Dots, your proactive assistant" (Plus): `[1500, 1837, 500, 44]`; "Dots that can take on more" (Pro): `[2192, 1931, 420, 40]`
- Image creation: Plus `[1500, 1977, 430, 90]`, Pro `[2192, 2001, 525, 44]`; projects: Plus `[1500, 2233, 455, 85]`, Pro `[2192, 2211, 450, 85]`; API credits (Pro): `[2192, 2397, 560, 92]`
- Footnote "Dots include extended usage for a limited time." (Plus): `[1494, 2632, 440, 76]`

**`pricing-full-en-sar.png`** (2850 x 15292): map of the page, y ranges within about 40 px
| y | Section |
|---|---|
| 0 – 125 | Nav bar |
| 440 – 970 | "Pricing" title, subline, Individual / Business & Enterprise switch |
| 1036 – 2753 | The four plan cards |
| 3010 – 3320 | "Trusted by teams at": asana, zendesk, Riot Games, shopify, Klarna |
| 3620 – 3960 | "Compare features across plans", header with Get Free / Get Go / Get Plus / Get Pro buttons |
| 4040 – 4400 | "Essentials": Everyday text chats, Chat history, Access on web, iOS, Android |
| 4630 – 7120 | "Models" table (GPT-6.3 Astra … Legacy models), response times, context windows |
| 7360 – 11600 | "Features" table. Row "Dots" at about y = 7716; "Monthly API credits" at about 11544. `table-features-en-sar.png` is this block (its y + about 7200) |
| 11860 – 12080 | "Privacy": "Content is used to train our models", "Opt-out available" on all four plans |
| 12240 – 12640 | The four footnotes (* to ****), small italic text |
| 12950 – 14350 | "FAQ" |
| 14760 – 15292 | Footer |

**`table-features-en-sar.png`** (2140 x 4620). Column centres: Free x = 751, Go x = 1110, Plus x = 1471, Pro x = 1831. Rows are 110 px apart.
- Header row: `[0, 20, 2140, 75]`; "Features" title: `[125, 145, 190, 55]`
- Row "Dots": `[120, 470, 1900, 100]`; its Plus check `[1421, 480, 100, 80]`, Pro check `[1781, 480, 100, 80]`
- Row "Projects": `[120, 1900, 1900, 100]`; row "Scheduled tasks": `[120, 2010, 1900, 100]`
- Row "Image generation": `[120, 3356, 1900, 100]`; row "Image generation with Thinking": `[120, 3466, 1900, 100]`
- Row "Monthly API credits": `[120, 4240, 1900, 240]`; its Pro cell text: `[1660, 4268, 345, 160]`
- Other rows as read (reduced size; check the picture before quoting): ChatGPT Work "Limited (desktop app)" on Free and Go, "Desktop, web, and mobile" on Plus and Pro; Codex Limited / Limited / check / Expanded; ChatGPT Space Pro only; Voice check / Expanded / Expanded / "Unlimited*"; Sites Plus and Pro; Deep research Limited / Limited / check / check; Memory Limited / check / Expanded / Expanded.

**Small table crops** (2140 wide; same columns)
- `table-dots.png`: header `[0, 15, 2140, 80]`; row `[120, 115, 1900, 95]`; Plus check `[1421, 122, 100, 80]`; Pro check `[1781, 122, 100, 80]`
- `table-image-generation.png`: rows `[120, 115, 1900, 95]` and `[120, 225, 1900, 95]`
- `table-projects-scheduled-tasks.png`: rows `[120, 115, 1900, 95]` and `[120, 225, 1900, 95]`
- `table-api-credits.png`: label "Monthly API credits" `[125, 225, 270, 58]`; Pro cell `[1655, 165, 350, 165]`

---

## pricing/ar/

The same page in Arabic (title "الأسعار", switch "للأفراد" / "للأعمال والمؤسسات"). Layout is mirrored: Free is the rightmost card, Pro the leftmost. Numbers are Western digits; the currency is written "ر.س."; "dots" stays in Latin letters, lower case. Source URL: not recorded. No banner or popup.

| File | Pixels | What it shows | Clean? |
|---|---|---|---|
| `pricing-full-ar-sar.png` | 2850 x 15034 | The whole Arabic page: nav, title, cards (y about 1030 to 2720), partner logos, comparison tables ("الأساسيات", "النماذج", "الميزات"), privacy, footnotes, FAQ ("الأسئلة الشائعة"), footer | Clean, too tall to show whole. One table cell is left in English ("Expanded", models table) |
| `cards-row-ar-sar.png` | 5700 x 3452 | The four Arabic cards, double resolution. Left to right: Pro, Plus, Go, Free | Yes. Best Arabic establishing shot |
| `card-pro-ar.png` | 1337 x 3452 | Pro card (= x 128 to 1465 of the row) | Yes |
| `card-plus-ar.png` | 1337 x 3452 | Plus card (= x 1497 to 2834 of the row) | Yes |
| `card-go-ar.png` | 1337 x 3452 | Go card (= x 2866 to 4203 of the row) | Yes |
| `card-free-ar.png` | 1337 x 3452 | Free card (= x 4235 to 5572 of the row) | Yes |
| `line-plus-dots-ar.png` | 1232 x 164 | "dots، مساعدك الاستباقي" with a check mark on the right | Yes |
| `line-plus-image-creation-ar.png` | 1232 x 164 | "إنشاء صور أكثر تعقيدًا ودقة" | Yes |
| `line-plus-projects-ar.png` | 1232 x 164 | "مشاريع ومهام مجدولة ونماذج GPT مخصصة" | Yes |
| `line-pro-api-credits-ar.png` | 1232 x 256 | "رصيد الاستخدام الشهري لواجهة API بقيمة تصل إلى 2,150 ر.س. لإنشاء تطبيقاتك ووكلائك.****" (two lines) | Yes |

There are no Arabic `price-*` crops and no Arabic table crops. For an Arabic price close-up, crop the card.

### Rectangles and wording, pricing/ar/ (within about 15 px)

**`card-plus-ar.png`** (1337 x 3452; in the row add 1497 to x). Text is right-aligned to x = 1237; check marks sit at x 1165 to 1235.
- Name "Plus": `[1012, 128, 225, 100]`
- Tagline "أنجز المزيد بفضل قدرات الذكاء الاصطناعي المتقدمة" (two lines): `[495, 285, 742, 183]`
- Price "90 ر.س. / شهر": `[455, 645, 795, 195]`; "90 ر.س." alone: `[600, 645, 650, 195]`
- Button "اشترك في Plus": `[103, 904, 1133, 168]`
- "كل ما تتضمنه Go، بالإضافة إلى:": `[472, 1185, 765, 72]`
- "نماذج استدلال متقدمة مع GPT-6.3": `[365, 1435, 870, 72]`
- **"dots، مساعدك الاستباقي": `[588, 1568, 648, 82]`**
- "حدود أعلى للرسائل ورفع الملفات": `[440, 1712, 796, 72]`
- "إنشاء صور أكثر تعقيدًا ودقة": `[530, 1845, 706, 85]`
- "استخدام موسّع للبحث التفصيلي": `[450, 1990, 786, 72]`
- "سعة أكبر للذاكرة ونطاق أوسع للسياق": `[365, 2130, 871, 72]`
- "مشاريع ومهام مجدولة ونماذج GPT مخصصة": `[192, 2268, 1044, 76]`
- "حدود أعلى لاستخدام Codex": `[490, 2410, 746, 72]`
- "وصول مبكر إلى الميزات الجديدة": `[445, 2550, 791, 72]`
- "تُطبَّق حدود على الاستخدام.": `[685, 3057, 552, 62]`
- "تمنحك الخطة حدودًا أعلى لاستخدام dots لفترة محدودة.": `[392, 3185, 845, 132]`

**`card-pro-ar.png`** (in the row add 128 to x)
- Name "Pro": `[1055, 128, 180, 100]`; tagline "ارفع إنتاجيتك إلى أقصى حد": `[556, 285, 680, 72]`
- "ابتداءً من": `[1028, 535, 208, 62]`; price "430 ر.س. / شهر": `[347, 650, 889, 185]`
- Button "اشترك في Pro": `[103, 904, 1133, 168]`; "كل ما في Plus، بالإضافة إلى:": `[520, 1185, 716, 72]`
- "اختر من بين 3 مستويات للاستخدام": `[380, 1435, 856, 72]`
- "الاستدلال بمستوى Pro المدعوم بـ GPT-6 Astra": `[105, 1568, 1131, 76]`
- "جلسات أطول في ChatGPT وCodex.": `[290, 1712, 946, 72]`
- **"dots قادرة على تولّي المزيد من المهام": `[335, 1853, 900, 72]`**
- "إنشاء الصور بسرعة أكبر وبلا حدود": `[413, 1996, 823, 65]`
- "أعلى حدود استخدام للبحث التفصيلي": `[350, 2135, 886, 68]`
- "أقصى سعة للذاكرة والسياق": `[555, 2272, 681, 72]`
- "حدود موسّعة للمشاريع والمهام ونماذج GPT المخصصة" (two lines): `[353, 2415, 883, 152]`
- "معاينة بحثية للميزات الجديدة": `[505, 2647, 731, 66]`
- "رصيد الاستخدام الشهري لواجهة API بقيمة تصل إلى 2,150 ر.س. لإنشاء تطبيقاتك ووكلائك.****" (two lines): `[136, 2786, 1100, 155]`
- "الاستخدام غير المحدود يخضع لضوابط منع إساءة الاستخدام. معرفة المزيد": `[260, 3057, 976, 125]`
- "تتضمن dots حدود استخدام أعلى لفترة محدودة.": `[255, 3253, 981, 62]`

**`card-free-ar.png`** and **`card-go-ar.png`** (wording read at reduced size: check the picture before you quote a line)
- Free: name "Free (المجانية)" `[537, 122, 700, 114]`; tagline "حلول ذكية تسهّل المهام اليومية"; price "0 ر.س. / شهر" `[577, 650, 660, 185]`; button "ابدأ مجانًا". Lines: "دردشات نصية غير محدودة مع GPT-6", "مطالبات محدودة مع تحميل ملفات", "إنشاء صور بشكل محدود", "دردشات صوتية محدودة", "بحث متعمق بقدرات محدودة", "ذاكرة وعمليات فهم سياق محدودة", "إمكانية وصول محدودة إلى Codex", "وصول محدود إلى ميزة ChatGPT Work على أجهزة سطح المكتب"
- Go: name "Go" `[1083, 122, 155, 114]`; tagline "وصول أوسع"; price "35 ر.س. / شهر" `[464, 650, 774, 185]`; button "اشترك في Go"; "كل ما في الخطة المجانية، بالإضافة إلى:". Lines: "رسائل أكثر مع الأدوات", "رفع ملفات أكثر", "إنشاء صور أكثر", "المزيد من المحادثات الصوتية", "ذاكرة أطول". Footer: "قد تتضمن هذه الخطة إعلانات."
- Feature lines start at y = 1435 and step about 140 px, as in the Plus card.

**`cards-row-ar-sar.png`** (5700 x 3452): Pro `[164, 36, 1268, 3380]`, Plus `[1533, 36, 1268, 3380]`, Go `[2902, 36, 1268, 3380]`, Free `[4271, 36, 1268, 3380]`. Prices: Pro `[475, 650, 889, 185]`, Plus `[1957, 650, 776, 185]`, Go `[3330, 650, 774, 185]`, Free `[4812, 650, 660, 185]`. Dots lines: Plus `[2085, 1568, 648, 82]`, Pro `[463, 1853, 900, 72]`.

---

## tools/

| File | Pixels | What it shows | Clean? |
|---|---|---|---|
| `chatgpt-home.png` | 2880 x 1800 | ChatGPT start screen, logged out: left sidebar (New chat, Images, Plugins, See plans and pricing, Help, Deep research, Settings), "Where should we begin?", prompt box with the placeholder "Give me three friendly ways to say "I can't make it."", chip "What can you do?" | Usable. Logged-out state: "Log in" / "Sign up for free" top right and a box "Get responses tailored to you … Log in" bottom left. No popup |
| `chatgpt-composer.png` | 3440 x 900 | Close crop: "Where should we begin?", the prompt box, "What can you do?" | Yes. Best ChatGPT close-up |
| `chatgpt-download-hero.png` | 2880 x 1800 | ChatGPT download page: "Download ChatGPT for desktop", a product tile with the prompt "Look across my Google Calendar, Slack and Google Drive and create a leadership brief", button "Download for Linux", start of "Download ChatGPT for mobile" | Usable. Browser scrollbar on the right edge (x from 2850); the mobile phone picture is cut at the bottom; the button says Linux |
| `claude-product-page-hero.png` | 2880 x 1800 | Claude's public product page: "Give Claude more", "Hand Claude a task, not just a question. Tackle routines, tangled ideas, and big projects.", buttons "Try Claude" / "Download for Linux", small floating task tiles, some with faces | Usable. **This is the marketing page, not the app** (claude.ai shows a login wall to visitors). Scrollbar on the right edge; tiles near the edges are cut or faded |
| `claude-product-demo.png` | 2880 x 1800 | Same page, demo block "Keep up with meetings all day": a prompt card on a peach panel with "Opus High" and a send arrow, row of app icons (Gmail, Calendar, Drive, Excel, Word, Slack, Claude) | Yes (scrollbar on the right edge) |
| `claude-demo-composer.png` | 1480 x 760 | Close crop of that prompt card | Yes. Best Claude "prompt box" close-up |
| `claude-ask-section.png` | 2850 x 1000 | "Don't know where to start? Ask Claude." with the box "How can I help you today?" and the orange "Ask Claude" button | Partly. A thin sub-menu strip ("Product … Explore here") touches the top of the headline; crop from y = 55 |
| `claude-composer.png` | 2480 x 420 | Close crop of the "How can I help you today?" box with the "Ask Claude" button | Yes |
| `claude-download-hero.png` | 2880 x 1800 | Claude download page: "Download Claude", "Think, hand off tasks, and code, all in one place.", "Download for Linux", "Get started" with Desktop and Mobile cards | Usable. The QR code in the Mobile card is cut at the bottom; scrollbar on the right edge |
| `gemini-home.png` | 2880 x 1800 | Gemini start screen, logged out: sidebar, a promo "Nano Banana 3 is here" with photo cards and bananas around the prompt box "Ask Gemini", Chat / Task switch | Usable but busy. Promo dressing all round the box; "Sign in" buttons; the footer line is overlapped by banana art |
| `gemini-composer.png` | 2880 x 680 | Close crop of the "Ask Gemini" box with the "Auto" model picker, mic, Chat / Task | Mostly. Stray bits at the edges: a dog photo bottom left, a pink shape at the right, a button stub top centre. Clean inside `[340, 20, 2460, 640]` |

Source URLs for tools/: not recorded. The pages are recognisably ChatGPT's start and download pages, Claude's product and download pages, and Gemini's start page.

### Rectangles and wording, tools/

**`chatgpt-home.png`** (2880 x 1800)
- "ChatGPT" wordmark: `[30, 28, 195, 48]`; sidebar: `[0, 0, 518, 1800]`
- Headline "Where should we begin?": `[1425, 715, 550, 68]`
- Prompt box: `[932, 839, 1537, 106]`; placeholder text: `[1048, 870, 780, 46]`; "+" `[968, 868, 44, 44]`; mic `[2305, 866, 44, 50]`; blue voice button `[2380, 858, 66, 66]`
- Chip "What can you do?": `[1551, 969, 298, 86]`
- "Log in" `[2444, 18, 132, 88]`, "Sign up for free" `[2592, 18, 256, 88]`; bottom-left "Get responses tailored to you" box: `[0, 1408, 518, 392]`

**`chatgpt-composer.png`** (3440 x 900)
- Headline: `[1175, 120, 1085, 115]`; prompt box: `[187, 361, 3066, 204]`; placeholder text: `[410, 425, 1550, 80]`
- "+" `[262, 425, 76, 76]`; mic `[2936, 418, 70, 92]`; blue voice button `[3083, 400, 128, 128]`; chip "What can you do?": `[1420, 617, 600, 174]`

**`chatgpt-download-hero.png`** (2880 x 1800)
- Logo: `[64, 37, 235, 56]`; product tile: `[481, 230, 879, 881]`; prompt bubble in the tile: `[535, 358, 770, 158]`
- Headline "Download ChatGPT for desktop": `[1485, 235, 640, 385]`; body text ("Bring ChatGPT to your desktop with ChatGPT Work and Codex, plus context from your email, screenshots, files, and anything on your screen."): `[1485, 643, 845, 200]`
- Button "Download for Linux": `[1489, 920, 362, 84]`; headline "Download ChatGPT for mobile": `[478, 1225, 565, 360]`

**`claude-product-page-hero.png`** (2880 x 1800)
- Claude logo: `[128, 50, 245, 68]`; nav bar: `[0, 0, 2850, 168]`
- Headline "Give Claude more": `[815, 725, 1225, 140]`; subline: `[900, 935, 1055, 125]`
- Buttons "Try Claude" `[1150, 1135, 202, 73]`, "Download for Linux" `[1374, 1135, 328, 73]`
- Tiles with faces, if you need to avoid them: `[471, 313, 229, 228]`, `[383, 1045, 228, 228]`, `[2279, 911, 210, 208]`

**`claude-product-demo.png`** (2880 x 1800)
- Heading "Keep up with meetings all day": `[535, 655, 505, 160]`; text "Claude reads each transcript, pulls action items and owners into one list, posts it for the team in Slack, and follows up on opens before the next meeting on Google Calendar.": `[535, 833, 640, 190]`
- Demo panel (peach): `[1246, 570, 1363, 825]`; prompt card: `[1716, 763, 636, 286]`; "Opus High" and send arrow: `[2115, 975, 210, 48]`
- App icons row: `[1061, 1588, 729, 120]`; buttons "Modify prompt" / "Replay": `[1246, 1432, 456, 54]`

**`claude-demo-composer.png`** (1480 x 760)
- Card: `[92, 86, 1275, 575]`; text "After each of my meetings this week, read the transcript and pull out action items and owners. Post a running list to my team channel and remind owners two days before the next meeting if their item's still open.": `[145, 140, 1130, 325]`
- "+" `[170, 530, 60, 60]`; "Opus High" `[890, 530, 280, 62]`; orange send button `[1216, 513, 93, 93]`

**`claude-ask-section.png`** (2850 x 1000)
- Headline "Don't know where to start? Ask Claude.": `[770, 55, 1310, 235]`; subline "Claude works with you to tackle your most complex challenges.": `[745, 355, 1360, 62]`
- Box: `[867, 499, 1118, 106]`; placeholder "How can I help you today?": `[915, 532, 368, 44]`; button "Ask Claude": `[1696, 517, 273, 71]`

**`claude-composer.png`** (2480 x 420)
- Box: `[92, 57, 2239, 214]`; placeholder: `[190, 130, 735, 78]`; button "Ask Claude": `[1752, 92, 544, 144]`

**`claude-download-hero.png`** (2880 x 1800)
- Logo: `[128, 50, 245, 68]`; headline "Download Claude": `[800, 460, 1250, 140]`; subline: `[915, 668, 1020, 62]`; button "Download for Linux": `[1236, 761, 379, 78]`
- "Get started": `[125, 1215, 465, 85]`; Desktop card: `[1014, 1228, 821, 572]`; Mobile card: `[1903, 1228, 819, 572]`

**`gemini-home.png`** (2880 x 1800)
- Gemini logo: `[28, 28, 175, 52]`; sidebar: `[0, 0, 576, 1800]`
- Promo headline "Nano Banana 3 is here": `[1370, 530, 720, 72]`; promo subline "New look, new tools, new model. Go bananas on your biggest ideas.": `[1225, 622, 1010, 46]`; chip "Explore": `[1654, 716, 148, 72]`
- Prompt box: `[1068, 835, 1320, 130]`; placeholder "Ask Gemini": `[1178, 876, 172, 44]`; "Auto" picker: `[2125, 880, 122, 40]`; mic: `[2305, 876, 36, 48]`
- Chat / Task switch: `[1614, 991, 217, 73]`; "Sign in" top right: `[2717, 28, 139, 70]`

**`gemini-composer.png`** (2880 x 680)
- Prompt box: `[119, 113, 2642, 257]`; placeholder "Ask Gemini": `[330, 196, 345, 84]`; "+" `[214, 205, 70, 70]`; "Auto" picker `[2238, 210, 240, 60]`; mic `[2600, 200, 62, 78]`
- Chat / Task switch: `[1214, 426, 432, 144]`
- Stray bits to keep out of frame: dog photo `[0, 422, 336, 258]`, pink shape `[2808, 380, 72, 186]`, photo corner `[0, 0, 80, 150]`, button stub `[1306, 0, 268, 18]`

## Profile

| File | What it shows | Size | Source |
|---|---|---|---|
| `profile/tiktok-profile.png` | His TikTok profile as his own phone shows it (his screenshot, status bar cropped off): header, Follow row, bio with the link, the video grid. For the "link in the bio" end card (`docs/BROLL.md`). | 920 x 1860 | sent by him on 12 December 2026 |
