# Design QA

## Evidence

- Source visual truth: `.reference/source-desktop-top.png` and `.reference/source-mobile-top.png`
- Implementation: `.reference/implementation-desktop-top.png` and `.reference/implementation-mobile-top.png`
- Combined comparisons: `.reference/qa-desktop-comparison.png` and `.reference/qa-mobile-comparison.png`
- Desktop viewport: 1280 x 720 CSS px, device scale factor 1
- Desktop source and implementation pixels: 1280 x 720 each; no density normalization required
- Mobile viewport: 390 x 844 CSS px, device scale factor 1
- Mobile source and implementation pixels: 390 x 844 each; no density normalization required
- State: home page, initial carousel slide, logged-out account controls

## Full-View Comparison

The implementation matches the reference's compact header, full-width fashion carousel, four-column desktop grid, single-column mobile grid, local Urbanist typography, image crop, product-card density, sale styling, and dark footer treatment. Logged-out visitors see the reference-style Sign In and Sign Up controls; authenticated visitors get an account menu with private order history.

## Focused Comparison

The header, hero, carousel controls, and first product card are readable at full resolution in both combined comparisons. These regions cover the highest-fidelity typography, spacing, imagery, icons, and responsive behavior, so no additional crop was required.

## Required Fidelity Surfaces

- Fonts and typography: bundled source Urbanist font is used; weights, line heights, wrapping, and zero letter spacing match the reference closely.
- Spacing and layout rhythm: header height, hero-to-grid transition, desktop grid tracks, mobile card inset, radii, and control sizes align with the source.
- Colors and tokens: warm paper background, near-black controls, orange sale action, muted borders, and footer colors match the captured source.
- Image quality and asset fidelity: all hero, product, payment, and font assets were bundled from the source and served locally with matching crops; no hotlinks or placeholder imagery remain.
- Copy and content: product names, prices, discounts, carousel copy, and primary labels follow the source. Order-history copy is the requested extension.

## Interaction Verification

- Tested product search and a one-result filtered state.
- Tested product detail navigation.
- Tested add to cart, quantity increment, subtotal and shipping updates, and cart reset state.
- Tested the logged-out order-history gate and checkout redirect to `/sign-in?callbackUrl=/cart`.
- Verified that order creation and order-history queries use authenticated server procedures and account-owned database records.
- Tested desktop and 390 x 844 mobile layouts.
- Checked browser console errors on the final desktop/mobile capture: none.

## Comparison History

- P2: desktop hero title wrapped and the hero region was too short. Increased title width, prevented desktop wrapping, and matched the captured hero height. Post-fix evidence: `.reference/qa-desktop-comparison.png`.
- P2: product-grid inset and New Arrival badge styling differed between desktop and mobile. Removed the desktop inset, restored white desktop badges, and scoped the orange badge to the first mobile card. Post-fix evidence: both combined comparisons.
- P2: source hero faded into the product background while the implementation ended abruptly. Added responsive bottom fade treatments. Post-fix evidence: both combined comparisons.

## Findings

No actionable P0, P1, or P2 differences remain. Authenticated account and order-history states are intentional functional extensions.

## Follow-up Polish

- P3: carousel timing may reveal a different source slide when screenshots are taken after several seconds.

final result: passed
