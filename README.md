# HiraethWeb Prototype

A bilingual English and Welsh website prototype for a small Welsh web design business. It is built with React and TypeScript, and styled with Tailwind CSS.

## Features

- **English and Welsh:** every piece of page content is stored in both languages, with a language toggle in the header.
- **Light and dark themes:** a theme toggle switches between two colour palettes.
- **Single-page layout:** hero, introduction, about, services, portfolio, blog and contact sections, with gentle scroll animations.
- **AI-assisted contact form:** when a visitor sends a message, the Google Gemini API suggests a category and sentiment for it. This is a demonstration of how an enquiry could be triaged automatically.
- **Welsh word of the day:** a small rotating feature that adds a bit of character.

All portfolio items and blog posts are sample content for the prototype.

## Project structure

```
App.tsx                 Page shell: header, main content and footer
index.tsx               React entry point
index.html              HTML shell, fonts, Tailwind CDN and import map
constants.tsx           Navigation links and all bilingual page content
types.ts                Shared TypeScript types
components/             Header, footer, sections, contact form, toggles and UI pieces
contexts/               Theme and language providers
hooks/                  Theme, language and scroll animation hooks
metadata.json           Original Google AI Studio app metadata
vite.config.ts          Vite config, passes GEMINI_API_KEY to the app
.env.example            Template for local environment variables
```

## Running locally

Requires Node.js 18 or newer.

```bash
npm install
cp .env.example .env.local
# edit .env.local and set GEMINI_API_KEY
npm run dev
```

Then open the local address Vite prints. The site loads without a key, but the AI contact form analysis needs one.

Other scripts: `npm run build` creates a production build in `dist/`, `npm run preview` serves it, and `npm run typecheck` runs the TypeScript checker.

## API keys and deployment

The Gemini API key is read from the `GEMINI_API_KEY` environment variable and is never hardcoded. Because this is a browser app, any key supplied at build time ends up in the JavaScript bundle. For a production deployment, API calls should be proxied through a server-side function so the key stays on the server.

## Notes

This started as a Google AI Studio prototype. A small Vite setup, `.gitignore` and `.env.example` were added so it can be installed and run locally.
