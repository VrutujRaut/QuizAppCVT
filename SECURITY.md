# Security baseline

## Current app and Supabase Auth

The quiz content remains a static JSON file. Optional Google and Microsoft sign-in use Supabase Auth over HTTPS through `auth.js`; this app does not collect or store passwords. The frontend contains only the public publishable/anon key. A service-role key must never be placed in this repository.

Social login uses Supabase's OAuth redirect flow. Configure provider client secrets only in Supabase; Google or Microsoft client secrets must never be copied into `auth.js` or `supabase-config.js`. The app removes returned OAuth tokens from the visible URL after restoring the session.

The deployment files `_headers` (Netlify) and `vercel.json` (Vercel) set a restrictive Content Security Policy and protective browser headers. Keep these files deployed with the site. The CSP deliberately allows only this app, its Google-hosted fonts, and inline SVG artwork already in the page.

## Important limitations

No browser app can be literally “hack-proof.” A student can modify JavaScript, network requests, or browser storage on their own device. Do not use client-calculated scores for grades, prizes, or an official leaderboard. If scores become official, calculate and validate them in a trusted Edge Function or server and store them behind RLS.

## Requirements before adding protected data or leaderboards

- Calculate, validate, and store scores on a trusted server; never accept a submitted total as proof.
- Require authenticated users and enforce authorization checks on every server request.
- Use parameterized queries or an ORM for all database access. Never construct SQL from input strings.
- Validate and limit every input on the server, including names, answers, IDs, and pagination values.
- Let Google/Microsoft and Supabase Auth handle identity verification; never create a password table in this app.
- Apply rate limits to sign-in, score-submission, and question-management endpoints.
- Use HTTPS, secure session cookies (`HttpOnly`, `Secure`, `SameSite`), and CSRF protection for cookie-based sessions.
- Keep service-role credentials server-side; the browser may contain only the public anon key.
- Log security-relevant events, keep dependencies updated, and review access rules before releasing.

## Teacher question management

Teacher tools should be separate from the public quiz. Restrict them to approved teacher accounts, record every edit, validate question data, and escape all stored text when displaying it.

Before adding teacher tables, enable Row Level Security and write policies based on `auth.uid()` and a server-controlled role. Never trust a role, score, user ID, or question answer supplied by the browser.
