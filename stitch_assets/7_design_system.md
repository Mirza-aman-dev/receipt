---
name: Mirza Systematic
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#464555'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4d44e3'
  primary: '#3525cd'
  on-primary: '#ffffff'
  primary-container: '#4f46e5'
  on-primary-container: '#dad7ff'
  inverse-primary: '#c3c0ff'
  secondary: '#575e70'
  on-secondary: '#ffffff'
  secondary-container: '#d9dff5'
  on-secondary-container: '#5c6274'
  tertiary: '#7e3000'
  on-tertiary: '#ffffff'
  tertiary-container: '#a44100'
  on-tertiary-container: '#ffd2be'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#3323cc'
  secondary-fixed: '#dce2f7'
  secondary-fixed-dim: '#c0c6db'
  on-secondary-fixed: '#141b2b'
  on-secondary-fixed-variant: '#404758'
  tertiary-fixed: '#ffdbcc'
  tertiary-fixed-dim: '#ffb695'
  on-tertiary-fixed: '#351000'
  on-tertiary-fixed-variant: '#7b2f00'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
  surface-white: '#FFFFFF'
  border-subtle: '#E5E7EB'
  success-emerald: '#10B981'
  warning-amber: '#F59E0B'
  error-rose: '#F43F5E'
  text-muted: '#6B7280'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  numeric-data:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  margin-page: 32px
  gutter-grid: 24px
  stack-sm: 4px
  stack-md: 12px
  stack-lg: 24px
---

## Brand & Style
The design system is anchored in a philosophy of **Technical Precision** and **Understated Luxury**. It targets professional accountants and business owners who value efficiency and institutional reliability. 

The aesthetic is **Modern Corporate Minimalism**, blending the rigorous grid structures of fintech with the spacious, airy feel of high-end productivity tools. It avoids decorative flourishes, instead finding beauty in functional clarity: 1px hairlines, generous negative space, and a laser-focus on information hierarchy. The emotional response should be one of total control and absolute accuracy.

## Colors
The palette is dominated by **Neutrals** to ensure financial data remains the focal point. 
- **Primary:** A sophisticated "Tech Blue" used sparingly for primary actions and active states.
- **Surface:** A tiered white-on-off-white approach. The main background is a very light gray (`#F9FAFB`), while content containers use pure white (`#FFFFFF`) to create subtle depth.
- **Typography:** Near-black (`#111827`) provides maximum contrast without the harshness of pure black.
- **Semantics:** Emerald, Amber, and Rose are reserved strictly for status indicators (Paid, Pending, Overdue) and are utilized with low-saturation backgrounds for a refined look.

## Typography
The design system utilizes **Inter** for its exceptional legibility and neutral, professional character. 
- **Financial Data:** Must always use `tabular-nums` (tnum) to ensure columns of figures align vertically in tables.
- **Hierarchy:** Contrast is achieved through weight (Medium to Bold) rather than excessive size shifts.
- **Labels:** Small, uppercase labels with slight letter-spacing are used for metadata and table headers to distinguish them from actionable content.

## Layout & Spacing
A strictly enforced **8px linear scale** governs all spatial relationships. 
- **Grid:** A 12-column fixed-width grid for desktop (max-width 1280px) to maintain a readable line length for financial reports.
- **App Layout:** A fixed left sidebar (240px) with a fluid content area.
- **Margins:** Generous page margins (32px+) prevent the UI from feeling "crowded," reinforcing the premium positioning.
- **Tables:** High-density data should maintain a row height of 48px, while standard views use 56px.

## Elevation & Depth
Depth is conveyed through **Low-Contrast Outlines** and **Tonal Layering** rather than heavy shadows.
- **Flat Surfaces:** Primary interface elements exist on the same plane, separated by 1px borders in `#E5E7EB`.
- **Active Elevation:** Only floating elements (dropdowns, modals) receive shadows. Shadows should be "Stripe-style": large blur radius (20-40px), very low opacity (4-8%), and a slight downward offset.
- **Interactive States:** Buttons use a subtle 1px inner-border (stroke) to simulate a slight "pressed" or "raised" tactile feel.

## Shapes
The shape language is **Soft (4px - 6px)**. This provides a modern, approachable edge while maintaining the "technical" feel of a professional tool. 
- **Buttons & Inputs:** 6px radius.
- **Cards & Modals:** 8px radius.
- **Checkboxes:** 4px radius. 
Sharp corners are avoided to prevent a "legacy software" feel, but large radii (pills) are avoided to keep the system looking serious and structured.

## Components
- **Buttons:** Primary buttons use a solid indigo background with white text. Secondary buttons use a white background with a 1px border. All buttons have a height of 36px or 40px.
- **Segmented Controls:** Used for toggling views (e.g., Monthly/Weekly). These are flat containers with a subtle background-gray and a white "sliding" active state.
- **Data Tables:** The core of the system. Header rows use `#F9FAFB` background, `label-caps` typography, and 1px bottom borders. No vertical grid lines.
- **Inputs:** Clean, 1px bordered boxes. On focus, the border transitions to the primary indigo with a subtle 2px outer glow (ring).
- **Chips/Badges:** Used for status. Small text, medium weight, with low-opacity background tints of the semantic colors (e.g., light green background with dark green text for "Paid").
- **Documentation/Receipt View:** A dedicated "Paper" component that mimics the physical receipt, using slightly different typography (Source Serif) to distinguish the output from the interface.