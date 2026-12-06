# LOGICYN website: launch checklist

What's done, and what's left before the site is promoted to businesses.
Technical background is in [`technical-plan.md`](technical-plan.md).

## Done (December 2026)

- [x] Live at **https://logicyn-website.vercel.app**, in English and Spanish (`/es`).
- [x] Home, Services (overview and six pages), Our Work (TeamVory, Independent project), About, Contact, Privacy, Terms.
- [x] Inquiry form sends real emails to **logicyndigital@gmail.com** (Gmail app password in Vercel, Production only). Tested on the live site.
- [x] Spam protection: hidden field, minimum fill time, five messages per visitor an hour.
- [x] Final review (M7):
  - Every page in both languages passes the automated accessibility checks (WCAG 2.2 AA, axe).
  - Every page has one main heading, its own title, no browser errors and working links.
  - Nothing is wider than a 360 px phone.
  - On a slowed-down phone, the main content shows in under 1 second and nothing jumps around (targets: 2.5 s and 0.1).
- [x] Hidden from search engines until launch (see step 7).

## Before going public (you)

1. [ ] **Visit statistics:** in Vercel open **logicyn-website → Analytics → Enable**. It's free for page visits and uses no cookies.
2. [ ] **Read the text** in both languages, especially the Spanish ("tú") and anything that's a promise (for example "Free consultation").
3. [ ] **Legal:** once the business is registered, send the legal business name and it'll be added to Privacy and Terms. Have both read by someone who knows the rules where you operate.
4. [ ] **Domain** (optional but recommended): buy one, for example `logicyn.com` (about $10–15 a year at Cloudflare, Namecheap or Porkbun). Then:
   - In Vercel: **logicyn-website → Settings → Domains → Add**, and create the DNS records it shows at the registrar.
   - Add `NEXT_PUBLIC_SITE_URL=https://logicyn.com` (Production) and redeploy.
5. [ ] **Hosting plan:** Vercel's free plan is for non-commercial use. Before promoting the business, upgrade to **Vercel Pro** (about $20 a month) or move to a host whose free plan allows commercial sites.
6. [ ] **Contact details** to show in the footer and Contact page: business email (for example `hello@logicyn.com` once there's a domain), phone, social links, service area. Send them and they'll go in `src/lib/site.ts`.
7. [ ] **Launch switch:** in Vercel add `SITE_LAUNCHED=true` (Production) and **redeploy**. Then:
   - Add the site to **Google Search Console** and submit `/sitemap.xml`.
   - Check the site with **PageSpeed Insights** (pagespeed.web.dev).
8. [ ] **Final test:** send yourself an inquiry from your phone, in both languages. If it lands in Spam, mark it "Not spam".

## Optional, later

- [ ] **Email from your domain:** with a domain, set up **Resend** (free up to 3,000 emails a month): verify the domain, then add `RESEND_API_KEY` and `EMAIL_FROM=LOGICYN Website <website@logicyn.com>` in Vercel. Emails then come from your domain, which helps them avoid spam folders. The Gmail settings can then be removed.
- [x] **Concept project** Café Nogal on Our Work, labeled "Concept".
- [x] **Concept project** Lirio Hair Studio (salon, demo booking).
- [ ] One more concept: a home-services contractor (quote request form).
- [ ] **Testimonials:** add real ones, with permission, to `src/content/testimonials.ts`. The home page shows them automatically.

## Keeping it healthy

- **Dependabot** opens update pull requests every week. When their checks pass, merge them.
- **Check the inquiry inbox** (and Spam) regularly.
- If the Gmail password changes or the app password is deleted, the form stops sending. Create a new app password and replace `GMAIL_APP_PASSWORD` in Vercel.
