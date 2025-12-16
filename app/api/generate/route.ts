import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
const localSdUrl = process.env.LOCAL_SD_URL;

const sizeToDims: Record<string, { width: number; height: number }> = {
  "1024x1024": { width: 1024, height: 1024 },
  "1792x1024": { width: 1792, height: 1024 },
  "1024x1792": { width: 1024, height: 1792 },
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt, size, count, stylePreset, referenceUrl, provider: providerRaw } =
      body ?? {};

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const provider = (providerRaw ?? process.env.IMAGE_PROVIDER ?? "openai")
      .toString()
      .toLowerCase();

    const safeSize = size && sizeToDims[size] ? size : "1024x1024";
    const n = Math.min(Math.max(count ?? 1, 1), 4);

    if (provider === "local-sd") {
      if (!localSdUrl) {
        return NextResponse.json(
          { error: "LOCAL_SD_URL is not set" },
          { status: 500 }
        );
      }

      const dims = sizeToDims[safeSize];
      const resp = await fetch(`${localSdUrl}/sdapi/v1/txt2img`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          batch_size: n,
          width: dims.width,
          height: dims.height,
          sampler_name: "DPM++ 2M Karras",
          steps: 28,
          cfg_scale: 7,
        }),
      });

      if (!resp.ok) {
        const text = await resp.text();
        return NextResponse.json(
          { error: `Local SD error: ${resp.status} ${text}` },
          { status: 500 }
        );
      }

      const json = await resp.json();
      const images: string[] = json.images ?? [];

      return NextResponse.json({
        data: images.map((b64: string, idx: number) => ({
          url: `data:image/png;base64,${b64}`,
          id: `local-${Date.now()}-${idx}`,
        })),
      });
    }

    const headerKey = req.headers.get("x-openai-key") ?? undefined;
    const apiKey = headerKey || process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "OPENAI_API_KEY is not set" },
        { status: 500 }
      );
    }

    const client = new OpenAI({
      apiKey,
    });

    const images = await client.images.generate({
      model: "gpt-image-1",
      prompt,
      size: safeSize,
      n,
      style: stylePreset,
      ...(referenceUrl
        ? {
            image: referenceUrl,
          }
        : {}),
    });

    return NextResponse.json({
      data: images.data.map((entry, idx) => ({
        url: entry.url,
        id: entry.b64_json ? `openai-${Date.now()}-${idx}` : `openai-${idx}`,
      })),
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to generate image";
    const status =
      typeof (err as any)?.status === "number"
        ? (err as any).status
        : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

