# TripleEdge Studio website (`web2/`)

Static publisher site for **TripleEdge Studio** Android apps.

**Canonical production URL:** https://tripleedge-studio.vercel.app  
**Support:** zshn09171248@gmail.com

## Contents

| Path | Purpose |
|---|---|
| `index.html` | Homepage |
| `legal.html` | Legal hub (Play Console policy URLs) |
| `terms.html` | Site-wide Terms of Service |
| `pocket_soundboard/` | Pocket Soundboard privacy, terms, support, and icon |
| `capy_trace/` | Capy Trace privacy, terms, support |
| `rollcall/` | Anime Prompt Builder legal pages |
| `gif_maker/` | GIF Maker privacy, terms, support |
| `dimly/` | Dimly legal pages |
| `app-ads.txt` | AdMob authorized sellers (add your publisher line before release) |
| `robots.txt` / `sitemap.xml` | Crawling |
| `favicon.svg` / `site.webmanifest` | Branding |

## Play Store catalog (homepage)

- Live listing metadata is stored in `data/play-metadata.json`.
- Refresh from Google Play before deploy: `node scripts/sync-play-metadata.mjs`
- The homepage loads `play-store-hydrate.js` to apply the latest titles/icons and stat counts.

## Deploy to Vercel (no framework)

1. Create a Vercel project pointing at this `web2/` folder as the **Root Directory**.
2. Framework Preset: **Other** (static). Build Command: leave empty. Output Directory: `.`
3. Keep the default `*.vercel.app` hostname or attach a custom domain. Canonical links assume `https://tripleedge-studio.vercel.app`.
4. Deploy and confirm:
   - https://tripleedge-studio.vercel.app/
   - https://tripleedge-studio.vercel.app/legal.html
   - https://tripleedge-studio.vercel.app/capy_trace/privacy.html

## Google Play Console URLs (Capy Trace)

- Privacy: `https://tripleedge-studio.vercel.app/capy_trace/privacy.html`
- Terms: `https://tripleedge-studio.vercel.app/capy_trace/terms.html`
- Support: `https://tripleedge-studio.vercel.app/capy_trace/support.html`

## GitHub

This folder is its own git repo (same pattern as Novixa-Labs `web/`). Push to your TripleEdge Studio GitHub account before connecting Vercel.

## Pocket Soundboard

Folder: `pocket_soundboard/`. Developer: TripleEdge Studio. Android package: `com.tripleedgestudio.soundboard`.

- Privacy: https://tripleedge-studio.vercel.app/pocket_soundboard/privacy.html
- Terms: https://tripleedge-studio.vercel.app/pocket_soundboard/terms.html
- Support: https://tripleedge-studio.vercel.app/pocket_soundboard/support.html

The pages describe microphone, local storage, user-initiated sharing, AdMob advertising, and optional Firebase Analytics and Crashlytics. The homepage and legal hub link to them. Review the pages and Play Data safety form before publishing a new app version.

## Baby Kick Counter & Tracker

Folder: baby_kick_counter/ (privacy.html, terms.html, support.html, icon.png).
Package: com.tripleedgestudio.babykickcounter.
Pages reflect the current app: local records, base Firebase only, optional debug test ads; release ads and billing disabled. Review pages when enabling production features.

## Khmer Keyboard

Folder: `khmer_keyboard/`. Developer: TripleEdge Studio. Package: `com.tripleedgestudio.khmerkeyboard`.

- Privacy: https://tripleedge-studio.vercel.app/khmer_keyboard/privacy.html
- Terms: https://tripleedge-studio.vercel.app/khmer_keyboard/terms.html
- Support: https://tripleedge-studio.vercel.app/khmer_keyboard/support.html
- `icon.png` is an unchanged copy of the approved Android xxxhdpi launcher asset (76,232 bytes), not a new design or a large original image.

These are planned production URLs, not a claim that these local pages are deployed. A homepage Utilities card, legal-hub entry and sitemap entries reuse existing styles. No unverified Play Store listing or publication status is claimed.

### Repository structure and deployment inspection

All 13 existing app folders have `privacy.html`, `terms.html`, `support.html`: `arrows`, `avatar_prompt`, `baby_kick_counter`, `capy_trace`, `coloring`, `dimly`, `focus_frame`, `gif_maker`, `glow_line`, `icon prompt generator`, `neon_focus`, `rollcall`, `shimeji_pets`. Arrows additionally has `play.html` and a developer-specific `sync-levels.mjs`; baby_kick_counter, coloring, glow_line and icon prompt generator also have local icons. The space-separated icon-prompt path is a legacy exception; new app folders follow lower-case snake_case.

The homepage and legal hub have inline dark publisher-site styles and navigation; the homepage also has a shared company footer. App legal pages are standalone white documents with duplicated inline Arial styles, company email and sibling/all-app links, not framework components or a shared CSS import. The new pages copy the baby_kick_counter style block exactly.

Routing is direct static HTML paths, with canonical links, robots.txt, sitemap.xml, site.webmanifest and favicon.svg. There is no router, package.json, framework build, CI workflow or checked-in Vercel rewrite configuration. The legacy instructions above mention `web2/`, but this repository's actual static files are at its root. Confirm the Vercel project's configured Root Directory matches this checkout and serve its static root with Other framework preset, no build command and output `.`. Existing live deployment settings were not inspected or changed.

Validation: run `node validate-site.mjs` and `git diff --check`. There is no framework compilation step. The Arrows sync script is a content-writing maintenance tool with another developer's hardcoded paths, not a safe site build command; it is not executed.

### Content verification and publication blockers

Content was checked against the existing local Android project on October 13, 2026, including KeyboardSettings, ClipboardHistoryPolicy, EncryptedClipboardHistoryRepository, KhmerKeyboardService, AndroidSpeechRecognitionGateway, FirebasePrivacy, AndroidManifest/backup rules, AdEligibility/KeyboardApp, PlayBillingRepository, FirebasePlayPurchaseVerifier and Firebase Functions source. Provider references are linked in the policy; those provider documents do not establish the publisher's live Console settings.

Before approving publication, the owner must confirm:

1. The distributed app matches this source. Purchase verification backend deployment, Play product activation, App Check, Play API permissions and RTDN are not verified live; the preceding local work did not deploy them. Pages describe unavailable checkout honestly and conditional server processing. Confirm live purchase/refund/restore behavior before claiming availability.
2. Firebase Analytics/Crashlytics configured retention, actual data locations and any deletion process; Firestore billing-record, runtime-log and support-email retention/deletion policies. No fixed server/provider/support retention period or deletion SLA has been invented. The source has no billing-record expiry/deletion workflow. Local clipboard durations, default and pruning behavior are directly verified in code.
3. Publisher legal entity/address, applicable jurisdiction, intended age/target audience and any jurisdiction-specific notices or legal basis that must be supplied. Existing company name/email are reused; no address, governing law, age threshold, no-sale statement or additional contact mailbox is invented.
4. The shared repository support mailbox `zshn09171248@gmail.com` is also the approved Khmer Keyboard support/privacy contact. Its presence is verified in README and existing pages; inbox ownership/responsiveness has not been tested.
5. Vercel root-directory settings, final canonical host and any Google Play Data Safety disclosures. No deployment, email, commit or push is performed by the local page addition.

Policy provider references: https://firebase.google.com/support/privacy, https://developers.google.com/admob/android/privacy/play-data-disclosure, https://developer.android.com/reference/android/speech/SpeechRecognizer.

## OCR Text Scanner

Folder: `ocr_text_scanner/`. Developer: TripleEdge Studio. Package: `com.tripleedgestudio.ocrtextscanner`.

- Privacy: https://tripleedge-studio.vercel.app/ocr_text_scanner/privacy.html
- Terms: https://tripleedge-studio.vercel.app/ocr_text_scanner/terms.html
- Support: https://tripleedge-studio.vercel.app/ocr_text_scanner/support.html
- Android source: https://github.com/shakeelahmed1989/ocrtextscanner

The pages describe the verified Android implementation: on-device Latin, Chinese, Devanagari, Japanese and Korean OCR; Auto/batch/PDF workflows; local history and exports; Google AdMob/UMP; and separately opt-in, default-off Firebase Analytics and Crashlytics. The local icon is an unchanged copy of the approved Android xxxhdpi launcher asset. The homepage says “Preparing release” because a live Play Store listing or review status has not been verified.

Owner confirmation remains required for the final Google Play target-audience selection, age-directed advertising treatment, publisher-console consent messages, Firebase provider retention/deletion handling and any jurisdiction-specific legal wording. These local pages do not prove Vercel deployment or Play Console acceptance.

## Tamil Happy Birthday Frames

Folder: `tamil_birthday/`. Developer: TripleEdge Studio. Package: `com.tripleedgestudio.tamilbirthdayframe`.

- Privacy: https://tripleedge-studio.vercel.app/tamil_birthday/privacy.html
- Terms: https://tripleedge-studio.vercel.app/tamil_birthday/terms.html
- Support: https://tripleedge-studio.vercel.app/tamil_birthday/support.html

Pages mirror Kannada Happy Birthday Frames (local storage, photo picker, reminders, AdMob + UMP, rewarded unlocks, Firebase Analytics/Crashlytics). `icon.png` is the approved launcher icon resized to 256×256; the homepage card shows the app as “In review”.

## Bhojpuri Birthday Photo Frames

Folder: `bhojpuri_birthday/`. Developer: TripleEdge Studio. Package: `com.tripleedgestudio.bhojpuribirthdayframes` (from the app's `google-services.json`).

- Privacy: https://tripleedge-studio.vercel.app/bhojpuri_birthday/privacy.html
- Terms: https://tripleedge-studio.vercel.app/bhojpuri_birthday/terms.html
- Support: https://tripleedge-studio.vercel.app/bhojpuri_birthday/support.html

Pages mirror Telugu Birthday Photo Frames (photo picker, local storage, AdMob + UMP, rewarded unlocks, Firebase Analytics/Crashlytics), with Bhojpuri specifics: UI in English/Hindi/Bhojpuri, exports to `Pictures/Utsav`. `icon.png` is the app's launcher icon; the homepage card shows the app as “In review”.

## Assamese Birthday Photo Frames

Folder: `assamese_birthday/`. Developer: TripleEdge Studio. Package: `com.tripleedgestudio.assamesebirthdayphotoframes` (from the app's `google-services.json`).

- Privacy: https://tripleedge-studio.vercel.app/assamese_birthday/privacy.html
- Terms: https://tripleedge-studio.vercel.app/assamese_birthday/terms.html
- Support: https://tripleedge-studio.vercel.app/assamese_birthday/support.html

Pages are based on Bhojpuri Birthday Photo Frames, adjusted to the Assamese app source: photo picker, local storage, AdMob + UMP (ads requested at max rating G), rewarded 24-hour frame unlocks, Firebase Analytics only after consent (no Crashlytics), English/Assamese UI, exports to `Pictures/Assamese Birthday Photo Frames`. The homepage card shows the app as “In review”.

## Maithili Birthday Photo Frames

Folder: `maithili_birthday/`. Developer: TripleEdge Studio. Package: `com.tripleedgestudio.maithilibirthdayphotoframes` (from the app's `google-services.json`).

- Privacy: https://tripleedge-studio.vercel.app/maithili_birthday/privacy.html
- Terms: https://tripleedge-studio.vercel.app/maithili_birthday/terms.html
- Support: https://tripleedge-studio.vercel.app/maithili_birthday/support.html

Pages follow the Assamese/Bhojpuri templates, adjusted to the Maithili app source: system photo picker, local storage, AdMob + UMP consent, one rewarded video unlocks all premium frames for 24 hours, English/Maithili/Hindi UI, exports to `Pictures/Sneh`. The source has no Firebase Analytics/Crashlytics dependency, so the policy says none is used (update it if that changes). The homepage card shows the app as “In review”.

## Vintage Christmas Postcard Maker

Folder: `vintage_christmas/`. Developer: TripleEdge Studio. Package: `com.tripleedgestudio.vintagechristmasjournal` (from the app's `google-services.json`; the source's in-app label is still “Vintage Christmas Journal”).

- Privacy: https://tripleedge-studio.vercel.app/vintage_christmas/privacy.html
- Terms: https://tripleedge-studio.vercel.app/vintage_christmas/terms.html
- Support: https://tripleedge-studio.vercel.app/vintage_christmas/support.html

Pages describe the app source: local scrapbook, no photo or other permissions, AdMob + UMP (max rating G, rewarded sticker unlocks), Firebase Analytics + Crashlytics, PNG export to `Pictures/VintageChristmasJournal`, Android auto-backup enabled. The homepage card shows the app as “In review”.

## USB Screen Mirroring

Folder: `usb_screen_mirroring/`. Developer: TripleEdge Studio. Package: `com.tripleedgestudio.usbscreenmirroring` (from the app's `google-services.json`).

- Privacy: https://tripleedge-studio.vercel.app/usb_screen_mirroring/privacy.html
- Terms: https://tripleedge-studio.vercel.app/usb_screen_mirroring/terms.html
- Support: https://tripleedge-studio.vercel.app/usb_screen_mirroring/support.html

Pages describe the app source: a connection guide/diagnostics tool (it does not mirror or record the screen), local connection history, AdMob + UMP (banner, capped interstitial after the USB wizard, opt-in rewarded ad-free period), Firebase Analytics + Crashlytics switched on only after consent. `icon.png` is the 512 px store icon converted from JPEG. The homepage card shows the app as “In review”.

## Tv Remote

Folder: `tv_remote/`. Developer: TripleEdge Studio. Package: `com.tripleedgestudio.tvremote.smarttv` (from the app's `google-services.json`).

- Privacy: https://tripleedge-studio.vercel.app/tv_remote/privacy.html
- Terms: https://tripleedge-studio.vercel.app/tv_remote/terms.html
- Support: https://tripleedge-studio.vercel.app/tv_remote/support.html

Pages describe the Android source: local TV control over Wi-Fi, local storage, AdMob + UMP, Firebase Analytics/Crashlytics and a one-time Play Billing purchase. `icon.png` is the approved launcher/store icon resized to 256x256. The homepage card shows "In review"; switch it to Live with the Play Store link once published.


## Battery Temp & Heat Alerts

Folder: `battery_monitor/` (the repository's snake_case convention). Installed Android name: **Battery Monitor**. Developer: **TripleEdge Studio**. Package: `com.tripleedgestudio.batterytempheatalerts`.

- Landing: https://tripleedge-studio.vercel.app/battery_monitor/index.html
- Privacy: https://tripleedge-studio.vercel.app/battery_monitor/privacy.html
- Terms: https://tripleedge-studio.vercel.app/battery_monitor/terms.html
- Support: https://tripleedge-studio.vercel.app/battery_monitor/support.html

These are expected URLs after merge and deployment, not a claim of current publication. The clean existing checkout was branched from fetched `origin/main` as `add-battery-monitor`. No Android project files are changed.

### Structure, assets and availability

Compared `qibla_finder_compass/`, `usb_screen_mirroring/` and `ocr_text_scanner/`: privacy/terms/support are standalone white documents with duplicated inline legal styles and sibling/footer links. This app reuses those exact styles and contact details. Its additional landing page reuses the publisher homepage's dark styles, navigation and company footer, with only app-specific content and small scoped presentation rules. Utilities and the legal hub link to it; four direct HTML routes are in the sitemap. No framework build, routing or unrelated apps were changed.

`battery_monitor/icon.png` is an unchanged copy of the approved `design/Aqua battery with copper lightning bolt.png` from the Android project (1,448,788 bytes). No light feature graphic or clean current screenshots were supplied. The earlier screenshot has markup and an outdated layout, so the site uses its icon-and-text fallback without a fabricated screenshot. Supply the approved light feature graphic and unmarked screenshots of the current four screens if a gallery is desired.

On December 13, 2026, the intended Play URL, https://play.google.com/store/apps/details?id=com.tripleedgestudio.batterytempheatalerts, could not be retrieved by the available browser/network checks and exact-package search returned no results. This does not establish global unavailability. The app card and landing say **Preparing release**, with no app download button, Live/In review badge or automatic Play metadata registration. Confirm public availability before adding the store action. The existing developer-wide Google Play navigation is retained.

The canonical host is verified from existing README, canonical tags, robots.txt and sitemap.xml as `https://tripleedge-studio.vercel.app`; GitHub's About link uses a different deployment alias. Live host/contact retrieval was unavailable during this review. Support `zshn09171248@gmail.com` is reused from the existing published repository pages and README; inbox operation and production Vercel settings were not tested.

### Policy evidence and owner review

Read-only review of the local Android project at `F:\Android\Projects\Battery Temperatur & Heat Alert` covered ANDROID_STUDIO_HANDOFF.md, Phase 4 documentation, manifest, Gradle dependencies, BatteryReading/BatteryRepository, SettingsRepository, HistoryStore, AdsCoordinator and CsvExportController. Source supports local private Room/DataStore records, 7/30/90-day retention (default 7), generation-protected Clear History with recording paused until the next session, notification details surviving cleared history, user-selected SAF exports, callback-earned one-export rewards with cancel/error retries, AdMob 24.9.0, UMP 3.2.0 and Analytics 22.5.0. No custom battery/history upload or custom Analytics event/user-ID calls were found. This is source inspection, not a device or SDK network audit.

Provider references reviewed:

- https://developers.google.com/admob/android/privacy/play-data-disclosure
- https://developers.google.com/admob/android/privacy
- https://developers.google.com/admob/android/privacy/consent-mode
- https://support.google.com/analytics/answer/11582702
- https://firebase.google.com/docs/analytics/android/configure-data-collection
- https://firebase.google.com/support/privacy

Before approving publication, confirm:

1. Enable/verify Consent Mode and applicable messages in AdMob Privacy & messaging, and verify Firebase/GA4 linking. The source starts four consent purposes denied, grants Analytics storage when UMP reports NOT_REQUIRED, and otherwise relies on configured UMP forwarding. Advanced mode may send measurement with storage denied. There is no independent global Analytics switch; do not promise no network traffic before consent. Live regional behavior and Console configuration remain unverified.
2. Review the exact shipped SDK behavior, mediation/providers if later added, GA4 advertising/data-sharing settings, provider retention/deletion procedures and Play Data safety declarations. Google's current disclosure pages describe latest SDKs rather than establishing a binary audit of these older pinned versions. No fixed Google/support-email retention, deletion SLA or data residency has been invented.
3. Confirm final audience/age-directed ad treatment, applicable legal notices and this policy against the distributed app. Existing company identity and support address are reused; no new email, street address, age threshold or legal jurisdiction is invented. Parent/guardian contact wording does not establish Play target-audience approval.
4. After website deployment, manually set this privacy URL in the Android project's currently blank PRIVACY_POLICY_URL configuration and in relevant Play/AdMob settings. This website task does not edit Android, publish consent messages or submit any Console declarations.

### Verification

Run `node validate-site.mjs` and `git diff --check`. Preview the static site from this repository root; check this app's four pages, Utilities card, legal hub, links, icon, mobile wrapping and keyboard navigation. No Android build, install, push, merge or deployment is part of this change.

Local checks completed December 14, 2026: static HTML/link/template/sitemap validation and `git diff --check`; headless Chrome rendered the landing at 390px and 1280px and all three legal/support pages at 390px, with no horizontal overflow. The landing reused the publisher header/footer, and the catalog card/icon rendered. Preview images are outside this repository. These checks do not verify deployment, live Play status, Console settings or the distributed Android app.

## Construction Calculators

Folder: `construction_calculator/`. Developer: **TripleEdge Studio**. Package: `com.tripleedgestudio.constructioncalculator`. Category: Tools (listed under Utilities).

- Landing: https://tripleedge-studio.vercel.app/construction_calculator/index.html
- Privacy: https://tripleedge-studio.vercel.app/construction_calculator/privacy.html
- Terms: https://tripleedge-studio.vercel.app/construction_calculator/terms.html
- Support: https://tripleedge-studio.vercel.app/construction_calculator/support.html

Expected URLs after merge and deployment. The pages follow the `battery_monitor/` landing and legal templates. `icon.png` is an unchanged copy of the Android project's in-app brand icon (512×512). Images in the project's screenshot folder are promotional mockups that differ from the app, so none are used. The card says **Preparing release**; add the Play link (https://play.google.com/store/apps/details?id=com.tripleedgestudio.constructioncalculator) only after the listing is confirmed public.

Content was checked on December 23, 2026 against the local Android source (manifest, database, settings, backup, PDF report, ads and analytics code). This is source inspection, not a device or network audit. Before publication the owner should confirm the AdMob privacy messages, Firebase/AdMob console data settings, the Play Data safety answers and target audience, then set the app's blank privacy and terms links to these URLs.
