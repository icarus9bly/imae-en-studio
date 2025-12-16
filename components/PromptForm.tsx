import { useState } from "react";

type Props = {
  onSubmit: (payload: {
    prompt: string;
    size: string;
    count: number;
    stylePreset?: string;
    referenceUrl?: string;
    provider: "openai" | "local-sd";
    openaiKey?: string;
  }) => Promise<void>;
  loading: boolean;
};

const stylePresets = [
  "none",
  "anime",
  "photographic",
  "digital-art",
  "watercolor",
  "3d-model",
  "cinematic",
  "pixel-art",
];

export function PromptForm({ onSubmit, loading }: Props) {
  const [prompt, setPrompt] = useState("");
  const [size, setSize] = useState("1024x1024");
  const [count, setCount] = useState(1);
  const [stylePreset, setStylePreset] = useState("none");
  const [referenceUrl, setReferenceUrl] = useState("");
   const [provider, setProvider] = useState<"openai" | "local-sd">("local-sd");
   const [openaiKey, setOpenaiKey] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    await onSubmit({
      prompt,
      size,
      count: Math.max(1, Math.min(4, count)),
      stylePreset: stylePreset === "none" ? undefined : stylePreset,
      referenceUrl: referenceUrl || undefined,
      provider,
      openaiKey: provider === "openai" && openaiKey.trim() ? openaiKey.trim() : undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="panel" style={{ padding: "1.25rem" }}>
      <div style={{ display: "grid", gap: "0.75rem" }}>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <span
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #7c3aed, #2563eb)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
            }}
          >
            AI
          </span>
          <div>
            <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Image Studio</h1>
            <p style={{ margin: 0, color: "#94a3b8", fontSize: "0.95rem" }}>
              Fast prompt-to-image with OpenAI Images API.
            </p>
          </div>
        </div>

        <label style={{ display: "grid", gap: "0.35rem" }}>
          <span style={{ color: "#cbd5e1", fontWeight: 600 }}>Prompt</span>
          <textarea
            required
            rows={3}
            placeholder="e.g. Neon-lit alleyway, cinematic, volumetric lighting"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
        </label>

        <div
          style={{
            display: "grid",
            gap: "0.75rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          }}
        >
          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span style={{ color: "#cbd5e1", fontWeight: 600 }}>Provider</span>
            <select
              value={provider}
              onChange={(e) =>
                setProvider(e.target.value === "openai" ? "openai" : "local-sd")
              }
            >
              <option value="local-sd">Local Stable Diffusion</option>
              <option value="openai">OpenAI Images (API key)</option>
            </select>
          </label>

          {provider === "openai" && (
            <label style={{ display: "grid", gap: "0.35rem" }}>
              <span style={{ color: "#cbd5e1", fontWeight: 600 }}>
                OpenAI API key (kept in your browser)
              </span>
              <input
                type="password"
                placeholder="sk-..."
                value={openaiKey}
                onChange={(e) => setOpenaiKey(e.target.value)}
              />
              <span style={{ fontSize: "0.75rem", color: "#64748b" }}>
                Key is used only from this browser to call your backend.
              </span>
            </label>
          )}
        </div>

        <div
          style={{
            display: "grid",
            gap: "0.75rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          }}
        >
          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span style={{ color: "#cbd5e1", fontWeight: 600 }}>Size</span>
            <select value={size} onChange={(e) => setSize(e.target.value)}>
              <option value="1024x1024">1024x1024</option>
              <option value="1792x1024">1792x1024</option>
              <option value="1024x1792">1024x1792</option>
            </select>
          </label>

          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span style={{ color: "#cbd5e1", fontWeight: 600 }}>Count</span>
            <input
              type="number"
              min={1}
              max={4}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
            />
          </label>

          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span style={{ color: "#cbd5e1", fontWeight: 600 }}>Style preset</span>
            <select value={stylePreset} onChange={(e) => setStylePreset(e.target.value)}>
              {stylePresets.map((preset) => (
                <option key={preset} value={preset}>
                  {preset}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: "grid", gap: "0.35rem" }}>
            <span style={{ color: "#cbd5e1", fontWeight: 600 }}>
              Reference image URL (optional)
            </span>
            <input
              type="url"
              placeholder="https://..."
              value={referenceUrl}
              onChange={(e) => setReferenceUrl(e.target.value)}
            />
          </label>
        </div>

        <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>
      </div>
    </form>
  );
}

