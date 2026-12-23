# Orbit Forge — completed multipage update

## Result

Six public pages (Home, Services, Our Software, Clients & Ventures, About, Contact), five software detail pages, and the local admin are complete. The final independent design review returned **Ship the local preview** with no mandatory corrections remaining. Earlier Services captures were replaced after scroll entrances settled.

## Build and browser checks

- TypeScript, Vite production build and self-contained offline build passed.
- All eight inspected screen types (six public pages, software detail, admin) passed desktop1440/mobile390 overflow checks with no browser page errors.
- Home also passed widths320,390,768,1024,1440,1920.
- The new5.8-second story passed auto-completion, scroll unlock, Skip, Escape and reduced-motion checks; mobile menu navigation passed.
- The meaningful WebGL laptop/phone scene renders, respects reduced motion, cleans up GPU resources and has a fallback.

## Portfolio and admin checks

- All five owner-supplied project URLs are present, including the exact JusticeLink login fragment.
- Real public previews are saved locally and embedded in the offline build. No private accounts were accessed.
- Portfolio filters/search and individual detail pages passed.
- Service links select the correct Contact form service, including in file mode.
- Contact validates name, project details and at least one contact method. Phone-only submission appears in admin; phone links and status updates passed.
- Software create/edit, screenshot upload, save-to-public-page, unsafe URL rejection, JSON export and invalid-import rejection passed.
- Existing saved content is preserved through migration; original source is in backups/before-multipage.

## Offline checks

index.html, services.html, software.html, clients.html, about.html, contact.html and admin.html all opened successfully with network offline. File-mode software detail pages, embedded screenshot loading and service-to-contact links passed. Normal localhost routes also passed.

## Deliberately deferred

Authentication, shared database storage and automated email/WhatsApp delivery are not connected. Admin and messages remain browser-local and both surfaces disclose that. No public deployment was performed.

## Evidence

Final desktop/mobile screenshots and intro phases are in .impeccable/review/v2/. Project source URLs and public capture notes are in PROJECT-SOURCES.json. Build output is dist/; preview.html and the separate HTML entries can be opened directly.

## Marketing extension completed
- Three marketing services added: social media/content, Facebook/Google ads, and Google visibility. Services total is nine, with clear Development and Digital marketing groups.
- Home, Services, About, Contact, footer and intro now include the marketing side. About lists the marketing partner's responsibilities.
- Marketing service selection, local enquiry saving, admin visibility and admin editing passed.
- Existing six-service saved content upgrades without duplicate marketing entries and preserves custom development copy, branding, five software projects and company data.
- Four affected page types passed desktop/mobile and offline checks with no browser errors. The fully loaded device was recaptured on desktop and mobile.
- Final TypeScript/Vite/self-contained builds passed. Independent bounded visual review returned Ship the marketing extension with no material findings.



## Motion and depth update — 2026-11-29
- Realistic 3D laptop and phone, locally painted animated example dashboards, instanced keyboard and speaker geometry, viewport/visibility-aware rendering, and a motion pause control.
- Connected service workflow, four-stage process with scroll progress, left-to-right client ticker with pause/hover/focus controls, founder background effects and labeled profile icons, sticky responsive navigation.
- Review comments are explicitly labeled samples and are not attributed to clients.
- Checked direct-file desktop/tablet/mobile layouts, all nine founder links, mobile menu and Escape, ticker direction and pause, and reduced-motion behavior.


## Device separation correction — 2026-11-29
- Separate laptop and phone rigs replace shared rotation and intersecting positions.
- GSAP entrance, independent yoyo motion, bounded pointer quickTo tweens, and a true bottom hinge pivot.
- Camera fits an envelope covering both devices across animation and viewport changes.
- Scene pauses behind the intro, offscreen, on document hide, for reduced motion, or with the pause control.
- Conservative spacing checks sampled 1,512 poses and six aspect ratios: no physical intersection, projected overlap, or viewport clipping.
- Desktop1440 and phone320 direct-file browser render and pause checks passed.


## Laptop hover interaction
- Three.js raycasting restricts cursor tracking to the laptop mesh, including keyboard and lid.
- GSAP quickTo eases the laptop toward cursor position and back to rest on leave; phone keeps its independent pose.
- Hit testing runs once per rendered frame, with bounded tilt and existing pause/reduced-motion handling.


## Stronger motion for both devices
- Independent mesh hover for laptop and phone, with GSAP quickTo tilt, roll, lift, and smooth return.
- Stronger ambient float and rotation remain available on touch devices without blocking page scrolling.
- Wider placement and framing pass4,536 sampled combinations, including overlapping return/entry motion: no physical intersection, projected overlap or clipping.


## Gentle cards and service story
- Workflow windows use separate hover layers; service cards retain small 2.5/3.5degree tilt with4px lift.
- Home and About share the flowing route, scroll trace and highlighted process step.
- Services separates Development and Digital Marketing into lilac/warm chapters, adds a real project preview and simple examples, and keeps all nine contact links.
- GSAP ScrollTrigger handles bounded reveals and route progress; ScrollToPlugin handles offset-aware service anchor navigation with native URL hashes and keyboard focus.
- Keyword shortcuts move right to left with hover/focus/manual/visibility pause; reduced motion shows a static wrapped list.
- Applied installed UI/UX Pro Max local guidance for reduced motion, touch targets, and subtle scroll reveals, alongside GSAP React/Core/Performance/ScrollTrigger/Plugins.

## Smoothness, intro and hero update (2026-12-04)

Changed:
- 3D devices load after the page settles; lighter textures and materials; about 30fps idle; still frame on software renderers.
- Page links swap content in place over HTTP (file:// keeps normal navigation).
- Intro is about 5.6s (was about 6.25s), overlaps the homepage entrance, and keeps skip, Escape and reduced motion.
- New hero: plan composer plus a bento preview. Matching is keyword rules in `src/heroScenarios.ts`; no AI model or server is connected.
- Per-page titles and descriptions (`src/pageMeta.json`), Open Graph tags, Organization JSON-LD, `robots.txt`, `llms.txt`, noindex for admin.

Measured in headless Chromium without a GPU (1366x768), old build to new build:
- Scroll with pointer movement: about 48fps to 58fps; p95 frame 50ms to 17ms; long tasks about 0.5-0.7s to none.
- 3D section idle: main thread about 999ms/s to under 35ms/s (the scene is a still frame on a software renderer; it animates on a GPU).
- Intro: long tasks about 0.6-1.0s to under 0.2s.
- Building the 3D scene still costs one-time long tasks (under 1s without a GPU), now scheduled for a quiet moment.
- The new hero is animated, so its steady main-thread use is higher than the old static hero (about 80ms/s against 13ms/s), at 59-60fps.

Browser checks: 45 passed (intro, composer, navigation, mobile overflow at 360px, file:// entries), no console errors.
Not verified: real GPU hardware, real phones, Safari and Firefox.

Not done: canonical URLs and an XML sitemap need the real domain. The contact form still saves only in this browser.

## 4 December 2026: language switch, new menu, simpler pages, WhatsApp messages

Changes: new top menu and phone bottom menu; EN / বাংলা switch; simpler hero with nine different example pictures; "Show plan" now always gives a visible answer; new Services page based on visitor problems; animated four-step bar on Home and About; scroll entrance animations; contact form sends through WhatsApp. The capability strip on Home and the old Services story layout were removed.

Cause of the old "Show plan" problem: the example text typed itself into the placeholder, so the box looked filled while it was empty. A click then showed no visible result.

Checked with a headless Chromium browser on the built site, at 1366x768 and 390x844:
- 94 of 94 scripted checks passed (Show plan, language switch and memory, menus, services, contact form, step bar, scroll animations, reduced motion, intro, Admin page load, double-click file opening, no console errors).
- Page layout at 1366, 390 and 360 pixels wide in both languages: no sideways overflow found.
- Speed compared with the previous version on the same machine: no clear regression.
- The tick marks on finished steps were invisible when paused. This was fixed, checked by screenshot, and the 94 checks were run again and passed.

Not checked: real phones, Safari, Firefox, a real WhatsApp send, and email delivery (switched off).

## 11 December 2026: SQA and business papers

- `npx tsc -b` and `npm run build` pass.
- `func2` (earlier checks, now with seven hero choices): 94/94. `func3` (new): 85/85 at 1366, 390 and 360 px, English and Bangla. It checks: SQA is a hero choice with its own picture; typed testing words reach SQA while "bug" still reaches Fixing; licenses never appear in the hero, hero text matching or Home cards; the licenses panel lists all ten papers exactly, in English and Bangla; the fee note shows; the Contact form pre-selects licenses; saved old content gets both services once and deleted ones stay deleted; no horizontal overflow; reduced motion stops the new motion; line drawings pause for groups that are off screen; the file:// preview opens; no console errors.
- Not tested: real government processes. The licenses copy only offers help with the paperwork and does not promise approval, fees or time.
