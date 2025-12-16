import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is not set" },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const { prompt, size, count, stylePreset, referenceUrl } = body ?? {};

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    const images = await client.images.generate({
      model: "gpt-image-1",
      prompt,
      size: size ?? "1024x1024",
      n: Math.min(Math.max(count ?? 1, 1), 4),
      style: stylePreset,
      ...(referenceUrl
        ? {
            image: referenceUrl,
          }
        : {}),
    });

    return NextResponse.json({
      data: images.data.map((entry) => ({
        url: entry.url,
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

