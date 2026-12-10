# Midas Jewellery

A catalogue website for Midas, a brand of handcrafted jewellery made in Greece. It presents the brand, the four jewellery collections and the information a customer needs before buying on Etsy.

Built with Next.js (App Router), React and TypeScript, styled with CSS Modules.

## Features

- **Home page** with a hero, category grid, an auto-advancing featured products strip, the shop's advantages, customer reviews and an FAQ.
- **Four collection pages** (`/collections/rings`, `/earrings`, `/necklaces`, `/bracelets`) generated at build time from a single route with `generateStaticParams`. Each page has its own title and description, and unknown collections return a 404.
- **Responsive layouts** for desktop, tablet and mobile.
- **Reduced-motion support**: the scroll reveal and carousel slide animations are turned off for `prefers-reduced-motion`. Revealed sections also stay visible when JavaScript is disabled.
- **Images and fonts** delivered through `next/image` and `next/font` (Inter).

## Implementation notes

- **Server Components by default.** Only two components run in the browser: `FeaturedProducts`, which needs a timer and state, and `Reveal`, which uses an `IntersectionObserver`. `Reveal` receives server-rendered sections as `children`, so wrapping a section doesn't turn it into client code.
- **Content is separate from the UI.** Text, products, collections, reviews and FAQs live in typed modules in `src/data`, so components only handle layout.
- **The featured products are shuffled after mount**, not during render. A random order during render would differ between the server and the browser and cause a hydration mismatch.
- **Small shared UI primitives** (`Container`, `Section`, `Heading`, `Button`) keep spacing and typography consistent without a component library.

## Project structure

```
src/
  app/
    layout.tsx                 Root layout, font and default metadata
    page.tsx                   Home page
    collections/[category]/    Statically generated collection pages
    globals.css                Design tokens and base styles
  components/
    layout/                    Header and Footer
    sections/                  Home page sections (Hero, Categories, FAQ, ...)
    ui/                        Reusable building blocks (Button, Container, Reveal, ...)
  data/                        Typed site content
public/images/                 Branding, category and product photos
```

## Getting started

Requires Node.js 20.9 or later.

```bash
npm ci
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Script              | Purpose                          |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start the development server     |
| `npm run build`     | Create a production build        |
| `npm start`         | Serve the production build       |
| `npm run lint`      | Run ESLint                       |
| `npm run typecheck` | Run the TypeScript compiler      |

The build downloads the Inter font from Google Fonts through `next/font/google`, so it needs network access.

## Demo content and known limitations

This is a portfolio project. Some content is still placeholder material waiting for confirmation from the brand:

- The Etsy, Instagram and product links point to `#`.
- The reviews use generic attribution, and the first FAQ answer is a placeholder.
- The contact email has not been confirmed.

Known limitations:

- The main section navigation is hidden on screens 800px wide and below. There is no mobile menu yet.
- The header's section links (Collections, About, Reviews, FAQ) only work on the home page.
- The featured products strip advances every four seconds and has no pause control, including under reduced motion.
- Some small gold and grey text doesn't meet the WCAG AA contrast ratio.
