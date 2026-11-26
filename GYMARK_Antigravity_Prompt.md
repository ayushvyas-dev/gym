# Antigravity implementation prompt — GYMARK

You are a senior frontend engineer. Build the GYMARK fitness-apparel e-commerce homepage to match the supplied Figma design/reference artboard and the accompanying `GYMARK_Design_Implementation_Handoff.docx`.

## Required stack
- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- lucide-react for interface icons

## Source of truth
1. Use the GYMARK Figma page/artboard as the visual source of truth.
2. Use the handoff document for dimensions, colors, typography, spacing, component structure, responsive behavior, and interactions.
3. The imported SVG is a visual reference image, not a set of editable Figma layers. Rebuild the page with real HTML/CSS components; do not use the screenshot as the page background.
4. Use the supplied GYMARK logo/reference assets where available. If a clean logo asset is unavailable, recreate a simple text wordmark and use the supplied emblem only as an image asset. Do not invent a new brand identity.

## Page structure
Implement these sections in this order:
1. Announcement/header navigation: logo, Home, Shop dropdown, About, Technology, Contact, search, account, cart with live item count.
2. Hero campaign: dark industrial gym photography, red accent lighting, large headline “GYMARK COMPRESSION T-SHIRTS”, short supporting line, primary “SHOP NOW” CTA, slide/collection indicators.
3. Trust/benefit strip: premium performance fabric, fast shipping, secure payments, easy returns.
4. New Arrivals: intro copy and four product cards with image, badge, product name, rating/review count, INR price, compare-at price, and add-to-cart control.
5. Shop by Category: Compression T-Shirts, Oversized T-Shirts, Gym Shorts, Joggers, Accessories.
6. Brand story split section: gym lifestyle image and “MORE THAN A BRAND. A FITNESS MOVEMENT.” content.
7. Best Sellers: four product cards matching the product-card system.
8. Newsletter banner: “STAY AHEAD”, email input and submit action.
9. Footer: brand mark, quick links, customer care links, social links, brand tagline, copyright, payment marks.

## Design direction
- Premium, athletic, bold, performance-led.
- Near-black surfaces with red as the primary accent, white typography, and restrained gray secondary text.
- Industrial gym photography, dramatic red edge lighting, subtle texture, strong condensed display typography.
- Avoid generic SaaS styling, rounded pastel cards, excessive gradients, and oversized whitespace.
- Use consistent spacing and alignment; preserve the hierarchy and overall composition of the reference.

## E-commerce behavior
- Product cards: clickable product image/title, selectable size where appropriate, add-to-cart button.
- Cart: maintain cart state across route navigation; show item count in header; allow quantity changes and item removal in a cart drawer or cart page.
- Search: open a usable search panel or search route.
- Account: link to an account placeholder route; do not pretend authentication exists.
- Shop navigation: working dropdown or category links.
- Newsletter: validate email and show success/error feedback; do not claim an email was sent unless a real backend is connected.
- Use a local typed product data array so products can be replaced easily.
- Use Indian Rupee formatting (₹). Prices shown in the visual are sample design content only; mark them as configurable demo data, not confirmed retail prices.
- If no backend/payment provider is configured, implement a clearly labeled demo checkout flow. Do not collect or transmit real payment details.

## Responsive behavior
- Desktop: match the wide reference composition; horizontal navigation and four-column product grids.
- Tablet: compact navigation, two-column product grids, stacked story section.
- Mobile: mobile menu, single-column hero text over/above imagery, two-column product cards where legible (one column on narrow screens), horizontally scrollable category tiles, stacked newsletter and footer columns.
- Prevent horizontal overflow at all breakpoints. Maintain readable type and accessible tap targets.

## Engineering requirements
- Build reusable components: `SiteHeader`, `HeroSection`, `BenefitsBar`, `ProductSection`, `ProductCard`, `CategorySection`, `BrandStory`, `Newsletter`, `SiteFooter`, and `CartDrawer`.
- Use semantic HTML, accessible labels, keyboard focus states, alt text, and buttons/links with correct roles.
- Use `next/image` for local images where practical; keep images in `/public/images`.
- Use CSS variables or Tailwind theme tokens for the design system.
- Do not use one giant component. Keep components and data separated.
- No broken links, placeholder lorem ipsum, console errors, or hydration mismatches.
- Do not add unrequested sections or change the brand palette.
- If product photography is not supplied, use clearly named temporary assets/placeholders and keep image paths easy to replace.

## Before finishing
1. Inspect the existing project and preserve its current setup unless changes are required.
2. Implement the complete homepage and responsive states.
3. Run lint/type checks and the production build; fix errors.
4. Verify cart add/remove/quantity behavior and mobile navigation.
5. Summarize changed files, setup commands, demo limitations, and any assets still needed.
