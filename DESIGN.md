# Design Brief

## Direction

Yard 64 Luxury Nightlife — Premium dark lounge bar website capturing Mumbai's upscale nightlife aesthetic through sophisticated black, warm gold, and amber tones.

## Tone

Refined nocturnal luxury — executing a bold commitment to deep darkness paired with rich metallic accents, evoking high-end Mumbai cocktail lounges without pastiche.

## Differentiation

Warm golden accent borders and glowing highlights paired with near-black backgrounds create unmistakable nightlife luxury; high-contrast cream text ensures readability while maintaining premium aesthetic.

## Color Palette

| Token      | OKLCH           | Role                                      |
| ---------- | --------------- | ----------------------------------------- |
| background | 0.12 0 0        | Near-black nightclub backdrop             |
| card       | 0.18 0 0        | Elevated surface; menu, gallery, sections |
| foreground | 0.95 0 0        | High-contrast cream text                  |
| primary    | 0.68 0.15 70    | Warm gold; navigation, CTAs, active      |
| accent     | 0.65 0.18 45    | Warm amber; highlights, accents, borders |
| muted      | 0.20 0.01 0     | Shadow grey; secondary text, disabled     |
| border     | 0.24 0.02 70    | Warm subtle divider                       |

## Typography

- Display: Fraunces — elegant serif for hero headings, premium venue branding
- Body: GeneralSans — modern sans-serif for menus, descriptions, body copy
- Scale: hero `text-5xl/6xl font-display`, h2 `text-3xl font-display`, label `text-sm font-body`, body `text-base font-body`

## Elevation & Depth

Three-tier surface hierarchy via OKLCH lightness (background `0.12` → card `0.18` → popover `0.22`). Shadow hierarchy reinforces depth: `shadow-card` (4px/12px blur) for default cards; `shadow-elevated` (10px/30px blur) for hover/modal states; `shadow-premium` (8px/24px blur) for premium featured zones (hero overlay, featured menu items). Gallery images elevated via `shadow-card` with accent framing — no glow effects; depth sourced from photographic composition and refined shadow layering.

## Structural Zones

| Zone       | Background    | Border       | Notes                                   |
| ---------- | ------------- | ------------ | --------------------------------------- |
| Header     | card          | border-b     | Sticky nav with golden accent on active |
| Hero       | background    | —            | Full viewport with card overlay         |
| Sections   | background/card | —            | Alternate bg-background and bg-card     |
| Gallery    | card          | accent       | Images with warm amber frame            |
| Footer     | card          | border-t     | Address, hours, links with gold accents |

## Spacing & Rhythm

Vertical rhythm via alternating content backgrounds (background → card → background); sections padded with `py-16 md:py-24`; grid columns on amenities/gallery with 16px gap; micro-spacing via `gap-4` and `px-4 md:px-8`.

## Component Patterns

- **Gallery Cards**: `.gallery-frame` class combines `border-2 border-accent/70 shadow-card` with image containers; accent frame transforms photos into premium artifacts
- **Menu Cards**: `.card-accent` applies left-accent border accent for hierarchy; `shadow-card` lifts content off background
- **Buttons**: Minimal radius (`rounded-sm`), golden bg (`bg-primary`), dark text, transition-smooth hover with `opacity-90`
- **Section Dividers**: Alternate `.section-divider` (subtle grey) with `.section-divider-accent` (bold amber) to break visual monotony
- **Hover States**: `.hover-lift` and `.hover-accent` provide interactive feedback; cards translate up with elevated shadow

## Motion

- Entrance: Fade-in on scroll using intersection observer (opacity 0 → 1, duration 600ms)
- Hover: Button darkens via `opacity-90`, cards lift via `translate-y-1` + shadow increase
- Decorative: None; restraint maintains premium feel

## Constraints

- Dark mode only; no light theme toggle
- Minimal radius throughout (0–8px); no large rounded corners
- No gradients, no blur effects; clean geometry and depth via surface layers
- Typography weights: regular (body), bold (headings), mono (pricing/details)

## Image Integration & Visual Richness

Gallery grid features high-quality bar ambiance, cocktail, and dining photography framed with warm accent borders (border-accent 2px) to elevate "plain" layouts into premium compositions. Hero section photo container anchors entire page with accent-framed overlay. Menu section cocktail imagery receives left-accent border accent (border-l-4) for hierarchy. All photography surfaces use shadow-premium and shadow-card for refined depth without glow.

## Signature Detail

Warm golden accent borders (`border-accent`) deployed strategically on gallery frames, card edges, and section dividers create visual continuity and reinforce Mumbai luxury nightlife aesthetic. Accent-framing transforms standard image grids into premium galleries; left-border accents on cards add refined directional emphasis. No gradients or decorative blur — depth sourced from photography composition, surface layering, and sophisticated shadow hierarchy.


