type ImageGridProps = {
  images: { url: string; prompt: string; id: string }[];
  onSelect?: (url: string) => void;
};

export function ImageGrid({ images, onSelect }: ImageGridProps) {
  if (!images.length) {
    return (
      <div
        className="panel"
        style={{
          padding: "1.25rem",
          textAlign: "center",
          color: "#94a3b8",
        }}
      >
        Generated images will appear here.
      </div>
    );
  }

  return (
    <div
      className="panel"
      style={{
        padding: "1rem",
        display: "grid",
        gap: "0.75rem",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      }}
    >
      {images.map((img) => (
        <button
          key={img.id}
          onClick={() => onSelect?.(img.url)}
          className="secondary btn"
          style={{
            padding: 0,
            overflow: "hidden",
            position: "relative",
            borderRadius: 14,
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <img
            src={img.url}
            alt={img.prompt}
            style={{ width: "100%", display: "block" }}
            loading="lazy"
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.55))",
              display: "flex",
              alignItems: "flex-end",
              padding: "0.75rem",
              color: "#e2e8f0",
              fontSize: "0.85rem",
              textAlign: "left",
            }}
          >
            <span style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {img.prompt}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}

