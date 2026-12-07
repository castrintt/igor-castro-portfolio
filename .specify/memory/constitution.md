<!--
Sync Impact Report
- Version change: template → 1.0.0 (initial ratification)
- Modified principles:
  - [PRINCIPLE_1_NAME] → I. Accessibility First (NON-NEGOTIABLE)
  - [PRINCIPLE_2_NAME] → II. Evidence-Based Authenticity
  - [PRINCIPLE_3_NAME] → III. Simplicity & Static-First (YAGNI)
  - [PRINCIPLE_4_NAME] → IV. Clean Code & Security by Design
  - [PRINCIPLE_5_NAME] → V. Craft & Performance Discipline
- Added sections:
  - Technical Stack & Architecture Constraints
  - Development Workflow & Quality Gates
  - Governance
- Removed sections: None
- Follow-up TODOs: None
-->

# Igor Castro Portfolio Constitution

## Core Principles

### I. Accessibility First (NON-NEGOTIABLE)

Every interactive element (themed navigation menus, roadmap, project views, audio player) MUST be
fully operable via keyboard, expose semantic HTML/ARIA for screen readers, and maintain WCAG 2.1 AA
contrast and visible focus states. Scroll-linked profile animations MUST honor
`prefers-reduced-motion: reduce` and MUST NOT use scroll-jacking. Ambient Shire-inspired audio MUST
NOT bypass browser autoplay policies or play unprompted without an explicit, keyboard-accessible
play/pause/mute control (WCAG 1.4.2).

### II. Evidence-Based Authenticity

All portfolio content—roadmap milestones, projects, technical weight, biography, and external
links—MUST trace back to verified user assets recorded in `PRODUCT.md` (GitHub, LinkedIn, CV
archive, and Stitch visual base). Invented metrics, fabricated testimonials, or unverified claims
are strictly prohibited.

### III. Simplicity & Static-First (YAGNI)

The codebase MUST operate as a single-repository Next.js App Router application configured with
`output: 'export'` and managed by Bun, with no backend services or monorepo orchestration
(e.g., Turborepo) unless a concrete, multi-package requirement is ratified. New dependencies and
abstractions MUST be justified by immediate specification needs.

### IV. Clean Code & Security by Design

Components and utilities MUST maintain single responsibility, shallow nesting, and domain-accurate
naming. Secrets, tokens, or local machine paths MUST NOT be committed or bundled. Static output
MUST sanitize any rendered rich/external content and follow least-privilege browser practices.

### V. Craft & Performance Discipline

The Middle-earth aesthetic MUST reinforce senior fullstack credibility rather than obscure it.
Static bundles, fonts, images, and audio files MUST be optimized for Core Web Vitals (LCP, CLS,
INP) across desktop and mobile viewports.

## Technical Stack & Architecture Constraints

- **Runtime & Package Manager:** Bun
- **Framework:** Next.js (App Router) with static export (`output: 'export'`) in a single repository
- **Product & Design Authority:** `PRODUCT.md` defines product truth; `.impeccable/config.json`
  enforces `buildPath: "code"`; `DESIGN.md` (when created) defines visual tokens and layout rules
- **Audio & Motion:** Royalty-free Shire-inspired ambient track with low default volume and explicit
  user control; CSS scroll-driven animations or lightweight motion respecting
  `prefers-reduced-motion`

## Development Workflow & Quality Gates

- **Spec-Driven Pipeline:** Features follow `/speckit-constitution` → `/speckit-specify` →
  `/speckit-plan` → `/speckit-tasks` → `/speckit-analyze` → `/speckit-implement`.
- **Verification Gates:** Every implementation slice MUST pass static type-checking, linting,
  `next build` static export, keyboard/screen-reader accessibility checks, and Impeccable UI
  auditing before acceptance.

## Governance

This constitution supersedes ad-hoc implementation choices. Any amendment requires updating
`.specify/memory/constitution.md` with an incremented semantic version (`MAJOR` for incompatible
principle changes, `MINOR` for new principles or material expansions, `PATCH` for clarifications)
and a Sync Impact Report.

**Version**: 1.0.0 | **Ratified**: 2026-12-07 | **Last Amended**: 2026-12-07
