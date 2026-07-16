# Design QA

## Sources

- V1 hero reference: `/var/folders/y7/z1ryl8_x535b8sq7bzxwt08c0000gn/T/codex-clipboard-94745716-bc64-4d1d-b55a-436696e9d9c6.png`
- V1 marquee reference: `/var/folders/y7/z1ryl8_x535b8sq7bzxwt08c0000gn/T/codex-clipboard-9fb131bc-1cc4-4762-a751-c5aae412394f.png`
- Lithos material reference: `/Users/admin/Desktop/Codex.项目/个人作品集网站/output/playwright/lithos-spotlight.png`
- Normalized comparison references: `output/qa/reference-v1-hero-1664.png`, `output/qa/reference-v1-wall-1664.png`, `output/qa/reference-lithos-1664.png`

## Implementation Evidence

- Desktop hero: `output/qa/final-hero-desktop.png`
- Desktop weather hover: `output/qa/final-hero-hover.png`
- Desktop double marquee: `output/qa/final-workwall-desktop.png`
- Desktop project card: `output/qa/v3-project-card-desktop.png`
- Desktop project modal: `output/qa/v3-project-modal.png`
- Mobile hero: `output/qa/final-hero-mobile.png`
- Mobile marquee: `output/qa/v3-workwall-mobile.png`

## Viewports

- Desktop layout validation: 1920 x 958. The in-app browser screenshot backend exported a 1664 x 958 image, so reference captures were normalized to the same exported dimensions for visual comparison.
- Project validation: 1440 x 900.
- Mobile validation: 390 x 844.

## Comparison Findings

1. The V1 composition is restored: black full-screen stage, four-point navigation, oversized metallic headline, lower-left descriptor, lower-right contact action, and an overlapping hero object.
2. The Lithos black-rock and warm fissure language is carried into the globe through a rough dark Earth surface, orange night-light texture, subtle wire grid, and atmospheric rim.
3. Hover reveals a bounded radar-style false-color field rather than recoloring the whole globe. The readout updates latitude, longitude, rainfall, and reflectivity.
4. Chapter 2 matches the reference structure with two tightly stacked horizontal rows. Real weather project captures replace generic showcase imagery, and measured transforms move in opposite directions during the same scroll.
5. Mobile retains the four navigation targets, complete headline, visible globe, readable telemetry, and contact action without horizontal overflow.
6. The shorter name `LI` creates more negative space than the original `JACK`; this is an intentional identity substitution and the globe fills the same visual role as the original portrait.

## Interaction And Render Checks

- Production build passes with TypeScript validation.
- Desktop and mobile report no horizontal document overflow.
- The Three.js canvas is present and nonblank on desktop and mobile.
- Canvas-region pixel checks passed: desktop visible ratio 0.468, hover visible ratio 0.561, mobile visible ratio 0.452.
- Hover state activates and returns live probe values.
- Counter-scrolling rows changed from `-582 / -797` to `-839 / -540`, confirming opposite directions.
- Project modal opens, closes, locks background scroll, and supports Escape dismissal.

## History

- Pass 1: restored the V1 composition and double marquee; introduced the Three.js globe.
- Pass 2: brightened the rocky Earth, reduced the weather reveal radius, moved the headline below navigation, increased marquee travel, and corrected mobile globe centering.
- Pass 3: verified project stacking, modal behavior, desktop/mobile canvas rendering, hover telemetry, and same-input visual comparisons.

## Final Result

passed
