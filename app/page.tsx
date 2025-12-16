"use client";

import { useState } from "react";
import { ImageGrid } from "../components/ImageGrid";
import { PromptForm } from "../components/PromptForm";

type GeneratedImage = {
  id: string;
  url: string;
  prompt: string;
};

export default function Page() {
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (payload: {
    prompt: string;
    size: string;
    count: number;
    stylePreset?: string;
    referenceUrl?: string;
    provider: "openai" | "local-sd";
    openaiKey?: string;
  }) => {
    setLoading(true);
    setError(null);
    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (payload.provider === "openai" && payload.openaiKey) {
        headers["x-openai-key"] = payload.openaiKey;
      }

      const res = await fetch("/api/generate", {
        method: "POST",
        headers,
        body: JSON.stringify({
          prompt: payload.prompt,
          size: payload.size,
          count: payload.count,
          stylePreset: payload.stylePreset,
          referenceUrl: payload.referenceUrl,
          provider: payload.provider,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json?.error ?? "Failed to generate");
      }

      const newImages: GeneratedImage[] =
        json.data?.map((item: { url: string }, idx: number) => ({
          id: `${Date.now()}-${idx}`,
          url: item.url,
          prompt: payload.prompt,
        })) ?? [];
      setImages((prev) => [...newImages, ...prev].slice(0, 24));
      setSelectedUrl(newImages[0]?.url ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: "1.5rem", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "grid", gap: "1rem" }}>
        <PromptForm onSubmit={handleGenerate} loading={loading} />

        {error && (
          <div
            className="panel"
            style={{ padding: "0.9rem", color: "#fca5a5", borderColor: "#ef4444" }}
          >
            {error}
          </div>
        )}

        <div
          style={{
            display: "grid",
            gap: "1rem",
            gridTemplateColumns: selectedUrl ? "380px 1fr" : "1fr",
            alignItems: "start",
          }}
        >
          {selectedUrl && (
            <div className="panel" style={{ padding: "0.75rem" }}>
              <img
                src={selectedUrl}
                alt="Selected"
                style={{ width: "100%", borderRadius: 12, display: "block" }}
              />
              <div
                style={{
                  display: "flex",
                  gap: "0.5rem",
                  marginTop: "0.5rem",
                }}
              >
                <button
                  className="btn secondary"
                  style={{ width: "100%" }}
                  onClick={() => navigator.clipboard?.writeText(selectedUrl)}
                >
                  Copy URL
                </button>
                <a
                  className="btn"
                  style={{ width: "100%", textAlign: "center" }}
                  href={selectedUrl}
                  download
                >
                  Download
                </a>
              </div>
            </div>
          )}

          <ImageGrid images={images} onSelect={setSelectedUrl} />
        </div>
      </div>
    </main>
  );
}

