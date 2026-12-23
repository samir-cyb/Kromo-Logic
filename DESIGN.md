---
name: Orbit Forge
description: Websites, apps and software that make work easier.
colors:
  ink: "#15121e"
  raised-ink: "#211b2c"
  paper: "#f3f0f7"
  lilac: "#d3b9f1"
  contact: "#d3bce9"
  light-text: "#f3eef9"
  muted-text: "#c0b5cc"
  admin-ground: "#f5f3f8"
  admin-muted: "#746380"
  action-dark: "#24172f"
typography:
  display:
    fontFamily: "Manrope Variable, sans-serif"
    fontSize: "clamp(3rem, 5.8vw, 5.5rem)"
    fontWeight: 460
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope Variable, sans-serif"
    fontSize: "clamp(2rem, 3.3vw, 3.1rem)"
    fontWeight: 480
    lineHeight: 1.12
    letterSpacing: "-0.04em"
rounded:
  panel: "16px"
  image: "12px"
  field: "7px"
  small: "6px"
  step: "8px"
  section-desktop: "28px"
  section-mobile: "22px"
  control: "10px"
spacing:
  gutter: "6%"
  section-desktop: "90px"
  section-compact: "75px"
  section-mobile: "58px"
components:
  button-primary:
    backgroundColor: "{colors.lilac}"
    textColor: "#2a1938"
    rounded: "{rounded.control}"
    padding: "16px 22px"
  button-dark:
    backgroundColor: "{colors.action-dark}"
    textColor: "#f7f1ff"
    rounded: "{rounded.control}"
    padding: "16px 22px"
---

# Design System: Orbit Forge

## Overview

**Creative North Star: "Software you can understand."**

A clear, premium business website for Bangladesh. Deep plum and lavender remain the identity, but practical device and project imagery replaces abstract rings. Plain English, Bangla help text and obvious navigation lead the design.

**Key Characteristics:**
- Service-related 3D devices and a brief, skippable story.
- Clear pages and easy public language.
- Real project screenshots and working project links.

## Colors

Ink and raised plum support the main website. Lilac is the primary action color; paper is used for service sections and contact fields. Secondary colors are tonal purple variations. The admin retains a light working surface with high-contrast text. Color values in the frontmatter are the core primitives; small additional tonal and state colors are explicit in the source CSS.

## Typography

Manrope Variable is self-hosted. Main public paragraphs use roughly 15–16px with a comfortable line height. Headings scale responsively and use tracking no tighter than -0.04em. Bangla text uses available Bengali system fonts. Public categories say Online platform and Business software instead of unexplained SaaS/ERP acronyms.

## Layout

Six public pages, real software detail pages and admin share one header/footer. Native links carry separate page URLs. Static HTML entry files allow direct Windows opening. Page gutters are 6%; desktop sections use around 75–90px and mobile sections around 58px. Navigation becomes a menu below 900px, and core content stacks below 650px. Service detail sections pair plain explanations with concrete inclusions and examples. Software has filters and search. Contact keeps all three numbered sections visible.

## Elevation & Depth

The hero uses an actual WebGL laptop and phone with authored example interface textures, lighting and reflections. It reacts gently to pointer movement. GSAP adds restrained card perspective, page entrances, device parallax and step reveals. Surfaces mainly use tonal separation. The opening uses transformed task panels and two doors opening in perspective. No rings, torus geometry or abstract orbital objects remain.

## Shapes

Use gently rounded rectangles: roughly 6–10px for controls, 12–16px for panels and previews, and 22–28px for major section boundaries. The brand mark uses blocks and a directional corner. Do not reintroduce circular decorative forms or pill-shaped primary buttons.

## Components

### Story and motion

The approximately 5.8-second GSAP story shows manual tasks, brings them into one system, and reveals the homepage. It is skippable by button or Escape and only auto-plays once per session. Reduced motion bypasses the automatic story and disables intensive animation. No fake loading percentage is shown. Timelines and listeners clean up on unmount; GPU rendering pauses offscreen/in hidden tabs and disposes resources.

### Services and portfolio

Service pages explain what a service does, a simple example, who it helps, and what may be included. Each service leads to a preselected Contact form. The portfolio uses actual public screenshots with detail pages and external links. Login screens are labelled as public previews; they are not proof of private functionality or measured client results.

### Contact

All fields are visible: service choice, project description, optional company/budget, name, and phone/email. At least one contact method is required. Errors are specific and the saved state is explicit. This local preview does not send messages. Contact details are not fabricated.

### Admin

Admin manages the software portfolio, screenshots, clients/ventures and project enquiries alongside existing content/settings tools. A draft must be saved to apply it in this browser. Imports and image uploads have size/type validation; external links must use HTTP(S). JSON backups are supported. No authentication or database is implied.

## Do's and Don'ts

- Do use simple English and helpful Bangla text.
- Do make each page and action easy to find.
- Do use real project previews and the exact supplied links.
- Do keep motion skippable and reduced-motion aware.
- Don't add decorative rings or circular sculptures.
- Don't invent testimonials, customer metrics or client relationships.
- Don't describe local storage as a connected production system.

## Marketing scope update

The company offers both development and digital marketing. Samir leads the development work; the marketing partner leads social media/content, Facebook/Instagram/Google ad campaigns and Google search visibility. The homepage gives both service areas equal space. Services separates Development and Digital marketing, includes concrete examples and shows the separate ad-budget note. Contact accepts all nine service choices; Admin > Content edits them. The partner's responsibilities are explicit on About. No marketing client results, certifications, testimonials or revenue claims are invented. Existing saved content gains the three marketing services once, without erasing software projects, company links, enquiries or custom development copy.
