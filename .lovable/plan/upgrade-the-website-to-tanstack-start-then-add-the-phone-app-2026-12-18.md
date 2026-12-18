## Upgrade the website to TanStack Start, then add the phone app

### Goal
Move this project onto TanStack Start so the HomeBase phone app can be added to it, keeping the website looking and working exactly as it does today. The phone app rebuild starts on your next message once the upgrade is finished.

### Part 1: Upgrade the website (this plan)

1. Confirm the site builds cleanly as it is today. If it does not, stop and report the errors before changing anything.
2. Swap the project's foundation to TanStack Start (React 19, Tailwind 4).
3. Carry over the look: the black and green colour theme, the Inter font and the rounded corners, then check the pages for any spacing, border or shadow that shifted with the new Tailwind version.
4. Recreate all 23 pages at the same addresses, plus the "not found" page:
   `/`, `/marketplace`, `/marketplace/:id`, `/providers/:id`, `/book`, `/book/:slug` (still redirects to the provider page), `/book/appointment/:providerId`, `/booking-confirmed`, `/booking-success`, `/payment-success`, `/payment-cancelled`, `/privacy`, `/terms`, `/faq`, `/ai-booking`, `/signup`, `/signup/homeowner`, `/signup/provider`, `/login`, `/open-app`, `/blog`, `/blog/:slug`, `/rate`.
5. Keep everything search engines and link previews rely on: page titles and descriptions, the share image, the logo icon, the company and FAQ details, `sitemap.xml`, `robots.txt` and `llms.txt`.
6. Keep sign-up, sign-in, the review form and booking pointed at the same database. No tables or data are changed.
7. Review the three backend functions (`ai-intake`, `og-meta`, `process-booking-request`). Any that an outside service calls stay exactly where they are; ones only the website uses may move into the website itself. The live copies stay running either way, as a safety net.
8. Check the result: full build, type check, every page loads from the server, and no errors appear in the browser.
9. Switch publishing to the new setup. The published site only changes when you publish again.

If anything looks wrong afterwards, the whole upgrade can be undone by reverting that message in the chat history.

### Part 2: The phone app (next message, own plan)

What I found in your current app's code, which will shape that plan:

- It is an Expo app with separate areas for homeowners (30 screens), providers (38 screens), crew (4 screens), plus sign-in and onboarding.
- Its colours, spacing and type are defined in one theme file (brand green `#38AE5F`, light and dark modes, Nunito font), which makes matching the design straightforward.
- The app does not read the database directly. It talks to a separate server (the one behind `api.homebaseproapp.com`) with about 300 actions for sign-in, bookings, invoices, Stripe payouts, subscriptions, emails and notifications. That server uses the same database this website uses.

That last point is the main decision for Part 2: keep the rebuilt app talking to your existing server, or move that server's work into this project over time. I will ask you about it before planning the app.

### Technical details

- Upgrade follows the built-in Classic to TanStack Start migration: scaffold swap, `package.json` merge, file-based routes under `src/routes/`, `__root.tsx` with `QueryClientProvider` and `TooltipProvider`, head tags moved from `index.html` into `head()`.
- `react-router-dom` imports go through a compatibility layer, so `Link`, `useNavigate`, `useParams` and the 7 pages using `useSearchParams` keep working unchanged.
- `react-helmet-async` (`Seo` component, `HelmetProvider` in `main.tsx`) is ported so per-page titles, canonicals and JSON-LD still render.
- Supabase client is made safe for server rendering (`localStorage` guard); `supabase/migrations` untouched.
- TypeScript moves to strict mode; resulting type errors are fixed, not silenced.
- The upgrade's own approval card appears when work starts.

### Out of scope
- Any redesign or content change on the website.
- Database changes.
- Building the phone app itself (Part 2).
