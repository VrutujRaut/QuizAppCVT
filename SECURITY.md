# Security baseline

## Current static app

The current quiz is client-only. It does not collect student data, accept text input, connect to a database, or execute server-side code. This removes SQL injection and most account-related attack paths from the current release.

The deployment files `_headers` (Netlify) and `vercel.json` (Vercel) set a restrictive Content Security Policy and protective browser headers. Keep these files deployed with the site. The CSP deliberately allows only this app, its Google-hosted fonts, and inline SVG artwork already in the page.

## Cheating limitation

Browser-side scores are not trustworthy. A student can modify JavaScript or browser storage on their own device. Do not use this version for grades, prizes, or an official leaderboard.

## Requirements before adding accounts or leaderboards

- Calculate, validate, and store scores on a trusted server; never accept a submitted total as proof.
- Require authenticated users and enforce authorization checks on every server request.
- Use parameterized queries or an ORM for all database access. Never construct SQL from input strings.
- Validate and limit every input on the server, including names, answers, IDs, and pagination values.
- Store passwords only with a modern password-hashing algorithm such as Argon2id or bcrypt; never store plain text passwords.
- Apply rate limits to sign-in, score-submission, and question-management endpoints.
- Use HTTPS, secure session cookies (`HttpOnly`, `Secure`, `SameSite`), and CSRF protection for cookie-based sessions.
- Keep database credentials and API keys in server-side environment variables, never in frontend files or Git.
- Log security-relevant events, keep dependencies updated, and review access rules before releasing.

## Teacher question management

Teacher tools should be separate from the public quiz. Restrict them to approved teacher accounts, record every edit, validate question data, and escape all stored text when displaying it.
