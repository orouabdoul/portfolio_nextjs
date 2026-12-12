# Developer portfolio — Next.js · React · TypeScript

Source code of my bilingual portfolio, live at **[amadouissiaka.vercel.app](https://amadouissiaka.vercel.app)**.

<p align="center">
  <a href="https://amadouissiaka.vercel.app"><img src="https://amadouissiaka.vercel.app/opengraph-image.png" width="720" alt="Portfolio preview" /></a>
</p>

## Features

- **Bilingual, French and English**, switchable on every page without reloading
- **Dark and light themes**
- **Case-study pages** for each project (`/realisations/[slug]`): problem, solution, role, architecture and screens, generated from one typed data file
- **Client testimonials** submitted through a form and published immediately in Firebase Firestore. Security rules check every field (length, consent) and block any edit or deletion from the site; Firebase App Check (reCAPTCHA v3) protects the form from bots
- **SEO and sharing**: Open Graph and Twitter images, per-page metadata
- **Contact brief** delivered server-side to the portfolio email via Gmail SMTP. Configure `GMAIL_SMTP_USER` and `GMAIL_SMTP_APP_PASSWORD` in `.env.local` and the hosting environment; use a Google app password, not your account password
- Services, method, tech stack, FAQ and contact sections, with Framer Motion animations
- Vercel Analytics

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js (App Router) · React · TypeScript |
| Styling | Tailwind CSS · Framer Motion |
| Data | Firebase Firestore (testimonials) · App Check |
| Hosting | Vercel |

## Project structure

```
src/
  app/                    pages, layout, Open Graph images
  app/realisations/[slug] project case-study pages
  components/             page sections (Hero, Projects, Testimonials, Contact…)
  data/projects.ts        all projects, in French and English
  data/testimonials.ts    testimonials shown on the site
  lib/firebase.ts         Firebase setup
firestore.rules           validation rules for submitted testimonials
```

## Run it locally

```bash
npm install
cp .env.example .env.local   # add your own Firebase keys
npm run dev
```

Then open http://localhost:3000.

## About me

Mobile & backend developer based in Cotonou, Benin: Flutter, React Native, Laravel. [LinkedIn](https://www.linkedin.com/in/amadou-fullstack-mobile) · [Portfolio](https://amadouissiaka.vercel.app)
