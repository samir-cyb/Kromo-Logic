---
name: Orbit Forge
description: Thoughtful software, with a little more possibility.
colors:
  ink: "#15121e"
  raised-ink: "#201b2a"
  paper: "#f2f0f5"
  lilac: "#d4c0f2"
  contact: "#d5c3ed"
  light-text: "#f2edf9"
  muted-text: "#b3aabd"
  admin-ground: "#f5f3f8"
  admin-muted: "#746380"
typography:
  display:
    fontFamily: "Manrope Variable, sans-serif"
    fontSize: "clamp(3.5rem, 6.2vw, 6rem)"
    fontWeight: 440
    lineHeight: 1.06
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope Variable, sans-serif"
    fontSize: "clamp(2.15rem, 4.1vw, 3.75rem)"
    fontWeight: 450
    lineHeight: 1.12
    letterSpacing: "-0.04em"
rounded:
  panel: "16px"
  section-desktop: "36px"
  section-mobile: "25px"
  control: "100px"
spacing:
  gutter: "6%"
  section-desktop: "110px"
  section-mobile: "65px"
components:
  button-primary:
    backgroundColor: "{colors.lilac}"
    textColor: "#261c33"
    rounded: "{rounded.control}"
    padding: "17px 23px"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "#f6f0ff"
    rounded: "{rounded.control}"
    padding: "17px 23px"
---

# Design System: Orbit Forge

## Overview

**Creative North Star: "Ideas, set in motion."**

An independent software studio with a sculptural sense of movement. Soft lavender and restrained rounded surfaces balance a deep plum foundation. The signature story opens into a homepage anchored by an original metallic orbital sculpture. Theme and implementation were delegated by the user.

**Key Characteristics:**
- Sculptural motion with a quiet, readable interface.
- Soft curves and contrasting light and dark surfaces.
- Honest concept work and explicit local-preview boundaries.

## Colors

Lilac carries primary actions and identity. Ink is the main foundation; raised ink distinguishes narrative sections. Paper supports the service explorer, while a lavender contact surface closes the page. The administrative workspace uses a light ground and dark navigation rail. Frontmatter owns the exact token values.

## Typography

Manrope Variable is bundled locally. Display type uses a light-to-medium variable weight and no tighter than -0.04em tracking. Headings scale down for mobile; main paragraphs have comfortable line height. Tiny type inside concept interface pictures is decorative, hidden from assistive technology and labelled illustrative.

## Layout

Page gutters are 6%. Desktop sections separate by roughly 85–110px; mobile sections use about 65px. The service explorer, concept gallery, process and contact form vary the page's density. At 760px, primary grids stack and navigation becomes a menu. At 1100px, spacing and illustration sizes reduce. The admin rail becomes a drawer at 760px.

## Elevation & Depth

Tonal layers create depth on the page; the orbital sculpture uses real WebGL lighting. Concept artwork uses soft, offset shadows for its depicted interfaces. Administrative panels are outlined rather than shadowed. The fine-pointer spotlight is deliberately faint and absent on touch and reduced-motion devices.

## Shapes

Major section tops curve at 36px on desktop and 25px on mobile. Ordinary image and panel radii range from 12–16px. Pills belong to actions, tags and small controls. The circles in the identity and sculpture are literal geometry.

## Components

### Opening and motion

The GSAP intro lasts about 4.1 seconds, is skippable by button or Escape, and plays once per tab session. The footer can replay it. Reduced motion skips the automatic story and disables scroll animation, spotlight and sculpture movement. No fake loading progress is shown.

Masked type and the orbital entrance establish the main reveal. ScrollTrigger adds subtle sculpture parallax, readable text emphasis and process progress. Native scrolling remains intact. WebGL caps pixel density and frame rate, pauses rendering offscreen/in hidden tabs, and disposes its resources on unmount.

### Services and enquiries

Service tabs are keyboard-operable and expose associated panels. Form labels, validation, focus treatment and a clear saved state are provided. The form explicitly states that local preview enquiries stay in this browser and no automated email is sent.

### Studio admin

The same brand becomes a quieter workspace. Counts derive from stored records. Edits are drafts until Save; JSON export/import supports backup. Authentication and a server are not connected. Optional email links open the user's own mail application; they do not send automatically.

## Do's and Don'ts

- Do keep motion skippable and reduced-motion aware.
- Do label synthetic concept examples clearly.
- Do keep the temporary company name configurable.
- Don't invent client logos, testimonials, revenue or results.
- Don't describe browser-local persistence as a production CMS.
- Don't publish without connecting and securing the required backend.
