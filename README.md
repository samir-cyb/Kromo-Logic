# Orbit Forge

A multipage agency website and local admin, with simple public copy and a service-related 3D hero. Built with React, TypeScript, Vite, GSAP / ScrollTrigger, and Three.js. Fonts are bundled and self-hosted. No third-party image or font requests are needed at runtime.

## Open directly (no server needed)

Double-click `index.html`. It opens `preview.html`, a self-contained build including React, GSAP, the 3D sculpture, CSS and fonts. The Studio admin link works here too. No installation or network connection is needed for this built preview.

The direct-file admin uses `preview.html?view=admin`. Browser-local data belongs to this file origin and is separate from localhost data; use JSON export/import when moving content between them. Browsers can restrict file-origin storage, so use localhost if persistence is unavailable.

After editing source code, run `npm run build` to refresh both the deployment build and direct-file preview. `npm run dev` still provides live updates during development.

## Run

Requires a current Node.js LTS release.

```powershell
cd 'D:\Samir\Agency\website'
npm install
npm run dev
```

Open the localhost address printed by Vite. The admin is at `/admin`.

```powershell
npm run build
npm run preview
```

The production build goes to `dist/`. Configure a single-page-app fallback to `index.html` if you host it later so `/admin` can be opened directly. Hosting is not configured or published by this project.

## What works now

- Skippable, approximately six-second GSAP story intro. It plays once per browser tab/session and can be replayed from the footer. Reduced-motion users skip the automatic intro.
- Interactive, locally rendered 3D 3D laptop and phone scene with a fallback when WebGL is unavailable. Responsive layouts, keyboard navigation and reduced motion.
- Service explorer, clearly labelled real project previews, FAQ, validated enquiry form, and mobile navigation.
- Admin overview, homepage/service editing, concept management, enquiry search/status/export, brand settings and JSON content backups.
- Company name is configurable under Admin > Settings. Headline line breaks are editable under Content.

## Data and deployment boundary

This is a **local preview**, not a connected production CMS. The admin has no authentication. Content and enquiries persist in the same browser's localStorage, not on a server. Enquiries are not emailed or shared with another device. Both the public form and admin explain this. Do not enter sensitive data. Clearing browser/site data removes the records; use the export buttons to back them up. Storage is tied to the exact origin, including hostname and port.

`src/store.ts` is the persistence adapter. Replace its functions with authenticated API calls when adding a database. For production, add server-side authorization and validation, protect admin and private enquiry data, implement enquiry delivery/spam protection, define consent/retention rules and backups, and use HTTPS. A browser-side password would not secure this admin.

The hero dashboard is an illustrative example. Portfolio previews are real public screenshots of the five owner-supplied projects, not claims of measured business results. Business contact details, social profiles and a privacy policy still need the company's actual information before a public launch.

## Files

- `src/Home.tsx`: main site, story intro, concept visuals and enquiry form
- `src/Sculpture.tsx`: WebGL hero sculpture and its cleanup
- `src/Admin.tsx`: local content and enquiries admin
- `src/store.ts`: typed defaults, persistence and import validation
- `src/styles.css`, `src/admin.css`: visual system and responsive styles

GSAP scenes use scoped cleanup; expensive effects respect reduced motion. The sculpture caps pixel density and frame rate, pauses rendering offscreen/in background, and disposes GPU resources on unmount.

## Pages and portfolio

- Home: `/` or double-click `index.html`.
- Services: `/services` or `services.html`.
- Our Software: `/software` or `software.html`.
- Clients & Ventures: `/clients` or `clients.html`.
- About: `/about` or `about.html`.
- Contact: `/contact` or `contact.html`.
- Admin: `/admin` or `admin.html`.

Each software card has its own detail page. The portfolio contains the five links supplied by the owner: Utsob, JusticeLink BD, Design Source, Aeon Home and Tablemint. Real public previews were captured in `src/assets/projects/`; no private account was opened. Login-page images are labelled public previews. The exact JusticeLink login fragment is preserved.

Admin > Software is where you add built software, edit its name/description/features/link, upload its screenshot, and save it to the public portfolio. Admin > Companies edits client/venture descriptions, relationships and links. Aeon Home's exact relationship label is left unconfirmed until the owner sets it. No testimonials or results are invented.

The Contact page accepts a name, project details, and either phone or email. It saves in this browser only. It does not email the team or send a WhatsApp message.

`npm run build` regenerates the deployable build, self-contained preview with embedded images/fonts, and all separate HTML page entries. When editing source, use `npm run dev` for live updates. Earlier authored source is preserved in `backups/before-multipage/`.

## Marketing scope update

The company offers both development and digital marketing. Samir leads the development work; the marketing partner leads social media/content, Facebook/Instagram/Google ad campaigns and Google search visibility. The homepage gives both service areas equal space. Services separates Development and Digital marketing, includes concrete examples and shows the separate ad-budget note. Contact accepts all nine service choices; Admin > Content edits them. The partner's responsibilities are explicit on About. No marketing client results, certifications, testimonials or revenue claims are invented. Existing saved content gains the three marketing services once, without erasing software projects, company links, enquiries or custom development copy.

## Language and contact messages (added 4 December 2026)

- Every page has an EN / বাংলা switch. Page text is written as `t('English', 'বাংলা')`; service, project and company text lives in `src/catalog.ts`.
- Text you edit in Admin is shown exactly as you wrote it in both languages. It is not translated automatically.
- The contact form opens WhatsApp with the message ready. The visitor still has to press Send. The number is in `src/siteConfig.ts`.
- Direct email is off. To try it, put your address in `INBOX_EMAIL` in `src/siteConfig.ts` and run `npm run build`. This uses the third-party service FormSubmit: the first message sends you an activation link, and visitor details pass through that service. It has not been tested.

## Two new services and more motion (added 11 December 2026)

- **Software testing (SQA)** is a new service. It is one of the big choices in the hero (a seventh button, `Testing (SQA)`), has its own animated picture (a test list that ticks, a bug that is found and then fixed) and sits in the "build something" group on Services. Typing words like "test", "QA", "find bugs before launch" in the hero reaches it.
- **Business licenses and papers** is a new service that lives on the **Services page only**: a third group, "I need business papers". It lists the ten papers (Certificate of Incorporation / Partnership Registration, Trade License, e-TIN, VAT / BIN, Chamber / Trade Association Membership, IRC, ERC, BSTI Certification (CM License), Fire License, Environmental Clearance Certificate). It is not a hero choice, not in the hero text matching and not on the Home service cards. It is still a choice in the Contact form so people can ask about it. The wording promises help with the process only; government fees are marked as separate and no outcome or timeline is promised.
- Copy for both is in `src/catalog.ts` (English and Bangla). Pictures are in `src/HeroScenes.tsx` and `src/scenes.css`. The hero choices are in `src/heroScenarios.ts`; the "Services page only" rule is `isPaperwork` in `src/marketing.ts`.
- Saved content in an existing browser gets the two new services once (`offeredServices` in `src/store.ts`). If you delete one in Admin it stays deleted.
- New motion: line drawings beside each Services group (they draw only while the group is on screen), arrows between the three "how to pick" steps, a three-step line for business papers, list items that pop in and tick themselves when a service opens. All of it uses transform, opacity or short line-draws, and stops when "reduce motion" is on.
