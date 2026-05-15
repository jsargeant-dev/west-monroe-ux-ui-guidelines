# West Monroe LLM Instructions

Use this file when an LLM needs direct guidance for generating West Monroe-branded digital assets.

## Source Priority

1. Follow `brand/brand-spec.json`.
2. Use `brand/tokens.json` and `brand/tokens.css` for implementation values.
3. Use `brand/component-spec.json`, `brand/logo-spec.json`, `brand/color-spec.json`, `brand/typography-spec.json`, and `brand/surface-composition-spec.json` for detailed rules.
4. Use `examples/proposal.html` and `examples/nav-hero-footer.html` as starter templates when the requested asset is similar.
5. Use `index.html` visual examples only as reinforcement.

## Path Rules

- Treat paths in `llms.txt` and `llm.txt` as relative to the deployed site root.
- Treat paths inside files in `brand/` as relative to the file that declares them unless otherwise noted.
- Prefer SVG logo assets when available, with PNG as fallback.

## Font Rules

- Use IBM Plex Sans only.
- Load Google Fonts with: https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap
- If Google Fonts cannot be loaded, use an approved self-hosted IBM Plex Sans equivalent.
- Do not substitute another sans-serif, display, serif, monospace, or system UI typeface.

## Core Rules

- Use White and Grounded Blue as the dominant palette.
- Use accent colors sparingly.
- Use Highlight Magenta and Highlight Blue as text only in approved accessible combinations.
- Use no gradients.
- Use no shadows.
- Use square corners for layout surfaces.
- Approved buttons and search fields may use the rounded 80px component treatment.
- Use borders, solid blocks, spacing, and scale for hierarchy.
- Use the full horizontal logo for all brand placements.
- Use the compass mark only as a favicon.
- Do not include brand voice or copy guidance from this package; copy guidance is handled by other tools.

## Starter Templates

- Use `examples/proposal.html` as a rich proposal landing page starter.
- Use `examples/nav-hero-footer.html` as a compact starter for navigation, hero, and footer structure.
- Adapt content, imagery, and section order to the task. Do not treat starter imagery or copy as required.

## Logo Rules

- Use the Grounded Blue horizontal logo on White, Light Gray, or Medium Gray.
- Use the white horizontal logo on Grounded Blue or Dark Gray.
- Do not recolor, stretch, crop, shadow, or place the logo over busy imagery.
- Minimum on-screen symbol height is `24px`.
- Clear space is `0.5x` the logo height on every side.

## Color Rules

- Primary palette order: White, Grounded Blue.
- Accent palette order: Highlight Magenta, Highlight Blue.
- Supporting neutrals order: Dark Gray, Medium Gray, Light Gray.
- Data visualization colors must follow the documented palette order.
- WCAG 2.0 AA is the accessibility target.

## Surface Rules

- No gradients.
- No shadows.
- Default corner radius is `0`.
- Approved border emphasis colors are Grounded Blue and Highlight Magenta.
- Use approved graphic assets only when they support the content, not as a required hero treatment.
- Use the whiteboard grid only as a single supporting asset behind or near content such as photos or boxes.
- Do not tile, repeat, or pattern the whiteboard grid as a background.
- Do not use the whiteboard grid as a background image inside boxes, cards, panels, containers, or section surfaces.

## Prompt Add-On

Use West Monroe UX/UI guidelines. Use IBM Plex Sans only, loaded from the documented Google Fonts URL or an approved self-hosted equivalent. Use White and Grounded Blue as dominant colors, with sparse accents from Highlight Magenta and Highlight Blue. Do not use gradients or shadows. Use square corners for layout surfaces; approved buttons and search fields may use the rounded 80px control treatment. Use borders, solid blocks, spacing, and scale for visual hierarchy. Use the whiteboard grid only as a single supporting asset behind or near content such as photos or boxes; never tile it, repeat it, pattern it as a background, or use it as a background image inside boxes, cards, panels, containers, or section surfaces. Use the full horizontal West Monroe logo, and use the compass mark only as a favicon. Follow WCAG 2.0 AA accessible text/background pairings. Start from the closest provided starter template when useful.
