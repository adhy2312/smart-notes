# Smart Notes Pro

A small, local-first React notes app with pinning, search & highlight, mock AI meta (summary, tags, mood), sorting and light/dark theme. Everything is stored in localStorage — no backend required.

## Features ✅

- Add / Edit / Delete notes
- Case-insensitive search with highlighted matches
- Pin notes (pinned notes appear first)
- Sort by newest / oldest
- Auto-generated suggestions (summary, tags, mood) — can be toggled on/off in the header
- Light / Dark theme (saved to localStorage)
- All data persisted in localStorage

## Quick start

1. Install deps

```bash
cd smart-notes-pro
npm install
```

2. Run dev server

```bash
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173)

## Deploy

Deploy to Vercel or Netlify by connecting your GitHub repo and building with `npm run build`.

## Next steps / suggestions

- Markdown support
- Export/Download notes
- Replace mock AI with OpenAI API
- Add tests

## Medium post checklist
- Show key prompts used in the AI mock
- Explain which features were manually implemented (search, highlight, pin/sort, UI)
- Add screenshots and live demo link

Happy hacking! ✨
