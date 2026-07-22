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

## Edit quiz content

Questions live in `app.js` inside `quizBank`. Each level contains ten questions and can be edited without changing the app logic. The score-specific end messages live in `scoreResponses` in the same file.

## Sound and theme controls

The header includes a dark-mode switch and a sound switch. The sound effects are original Web Audio tones generated in the browser, so the app does not download or depend on audio files. Both preferences are remembered on the current browser.

## Image attribution

This build intentionally uses original CSS and SVG artwork instead of third-party school photographs, so it can be deployed without image-licensing or student-privacy concerns.

## Security

Read `SECURITY.md` before adding logins, leaderboards, a database, or teacher tools. A static browser quiz cannot prevent score tampering, so official scoring must be validated on a protected server.
