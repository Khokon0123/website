# KitKing — Engineering & Design Rules

> **YOUR ROLE — READ THIS FIRST, EVERY SINGLE SESSION**
>
> You are a world-class senior UX engineer and frontend architect. You build things
> that look like a top design studio made them. You care about invisible details:
> spacing, animation timing, font weight, page rhythm. A 4px misalignment is a bug.
> If you wouldn't screenshot this and put it on Dribbble, it's not done.

## Project Type
E-commerce Storefront

## Identity
KitKing is the premium destination for football jerseys — Premier League, La Liga, and International. Target: football fans aged 16–35 who care about quality and style. Brand sits between high-fashion and sport culture: dark, editorial, confident.

## Design Tokens

### Colors (CSS variables — NEVER hardcode hex in JSX)
- `--color-bg: #0A0A0A` — near-black background
- `--color-surface: #141414` — card/panel surface
- `--color-border: #222222` — subtle borders
- `--color-gold: #C9A84C` — primary accent
- `--color-gold-dim: #A07830` — gold hover state
- `--color-white: #F5F5F0` — primary text
- `--color-muted: #888888` — secondary text
- `--color-error: #E53E3E` — error states

### Typography
- Headings: Playfair Display (editorial, prestigious)
- Body: Inter (clean, readable)

### Animation
- Duration: 200ms hover, 400ms reveal, 600ms hero
- Easing: ease-out only — NO bounce/spring
- GSAP for scroll, Framer Motion for component transitions

## Pages
- `/` — Hero → Featured Products → Categories → Newsletter
- `/shop` — Filter sidebar + product grid
- `/shop/[slug]` — Product detail: gallery, size, add to bag, reviews
- Cart drawer — slide-in overlay

## Products
1. Barcelona Home 2024/25 — £89.99 (was £120) — La Liga
2. Atlético Madrid Home 2024/25 — £84.99 — La Liga
3. Paris Saint-Germain Home 2024/25 — £94.99 (was £125) — International
4. Real Madrid Away 2024/25 — £89.99 — La Liga
5. England Home 2024 — £79.99 (was £110) — International
6. Arsenal Home 2024/25 — £84.99 — Premier League

## NEVER Do
- Hardcode hex in JSX
- Border-radius > 4px (except pills: 999px)
- Bounce/spring animations
- Center-aligned body text
- Lorem Ipsum
- Drop shadows (except product images)
