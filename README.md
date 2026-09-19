# CodeQuest — Chinmaya Vidyalaya Tarapur

A responsive, browser-based programming quiz built for Chinmaya Vidyalaya Tarapur. The interface is original and uses a warm saffron-and-indigo visual direction informed by the school's public-facing identity.

## Run locally

Open `index.html` in any modern browser. No package install or build step is required.

## Deploy

### Netlify

1. Sign in to Netlify and choose **Add new site** → **Deploy manually**.
2. Drag the project folder onto the deployment area.
3. Netlify publishes the site and gives you a shareable HTTPS link.

### Vercel

1. Push this folder to a GitHub repository.
2. Import that repository in Vercel.
3. Leave the framework preset as **Other** and deploy. Vercel serves `index.html` automatically.

Both deployment options include strict browser security headers in this project. Do not remove `_headers` for Netlify or `vercel.json` for Vercel.

## Install and browser saving

CodeQuest can be installed from supported browsers through the **Install** button in the header. Once installed, it opens in its own app-like window and retains the quiz shell for offline use.

The browser also saves theme and sound preferences, unlocked achievements, best score, completed levels, and an unfinished quiz. Saved data stays on the current device and browser; clearing site data removes it.

## Keyboard controls

Use `Tab` and `Shift + Tab` to move through controls, `Enter` or `Space` to activate a focused button, `1`–`4` to answer, `N` or `Right Arrow` for the next question, `R` to restart from results, `M` for sound, `D` for dark mode, and `H` to open the controller guide. `Esc` closes the guide.

## Edit the quiz database

Questions live in readable, non-SQL files with human documentation:

- **`quiz-database.json`**: Canonical database. Edit the question arrays under `foundation`, `explorer`, or `challenger`. JSON handles choices, notes, and optional code blocks without custom delimiters.
- **`quiz-database.csv`**: Portable fallback/export with `#` comments describing each column. Its `options` column uses pipe-separated values, and `answer` is a 0-based index (`0` = A through `3` = D).
- **`quiz-database.js`**: Embedded CSV copy used when the app is opened directly with a `file://` URL, where browsers may block local file requests.

The app tries JSON first, then CSV, then the embedded copy. This keeps the data easy to inspect and edit while preserving offline support.

## Legal and error pages

The first visit shows a terms acknowledgement popup. The full project-specific pages are [terms.html](terms.html) and [privacy.html](privacy.html); review them with the school or project administrator before production use. [404.html](404.html) provides the branded fallback for unknown routes on static hosts.

## Supabase social login

The app includes a dependency-free Supabase Auth adapter in `auth.js`. It supports Google and Microsoft sign-in only. To connect it:

1. Copy the Project URL and public anon key from Supabase **Project Settings → API** into `supabase-config.js`.
2. In Supabase **Authentication → Providers**, enable Google and/or Azure (Microsoft).
3. Add the deployed site URL under **Authentication → URL Configuration** and add local development URLs only while testing.
4. Configure Auth rate limits and attack protection in Supabase.

Only the public publishable/anon key belongs in `supabase-config.js`. Never put a service-role key, database password, or private API key in frontend code. The browser login is not a security boundary: Supabase Auth and Row Level Security must enforce access on the backend. See `SECURITY.md` for the threat model and deployment checklist.

### Enable Google or Microsoft sign-in

The login dialog includes both providers. In Supabase, open **Authentication → Providers**, enable **Google** or **Azure (Microsoft)**, and paste the provider client ID and secret there. In the provider's own developer console, add the callback URL shown by Supabase as an authorized redirect URI. Also add your local and production app URLs under **Authentication → URL Configuration**. Google requires a web OAuth client; Microsoft requires an Entra ID app registration.

## Sound and theme controls

The header includes a dark-mode switch and a sound switch. The sound effects are original Web Audio tones generated in the browser, so the app does not download or depend on audio files. Both preferences are remembered on the current browser.

## Image attribution

This build intentionally uses original CSS and SVG artwork instead of third-party school photographs, so it can be deployed without image-licensing or student-privacy concerns.

## Security

Read `SECURITY.md` before adding logins, leaderboards, a database, or teacher tools. A static browser quiz cannot prevent score tampering, so official scoring must be validated on a protected server.
