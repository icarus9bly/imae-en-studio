# Image Generation Studio (Next.js)

Starter React/Next.js app for designers to generate images with the OpenAI Images API.

## Features
- Prompt + size + count + optional style preset and reference image URL.
- Server route `/api/generate` calls OpenAI `gpt-image-1`.
- Gallery with selectable images, copy URL, download helper.
- Simple glass UI, dark theme; no external UI deps.

## Getting started
```bash
cd image-studio
npm install
cp .env.example .env.local   # then add OPENAI_API_KEY
npm run dev
```

Open `http://localhost:3000` and start generating.

## Config
- `OPENAI_API_KEY` must be set in `.env.local`.
- Edit `app/api/generate/route.ts` to change model, size constraints, etc.

## Notes
- API route clamps images per request to 4 for quick responses.
- History stores up to 24 recent images in-memory (client side).

