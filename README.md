# OneShift Agency

Marketing website for **OneShift Agency** — a business solutions agency helping businesses find the problem and build the solution.

**Tagline:** Find the problem. Build the solution.

**Supporting line:** Make the shift. Move forward.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 foundation with the custom design system in `app/globals.css`
- Lucide icons
- No database or CMS
- Optional Resend email integration for the enquiry form

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Scripts:

```bash
npm run dev        # development server
npm run build      # production build
npm run start      # production server
npm run lint       # ESLint
npm run typecheck  # TypeScript check
```

## Project structure

- `app/page.tsx` — home page composition (server components)
- `app/projects/page.tsx` — projects portfolio listing
- `app/projects/[slug]/page.tsx` — individual case-study pages (static params from project data)
- `app/projects/[slug]/opengraph-image.tsx` — per-project generated Open Graph image
- `app/privacy/page.tsx` — privacy policy
- `app/api/enquiry/route.ts` — enquiry form endpoint (validation, rate limit, optional Resend delivery)
- `app/layout.tsx` — metadata, viewport and root layout
- `app/opengraph-image.tsx`, `app/twitter-image.tsx` — generated social preview images
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts` — SEO and web manifest routes
- `components/` — section components and small client islands
  - Server sections: header, hero, problem, solutions, connected, industries, concepts, approach, about, shift band, FAQ, contact, footer
  - Client islands: mobile menu, solutions tabs, connected workflow, enquiry form
- `components/concept-mockup.tsx` — CSS/HTML concept demonstrations (illustrative only)
- `components/project-card.tsx`, `projects-explorer.tsx`, `project-visual.tsx`, `project-gallery.tsx`, `project-timeline.tsx`, `project-cta.tsx` — reusable project UI
- `components/concept-diagram.tsx`, `not-found-content.tsx` — shared illustrative/404 components
- `lib/site.ts` — centralised brand, contact, navigation, services and content data
- `lib/projects.ts` — central project and case-study data (listings, case studies, sitemap and OG images)
- `lib/use-tabs.ts` — shared accessible tab keyboard logic
- `public/assets/oneshift/` — optimised WebP imagery

## Projects and case studies

Project content lives in `lib/projects.ts`, separate from presentation components.

- Supported statuses: `completed`, `ongoing` and `concept`.
- The listing page (`/projects`), individual routes (`/projects/[slug]`), related projects, sitemap entries and per-project Open Graph images are all generated from `lib/projects.ts`.
- Only projects with `published: true` appear on the site.
- Current entries are clearly labelled **concept demonstrations**. They contain no fictional clients, dates, timelines, technologies, testimonials or metrics.
- Optional fields (`client`, `duration`, `completion`, `year`, `technologies`, `metrics`) can be omitted safely; the case-study template renders honest fallback values or hides the relevant block.
- Real project timelines are supported through the `timeline` array (`period`, `title`, `description`). Concept projects use an empty `timeline` and show an explanatory notice instead.
- Galleries accept multiple items of type `image`, `mockup` or `diagram`. Add real screenshots only when disclosure is authorised and the evidence is genuine.
- Set `export const dynamicParams` behaviour is intentionally disabled for unknown slugs so missing project URLs return a real `404`.

### Adding a real project

1. Add a new object to `projects` in `lib/projects.ts`.
2. Use a unique `slug`, set `status` to `completed` or `ongoing`, and set `published: true` only when approved for publication.
3. Add only verified fields: client (if disclosure is authorised), industry, duration, completion date/year, services, technologies, challenge, objectives, approach stages that actually occurred, solution features, actual timeline entries, verified results/metrics and gallery images in `public/assets/`.
4. Relate it to other projects through `relatedSlugs`.
5. Run `npm run lint`, `npm run typecheck` and `npm run build`. The project route, sitemap and Open Graph image are generated automatically.

## Content rules

- Do not add invented clients, logos, testimonials, statistics, project timelines, completion dates, technologies or results.
- “What we can build” cards and project entries marked **Concept** are illustrative concepts, not completed client projects.
- Publish real projects only when details are verified and client disclosure is authorised.
- The sectors in “Who we help” are target industries, not claims of existing clients in every sector.
- Update copy, services, FAQs, industries, contact details and navigation in `lib/site.ts`.
- The only verified direct contact detail currently is the WhatsApp number in `lib/site.ts`.
- Business email and social links are intentionally omitted until verified. Set `NEXT_PUBLIC_CONTACT_EMAIL` to display a verified email; add verified links to `socialLinks` in `lib/site.ts`.

## Enquiry form configuration

The form posts to `/api/enquiry`.

- If `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` and `ENQUIRY_FROM_EMAIL` are configured, enquiries are sent by email through Resend.
- If they are missing, the API returns `503 not_configured` and the form shows a clear fallback: the visitor’s details are preserved and offered as a pre-filled WhatsApp message (and email if `NEXT_PUBLIC_CONTACT_EMAIL` is set). It never fakes a successful submission.
- The API validates inputs, uses a hidden honeypot field and applies a best-effort in-memory rate limit.

Copy `.env.example` to `.env.local` and set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
NEXT_PUBLIC_CONTACT_EMAIL=
RESEND_API_KEY=
ENQUIRY_TO_EMAIL=
ENQUIRY_FROM_EMAIL=
```

Resend notes:

- Verify the sending domain in Resend.
- `ENQUIRY_FROM_EMAIL` must be an address on a verified domain, for example `OneShift Agency <enquiries@your-domain.example>`.
- `ENQUIRY_TO_EMAIL` accepts one address or a comma-separated list.
- Secrets are read server-side only and must not be prefixed with `NEXT_PUBLIC_`.

## Deployment

No deployment has been performed. To deploy on Vercel or any Node host:

1. Push the repository to your Git provider.
2. Import the project into the host and use `npm run build` as the build command and `npm run start` as the start command.
3. Add the environment variables above in the host’s project settings.
4. Point the production domain at the deployment and set `NEXT_PUBLIC_SITE_URL` to the final URL (https, no trailing slash). This drives canonical URLs, Open Graph URLs, sitemap and robots.
5. Configure Resend and send a test enquiry through the form.
6. Verify the social preview using the Open Graph image endpoint and submit `/sitemap.xml` in Google Search Console.
7. Test on a real mobile device on a typical mobile connection.

## Pre-launch checklist

- Confirm domain ownership and HTTPS.
- Confirm a verified business email and social profiles, then add them to configuration.
- Configure Resend (or another email provider) and test the enquiry form end-to-end.
- Check the contact form fallback with provider credentials absent.
- Confirm no placeholder or invented details were introduced.
- Run `npm run lint`, `npm run typecheck` and `npm run build`.
