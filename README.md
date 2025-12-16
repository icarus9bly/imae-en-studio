# Image Generation Studio (Next.js)

Starter React/Next.js app for designers to generate images with OpenAI Images API, with an optional local Stable Diffusion fallback (no cloud key needed if you run a local server).

## Features
- Prompt + size + count + optional style preset and reference image URL.
- Provider switch: OpenAI (`gpt-image-1`) or local Stable Diffusion (txt2img API).
- Gallery with selectable images, copy URL, download helper.
- Simple glass UI, dark theme; no external UI deps.

## Getting started
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Config
- `IMAGE_PROVIDER`: `openai` (default) or `local-sd`.
- If `openai`: set `OPENAI_API_KEY` in `.env.local`.
- If `local-sd`: set `LOCAL_SD_URL` to your server (e.g. `http://127.0.0.1:7860` for AUTOMATIC1111).
- Edit `app/api/generate/route.ts` to tweak model/size/steps.

## Notes
- API clamps images per request to 4 for quick responses.
- History stores up to 24 recent images in-memory (client side).

