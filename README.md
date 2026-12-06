# ADHAVAN — Farbe 3D Film eCommerce

A recreation of the Farbe 3D film eCommerce experience, adapted and deployed by **Adhavan T S B** as an independent GitHub Pages project.

**Live site:** https://adhavantsb.github.io/AD-FlimRoll-Ecom/
**Repository:** https://github.com/ADHAVANTSB/AD-FlimRoll-Ecom

![ADHAVAN Farbe homepage](docs/screenshots/home.png)

## About

This project recreates the Farbe storefront experience: a scroll-driven 3D hero with animated film canisters and packaging, product sections, a persistent cart, and a complete checkout-style flow.

The application is built with Nuxt 4 and renders content from Prismic. The 3D scene uses TresJS and Three.js with GLTF models and an HDR environment. GSAP drives the scroll transitions, and Tailwind CSS handles the responsive layout.

The site is statically generated and hosted entirely on GitHub Pages. No external hosting account, deployment CLI, or paid service is required.

## Screenshots

| Home | Cart |
| --- | --- |
| ![Home page](docs/screenshots/home.png) | ![Cart with a product](docs/screenshots/cart.png) |

<p align="center">
  <img src="docs/screenshots/mobile.png" width="320" alt="Mobile layout">
</p>

## Visual parity

The 3D hero, canvas, camera, responsive breakpoints, and scroll composition were measured against the reference Farbe site. See [docs/visual-parity.md](docs/visual-parity.md) for the measurements, side-by-side comparisons, and the animation-phase explanation behind the apparent pose differences.

## Features

- Interactive 3D film canisters and packaging, rendered in the browser with TresJS and Three.js
- Scroll-linked camera and product transitions powered by GSAP
- Prismic-driven pages, navigation, products, and footer content
- Product catalogue with EUR pricing and add-to-cart interactions
- Cart persisted in `localStorage` across sessions
- Demo checkout flow that clears the cart and redirects to the thank-you page
- Responsive layouts for desktop, tablet, and mobile
- Static generation with Nuxt and automatic deployment through GitHub Actions

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Nuxt 4, Vue 3 |
| Content | Prismic (`@nuxtjs/prismic`) |
| 3D | TresJS, Three.js, `@tresjs/cientos` |
| Motion | GSAP |
| Styling | Tailwind CSS 4 |
| Icons and fonts | `@nuxt/fonts`, local assets |
| Payments (optional) | Stripe via `@unlok-co/nuxt-stripe` |
| Hosting | GitHub Pages |

## Local development

Requirements: Node.js 22+ and pnpm 10.16.1.

```bash
pnpm install
pnpm dev
```

The development server runs at `http://localhost:3000`.

Useful commands:

```bash
pnpm lint       # Lint the project
pnpm generate   # Generate the static site
pnpm preview    # Preview the generated site
```

## Production build

The production build is a fully static export:

```bash
pnpm generate
```

The output is written to `.output/public`. When deploying to a GitHub Pages project site, set the base path at build time:

```bash
NUXT_APP_BASE_URL=/AD-FlimRoll-Ecom/ pnpm generate
```

## Deployment

Deployment is handled by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Push to `main` (or run the workflow manually).
2. GitHub Actions installs dependencies and runs `pnpm generate` with the correct base path.
3. The generated site is uploaded as a Pages artifact and deployed with `actions/deploy-pages`.
4. The live site is published at the repository's GitHub Pages URL.

Repository settings required once: **Settings → Pages → Build and deployment → Source: GitHub Actions**. No personal access token or external hosting account is needed.

## Static hosting and payments

GitHub Pages only serves static files. It cannot run the server endpoints in `server/api` at request time.

- Product data is fetched during the static build, so the catalogue and prices are baked into the generated pages.
- Checkout runs in demo mode: it validates the flow, clears the cart, and shows the thank-you page without charging a card.
- Real Stripe checkout requires a Node.js server runtime, a Stripe secret key, and a deployed backend. That is outside the scope of a GitHub Pages-only deployment.

## Project identity

- **Developer:** Adhavan T S B
- **Brand:** ADHAVAN
- **GitHub:** [ADHAVANTSB](https://github.com/ADHAVANTSB)
- **Live deployment:** [adhavantsb.github.io/AD-FlimRoll-Ecom](https://adhavantsb.github.io/AD-FlimRoll-Ecom/)

## Credits and license

This project is an adaptation of the open-source [Farbe starter](https://github.com/prismicio-community/nuxt-starter-prismic-farbe) created by [Prismic](https://prismic.io). The original application source, design, 3D models, product artwork, and demo content remain the work of their original authors and are used under the Apache License 2.0.

The GitHub Pages deployment configuration, static-hosting adaptation, project documentation, and personal project presentation are maintained by Adhavan T S B. Screenshots show this deployed implementation.

Licensed under the [Apache License 2.0](LICENSE). The original copyright notice in [`LICENSE`](LICENSE) is preserved.

Content is served from the public Farbe Prismic demo repository. The Farbe brand, product details, contact address, and social links shown in the storefront are demo content from that repository, not an ADHAVAN commercial storefront. Third-party libraries retain their own licenses and copyright notices.
