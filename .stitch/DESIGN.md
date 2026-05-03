---
name: Obsidian & Earth
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#d0c5af'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#99907c'
  outline-variant: '#4d4635'
  surface-tint: '#e9c349'
  primary: '#f2ca50'
  on-primary: '#3c2f00'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#735c00'
  secondary: '#ffb598'
  on-secondary: '#591d00'
  secondary-container: '#79300e'
  on-secondary-container: '#ff9c73'
  tertiary: '#c5d3b7'
  on-tertiary: '#283420'
  tertiary-container: '#aab79d'
  on-tertiary-container: '#3d4834'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#ffdbce'
  secondary-fixed-dim: '#ffb598'
  on-secondary-fixed: '#370e00'
  on-secondary-fixed-variant: '#79300e'
  tertiary-fixed: '#d9e7cb'
  tertiary-fixed-dim: '#bdcbb0'
  on-tertiary-fixed: '#141e0d'
  on-tertiary-fixed-variant: '#3e4a35'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  h1:
    fontFamily: Noto Serif
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h2:
    fontFamily: Noto Serif
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  h3:
    fontFamily: Noto Serif
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: '0'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '300'
    lineHeight: '1.8'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.2em
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 32px
  margin-edge: 64px
  section-gap: 128px
---

## Brand & Style

This design system is built on the philosophy of "Quiet Luxury." It targets a discerning clientele who values atmosphere as much as the menu. The brand personality is enigmatic, sophisticated, and deeply intentional. By prioritizing darkness and depth, the UI recedes to let high-fidelity food photography become the primary focal point.

The design style is **Minimalist with immersive layering**. It utilizes generous negative space to create a sense of calm and exclusivity. To add a tactile dimension to the digital experience, it incorporates subtle parallax-ready layering, where elements float at different perceived depths, mimicking the physical layers of a finely plated dish or the low-light ambiance of a high-end dining room.

## Colors

The palette is anchored in a monochromatic dark base to establish a moody, high-end atmosphere. **Obsidian** serves as the primary canvas, providing a "void" that absorbs light and directs attention to content. **Charcoal** is used for secondary surfaces and container depth.

Accents are drawn from organic, earthy elements:
- **Champagne Gold:** Used sparingly for primary actions, subtle borders, and highlights to signify prestige.
- **Terracotta:** An organic warmth used for interactive states or to highlight seasonal culinary features.
- **Sage Green:** A muted, botanical tone for secondary indicators, evoking freshness and heritage.
- **Text:** High-readability off-whites and soft champagne tints are used to prevent harsh contrast against the dark background.

## Typography

The typographic hierarchy relies on the tension between a romantic, high-contrast serif and a utilitarian sans-serif.

**Noto Serif** is reserved for headlines and editorial pull-quotes. It should be typeset with tight tracking in larger sizes to emphasize its elegant silhouettes. **Inter** provides the functional balance, utilized for body copy and navigational elements. By using a light font weight (300) for large body blocks and a wider line height (1.8), the design system achieves the "airy" feel requested, ensuring that even dense information feels premium and unhurried. 

Use **Label-Caps** for metadata, category tags, and small eyebrows to create a rhythmic, architectural structure within the layout.

## Layout & Spacing

This design system employs a **Fixed Grid** model centered within the viewport. The layout philosophy is defined by "The Luxury of Space"—using exaggerated vertical gaps between sections to slow down the user's scroll speed and encourage immersion.

- **Grid:** A 12-column grid with wide 32px gutters to prevent visual clutter.
- **Margins:** Aggressive 64px outer margins ensure content feels framed like a piece of art.
- **Rhythm:** Spacing follows a strict 8px base, but component-to-component gaps should lean toward larger multiples (e.g., 48px, 64px) to maintain the minimalist aesthetic.

## Elevation & Depth

Depth in this design system is achieved through **Tonal Layering** and **Glassmorphism** rather than traditional drop shadows.

1.  **Tonal Tiers:** The base level is Obsidian (#0D0D0D). Floating cards or sections use Charcoal (#1A1A1A) with a subtle 1px border in a low-opacity Gold or Grey.
2.  **Backdrop Blurs:** Navigation bars and overlays use a high-saturation background blur (20px+) with a 10% opacity Charcoal fill. This creates a "frosted obsidian" effect that maintains the moody vibe while allowing underlying colors to bleed through.
3.  **Parallax Layers:** UI elements (like floating ingredient descriptions or reservation buttons) should be assigned different Z-index depths, moving at 0.9x or 1.1x scroll speed to create a tactile sense of physical space.

## Shapes

To maintain a sophisticated and architectural feel, this design system utilizes **Sharp (0px)** corners for all primary containers, buttons, and images. The absence of rounded corners communicates precision and modern elegance.

When "organic" accents are required, they are achieved through the content (photography of ingredients, curved plates, flowing wine) rather than the UI geometry itself. This contrast between the rigid, sharp-edged frame and the soft, organic subjects within creates a premium, gallery-like presentation.

## Components

- **Buttons:** Primary buttons are ghost-style with a 1px Champagne Gold border and sharp corners. On hover, they fill with Gold and transition text to Obsidian.
- **Input Fields:** Minimalist design consisting only of a 1px bottom border (Champagne Gold) and a floating label in Inter (Label-Caps). No background fill.
- **Cards:** Image-dominant with no visible borders. Text overlays should use a subtle gradient fade from the bottom (Obsidian) to ensure legibility of Serif headlines.
- **Navigation:** Top-tier navigation uses high letter-spacing and Noto Serif for a "Menu" feel. Active states are indicated by a subtle Terracotta dot beneath the item.
- **Lists:** Menu items should be separated by a hairline 1px Charcoal border, with prices set in Inter (Light) to remain unobtrusive.
- **Featured Component (The "Plating" Card):** A parallax-enabled card where the food image sits on the base layer, and the description/price floats on a transparent layer slightly above it, creating depth during scroll.