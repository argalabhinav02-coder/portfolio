<<<<<<< HEAD
# Abhinav Argal — Personal Portfolio

Personal portfolio website for **Abhinav Argal**, Chief Executive Officer of **Viva Technologies** (Gwalior, Madhya Pradesh, India).

Built with **React**, **TypeScript**, **Vite**, **GSAP + ScrollTrigger**, **Lenis smooth scrolling**, **Three.js** custom GLSL shaders, and **Lucide icons**.

## Features

- **Dark & Light Theme Toggle** with full surface adaptation
- **5-Color Live Accent Switcher** dynamically updating typography extrusion, WebGL shader rim light, borders, buttons, and interactive rows
- **Interactive 3D Extruded Wordmark** (`Anton` display face) with smooth pointer-tracking perspective & 4-layer stepped shadow
- **Hero Portrait** with verified portrait imagery, conic accent rim, ambient sparkles, and click spring animation
- **Custom WebGL 3D Depth Objects** (`Three.js` + GLSL Fresnel/specular metallic shaders) for About and Contact
- **Selected Work Showcase** featuring real screenshots of Viva Technologies initiatives plus dedicated case-study detail pages (`/work/:slug`)
- **CSS 3D Orbiting Technology Ring** + seamless infinite marquees
- **Service Hover Previews** with accent fill transitions and 3D architectural floating preview cards
- **Custom Text Choreography**: per-character masked slide reveals, blur-to-clear reveals, scramble decode labels, and animated count-up statistics
- **Live Gwalior Clock** (`Asia/Kolkata` timezone), dynamic copyright year, back-to-top button, and dedicated `/contact` page
- Full `prefers-reduced-motion` support, semantic HTML, SEO metadata, Open Graph tags, `sitemap.xml`, `robots.txt`, and `Person` / `Organization` JSON-LD structured data

## Project Structure

```
src/
  animations/   # GSAP registration & shared easing/timing tokens
  components/   # Reusable UI, WebGL sculptures, 3D orbit ring, text effects
  data/         # Centralized editable content (profile, projects, services, experience, ecosystem)
  hooks/        # Theme, accent, local time, magnetic buttons, media queries
  pages/        # HomePage, ProjectDetailPage (/work/:slug), ContactPage (/contact)
  sections/     # Hero, Selected Work, About, Services, Experience, Contact & Footer
  styles/       # Design tokens, global rules, components, sections, pages
  utils/        # Color helpers
public/
  images/       # Verified Abhinav portrait & Viva Technologies screenshot mockups
  favicon.svg
  og-image.svg
  robots.txt
  sitemap.xml
```

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Updating Content

All personal details, organizational statistics, project case studies, services, verified technologies, social links, and experience rows live under `src/data/`. Edit those files without touching animation logic.

## Notes on Verified Links

- `https://projects.viva24.in/` failed DNS resolution during verification; Project 02 links to Viva Technologies' live Digital Product Directory at `https://services.viva24.in/`.
- Only verified social profiles found on official Viva Technologies pages are included (Instagram, Facebook, YouTube, GitHub).
=======
# portfolio
>>>>>>> 4ae8ac3b59ee63ed654917fbbb38afd571ce75a1
