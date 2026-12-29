# JoRoy-CS — Cyber Security & Banking Keynote

A responsive, PowerPoint-inspired 15-slide keynote web app for the IIM Lucknow session **“Cyber Security and challenges and its relevance in the context of Banking sector.”** Includes a separate audience Q&A screen with current web research.

## Included
- 15 content slides with a clickable left index and keyboard navigation (← / →).
- Separate Audience Q&A page (press `Q` or use the left navigation).
- Persistent `ai.josephroy` watermark.
- 16:9-inspired dark navy, teal and amber presentation design.
- Fullscreen mode, mobile layout, slide progress and source notes.
- Research-backed Q&A via OpenAI Responses API `web_search` tool.
- Optional Supabase persistence so audience questions can be shared across devices.
- Security/regulatory editorial corrections to avoid presenting unsupported figures or invented rules as fact.

## Local setup
1. Install Node.js 20.9+.
2. Extract this ZIP and open the folder in a terminal.
3. Run:
   ```bash
   npm install
   cp .env.example .env.local
   npm run dev
   ```
4. Open http://localhost:3000.
5. Add `OPENAI_API_KEY` to `.env.local` to enable live Q&A. `OPENAI_MODEL` can be changed to a model enabled for your OpenAI project.

## GitHub upload
1. Create a new GitHub repository named `JoRoy-CS`.
2. Extract the ZIP.
3. Upload the project files to the repository root, or run:
   ```bash
   git init
   git add .
   git commit -m "Initial JoRoy-CS keynote app"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/JoRoy-CS.git
   git push -u origin main
   ```

## Vercel deployment
1. Sign in to Vercel and choose **Add New → Project**.
2. Import the `JoRoy-CS` GitHub repository.
3. Framework preset: Next.js. Build command: `npm run build`; install command: `npm install`.
4. Add environment variables described below under Project Settings → Environment Variables.
5. Deploy. After changing environment variables, redeploy to apply them.

## Environment variables
| Variable | Required | Purpose |
|---|---:|---|
| `OPENAI_API_KEY` | For live Q&A | Secret server-side OpenAI API key. Never expose it with a `NEXT_PUBLIC_` prefix. |
| `OPENAI_MODEL` | Optional | Model available to your OpenAI project. Default in sample is `gpt-6.3-astra`; change if your account/project uses another supported model. |
| `NEXT_PUBLIC_SUPABASE_URL` | Optional | Supabase project URL for shared Q&A. |
| `SUPABASE_SERVICE_ROLE_KEY` | Optional | Server-only Supabase service-role key. Never expose to browser. |
| `NEXT_PUBLIC_EVENT_LABEL` | Optional | Reserved event label for future customisation. |

## Shared Q&A setup (optional)
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in Vercel.
4. Redeploy. The API route uses the service role only on the server. No public RLS policies are created.
5. If Supabase is not configured, Q&A still answers, but the recent-question wall is not shared or persisted between devices.

## Research and editorial notes
The source PDF's original structure is retained: business-model risk, India digital banking exposure, AI, attack surface, threat map, supplier scenario, RBI/regulatory context, global frameworks, organisational challenges, defence blueprint, emerging technology, 90-day agenda and takeaways.

The app deliberately does **not** repeat the PDF's unverified 2026 incident totals, bank-specific breach claims, or purported “RBI Cybersecurity Framework 2026 / DAKSH six-hour” rule as established facts. The six-hour reporting requirement shown here is attributed to the CERT-In Directions of 28 April 2022 and applies to specified cyber incidents. Regulatory applicability should be confirmed by the bank's compliance/legal team.

Primary reference links included in the presentation:
- RBI IT Governance, Risk, Controls and Assurance Practices Directions (2023): https://www.rbi.org.in/Scripts/BS_ViewMasterDirections.aspx?id=12562
- RBI Outsourcing of Information Technology Services Directions (2023): https://www.rbi.org.in/scripts/BS_ViewMasDirections.aspx?id=12486
- RBI Digital Payment Security Controls Directions (2021): https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12032
- CERT-In Directions (28 April 2022): https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf
- NIST Cybersecurity Framework 2.0: https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20

## Browser support
Current Chrome, Edge, Firefox and Safari. Fullscreen is subject to browser permission and device support. Keyboard navigation works when the page has focus.

## Troubleshooting
- **Q&A says API key is missing:** add `OPENAI_API_KEY` in Vercel Environment Variables and redeploy.
- **Model error:** set `OPENAI_MODEL` to a model enabled for your OpenAI project.
- **Q&A works but questions are not shared:** configure both Supabase variables and run `supabase/schema.sql`.
- **Build fails:** use Node.js 20.9+, run `npm install` and `npm run build` locally, and inspect Vercel build logs.
- **No live data on the slides:** the 15 keynote slides are curated presentation content, not a live banking-statistics dashboard. Audience Q&A is the web-research feature.

## Important
This project is a keynote presentation and research assistant, not a bank security product, legal opinion, incident-response platform or substitute for regulatory advice. Verify time-sensitive regulatory information before presenting.
