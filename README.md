# Syed Munwar Ali — Interactive Developer Portfolio

A modern, responsive developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 + CSS custom properties (`Midnight Blue + Electric Indigo + Cyan` dark theme and consistent light theme)
- **Motion:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React

## Project Structure

```text
├── index.html                   # SEO metadata, Google Fonts, Person JSON-LD schema
├── public/
│   ├── images/
│   │   └── finsery-live.webp    # Live screenshot of https://finsery.com/
│   ├── robots.txt
│   ├── sitemap.xml
│   └── Syed-Munwar-Ali-Resume.pdf
└── src/
    ├── data/
    │   └── portfolio.ts         # Centralized content, links, projects & Q&A config
    ├── components/
    │   ├── Navbar.tsx
    │   ├── HeroSection.tsx
    │   ├── ProfileImage.tsx
    │   ├── ImpactStats.tsx
    │   ├── AboutSection.tsx
    │   ├── ProjectShowcase.tsx
    │   ├── PcaPipelinePreview.tsx
    │   ├── ProjectCaseStudy.tsx
    │   ├── SkillsSection.tsx
    │   ├── CertificationsSection.tsx
    │   ├── EducationTimeline.tsx
    │   ├── AchievementsSection.tsx
    │   ├── ContactSection.tsx
    │   ├── DeveloperAssistant.tsx
    │   ├── BackToTop.tsx
    │   ├── CustomCursor.tsx
    │   ├── MagneticWrapper.tsx
    │   └── Footer.tsx
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

## Customization Guide

All portfolio text, project links, certifications, and media paths are centralized in `src/data/portfolio.ts`:

1. **Insert Your Profile Photograph:**
   - Save your portrait photo as `public/images/profile-photo.webp` (or `.jpg` / `.png` and update `personal.profileImageUrl` in `src/data/portfolio.ts`).
   - Recommended size: `800×920` or square `800×800`, natural lighting, clean background.
2. **Add GitHub & LinkedIn URLs:**
   - Update `links.githubUrl` and `links.linkedinUrl` in `src/data/portfolio.ts`.
   - Optionally add `repoUrl` to either project in `projects` to automatically display repository buttons.
3. **Update Your Resume PDF:**
   - Replace `public/Syed-Munwar-Ali-Resume.pdf` with your personal PDF resume, or update `personal.resumeUrl` in `src/data/portfolio.ts`.
4. **Optional Contact Form Backend:**
   - To submit the contact form directly via an external endpoint (such as Formspree or Web3Forms), paste your endpoint URL into `contact.formEndpoint` in `src/data/portfolio.ts`.
   - When empty, the form validates inputs and opens a pre-filled `mailto:` draft or lets visitors copy the formatted message.

## Setup Instructions

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run ESLint check
npm run lint

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

## Deployment Instructions

1. Run `npm run build` to generate the optimized static bundle inside `dist/`.
2. Deploy the `dist/` directory to any static hosting provider:
   - **Vercel / Netlify / Cloudflare Pages:** Connect the repository with build command `npm run build` and output directory `dist`.
   - **Hostinger / Shared Hosting:** Upload the contents of `dist/` directly into `public_html/`.
3. Update the canonical domain inside `public/sitemap.xml` once your live domain is connected.
