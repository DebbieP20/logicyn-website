# LOGICYN Digital Solutions: technical plan

The website for LOGICYN Digital Solutions, a web development service for small and
medium businesses. It presents the services, shows the work, and turns visitors into
project inquiries.

Based on the design document "LOGICYN Digital Solutions, Software Design Document v1.0"
(December 2, 2026). That document is a starting point, not a contract: where this plan
differs, the reason is in **section 2**.

## 1. Goals

- A professional online presence that builds trust with small and local businesses.
- Clear services, each with its own page.
- Real work to show, honestly labeled.
- An inquiry form that reaches the business inbox, every time.
- Fast, accessible (WCAG 2.2 AA), findable on search engines, and easy to keep up to date.

**Not in the first release:** client logins, payments, a CRM, a CMS, a price calculator.
They are future ideas (section 7).

## 2. Decisions

| # | Decision | Why |
|---|---|---|
| 1 | **Next.js 16 + TypeScript + Tailwind CSS 4**, icons from Lucide, Zod for form checks. | As in the design document: current, well-supported tools that host easily on Vercel. |
| 2 | **No database at first.** Services, projects and company details live in code (`src/content/`). Inquiries are emailed, not stored. | Nothing to host or back up. A database can be added later if inquiries need tracking (the model is in section 5). |
| 3 | **Each service has its own page** (`/services/website-redesign`, …), plus an overview at `/services`. | *Changed from the document* (one services page). Separate pages rank better in search and can be linked from emails to specific businesses. |
| 4 | **The inquiry form posts to a server action**, not to `/api/contact`. | *Changed from the document.* Same checks on the server, less code, and the form still works before the page's JavaScript has loaded. |
| 5 | **Font: Manrope** for everything (bold for headings). | One of the two fonts in the document; its rounded, geometric letters sit closer to the logo than Inter. |
| 6 | **Analytics: Vercel Web Analytics.** Turn it on once in Vercel → project → Analytics. Each sent inquiry is counted as the event "Inquiry sent" (custom events need a paid Vercel plan; page visits are counted on the free one). | No cookies and no personal data, so no cookie banner is needed. Counts visitors, pages, sources and devices. |
| 7 | **Spam protection: a hidden "honeypot" field, a minimum time to fill the form, and a limit per visitor.** | Invisible to real people. A visible challenge (Cloudflare Turnstile) can be added if spam gets through. |
| 8 | **Honest content only.** Testimonials appear only once real ones exist. Concept projects are labeled "Concept" and never shown as client work. No claims about rankings, years of experience or results. | From the document, and it protects the business. |
| 9 | **Email:** a Gmail account with an app password at first, Resend from the business domain at launch. | Free to start; the switch is one setting. |
| 10 | **English and Spanish.** English at the usual addresses (`/services`), Spanish under `/es` with Spanish words (`/es/servicios/rediseno-web`). An **EN \| ES** switch keeps the visitor on the same page. No automatic switching by browser language. Each page links to its other-language version for search engines (`hreflang`). Spanish uses "tú". | The owner serves English- and Spanish-speaking businesses. Visitors choose; automatic switching often guesses wrong and confuses search engines. |

## 3. Pages

| Page | Address | Contents |
|---|---|---|
| Home | `/` | Hero ("A Smarter Way to Grow Your Business."), services, featured work, why work with us, four simple steps, final call to action. Kept short (about 190 words). |
| Services | `/services` | All six services as cards. |
| One service | `/services/[slug]` | Description, benefits, typical uses, related work, call to action. |
| Our work | `/our-work` | Projects with category, challenge, solution, technologies, screenshots, live link. |
| One project | `/our-work/[slug]` | The full story of one project. |
| About | `/about` | Who we are, mission, approach, values. |
| Contact | `/contact` | The project inquiry form, email, service area. |
| Privacy | `/privacy` | Privacy policy. |
| Terms | `/terms` | Website terms. |

Navigation: Home, Services, Our Work, About, Contact, and a **Start a Project** button
(goes to `/contact`).

**Starting services:** Custom Website Development, Website Redesign, E-commerce Development,
Custom Web Applications, Business Automation and Integrations, Website Maintenance and Support.

**Portfolio:** the owner's own product TeamVory appears **only on the Our Work page**, labeled
**Independent project** (never as client work), and nowhere else on the site. Concept sites
can be added next to it, labeled **Concept**: the first is **Café Nogal** (cafe-nogal.vercel.app,
its own repo `DebbieP20/cafe-nogal`), a bilingual café site, and **Lirio Hair Studio**
(lirio-hair-studio.vercel.app, repo `DebbieP20/lirio-hair-studio`), a salon site with a demo
booking form. The home page's "Featured work" stays hidden.

**Languages (decision 10):** all text lives in `src/i18n/dictionaries/en.ts` and `es.ts`
(same keys, checked by a test); services and projects carry both languages in
`src/content/`. Pages are in `src/app/[lang]/`; `src/proxy.ts` maps the visitor's address
to them (`src/i18n/routes.ts` holds the Spanish words) and sends unknown addresses to a
prebuilt not-found page, so they get a real 404.

**Search engines:** `src/app/sitemap.ts` lists every page with its Spanish version,
`src/app/robots.ts` and a `noindex` tag keep the site **out of search results until launch**:
set `SITE_LAUNCHED=true` in Vercel's Production settings, then redeploy. Every page shares
`public/og/logicyn.png` (made by `scripts/make-og-image.mjs`) when posted on social media,
and the layout describes the business for Google (schema.org `ProfessionalService`).

**Legal:** Privacy Policy and Terms live in `src/content/legal.ts` (both languages) and
describe what the site really does. Review before launch (section 8).

## 4. Brand

| Color | Hex | Use |
|---|---|---|
| Deep Forest Green | `#173F35` | Buttons, links, highlights |
| Charcoal | `#252B29` | Headings, navigation, strong text |
| Sage Green | `#527A61` | Icons and small accents, used sparingly |
| Warm Ivory | `#F5F3EC` | Alternate section backgrounds |
| White | `#FFFFFF` | Main background |

Tagline: *Digital Solutions. Moving Business Forward.* Logo files: `brand/` (original) and
`public/brand/` (transparent, for the site). Calm, spacious design; no heavy animation.

## 5. Inquiry form

Required: full name, email, service of interest, project description.
Optional: business name, current website, budget range, timeline.

The server checks every field again (Zod), rejects spam (decision 7), limits how often one
visitor can send, then emails the inquiry to the business inbox with **Reply** going to the
visitor. The visitor sees a clear success or error message; the button can't be pressed twice.
Private details (keys, error internals) never reach the browser.

**Emails** (`src/lib/email-templates.ts`, designed: the logo in its own colors on white with a forest-green line, white card, system
fonts, plain-text version included):
- **To the business:** every answer in a clear table, the project in a box, and a **Reply** button.
- **To the visitor:** "We received your message", in their language, with the next steps.
  It repeats only their first name and the service, never their message, so the form
  can't be used to send a stranger's text to someone else's inbox. Reply goes to the business.

**Settings** (Vercel → Environment Variables, Production only; see `.env.example`):
`GMAIL_USER` and `GMAIL_APP_PASSWORD` (the LOGICYN Gmail account and its app password),
`INQUIRY_INBOX` (optional, defaults to `GMAIL_USER`), `IP_HASH_SALT` (any random text),
`NEXT_PUBLIC_SITE_URL`. Previews have no email settings: inquiries there only go to the log.
On the live site with no email settings, the form says it failed rather than pretending.

If inquiries are ever stored, the model is: id, fullName, email, businessName, service,
websiteUrl, projectDescription, budget, timeline, status (New, Contacted, In discussion,
Proposal sent, Won, Closed), createdAt.

## 6. Quality

- **Responsive:** phones from 360 px up to large screens, no sideways scrolling.
- **Accessible:** semantic HTML, keyboard use, visible focus, labels, contrast AA, one `h1` per page.
- **Fast:** static pages, optimized images (`next/image`), no unnecessary scripts.
  Targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
- **Search:** unique titles and descriptions, sitemap, robots.txt, Open Graph images,
  Organization structured data.
- **Security:** HTTPS, security headers on every page, server-side checks, secrets only in
  environment variables, weekly dependency updates (Dependabot), `npm audit` in CI.
- **Tests:** unit tests (Vitest) and browser tests on desktop and phone (Playwright), run by
  GitHub Actions on every pull request.

## 7. Milestones

Each milestone is one branch and one pull request.

| # | Milestone | Contents |
|---|---|---|
| M0 | Setup | Project, brand colors and font, logo files, tests, CI, Dependabot, security headers, this plan. |
| M1 | Layout | Header with mobile menu, footer, page header and section components, 404 page. |
| M2 | Home page | All home sections (decision 8 for testimonials). |
| M3 | Services | Overview and six service pages, content in `src/content/services.ts`. Unknown addresses get a real 404 (`src/proxy.ts`). |
| M3.5 | Languages | English and Spanish for every page so far (decision 10). |
| M4 | Our work | Portfolio list and project pages in both languages, TeamVory as an Independent project with screenshots. |
| M5 | About, contact and inquiry form | Form in both languages, email to the business with Reply to the visitor, spam protection (hidden field, minimum time, limit per visitor), success and error states. |
| M6 | Legal, SEO and analytics | Privacy and Terms (both languages), sitemap, robots, sharing picture, business details for Google, Vercel Analytics, hidden from search until launch. |
| M7 | Review and launch | Whole-site audit kept as a test (`e2e/audit.spec.ts`: accessibility, titles, links, phone widths), speed checked, `docs/launch-checklist.md`. |

**Future ideas** (from the design document): client portal, project tracking, document
sharing, online payments and deposits, proposals, CRM, appointment booking, client
dashboards, maintenance subscriptions.

## 8. Open decisions

| Item | Status |
|---|---|
| Business email address | Needed for M5 (a new Gmail account works to start). |
| Domain (e.g. `logicyn.com`) | Can wait; the site works on a free Vercel address first. |
| Hosting plan at launch | Vercel's free plan is for non-commercial use. A business site needs Vercel Pro (about $20 a month) or another host with a free commercial plan (for example Netlify). Decide before launch. |
| Final service descriptions | Drafted in M3 for you to edit. |
| Portfolio projects | Café Nogal and Lirio Hair Studio (Concepts), TeamVory (Independent project). Next concept: a home-services contractor. |
| Spanish text | Drafted with "tú"; to be reviewed by the owner. |
| Contact details shown: phone, social links, service area | Send them when ready. |
| Legal name for Privacy and Terms | No registered business yet; add it before launch, and have Privacy and Terms reviewed by someone who knows the rules where the business operates. |
| Listing in search engines | Off until launch: set `SITE_LAUNCHED=true` (Production) and redeploy. Then add the site to Google Search Console and submit `/sitemap.xml`. |
