import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}: ${site.identity.join(" | ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4ecdf",
          color: "#1d1610",
          padding: "72px 80px",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 20,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#54483a",
          }}
        >
          {site.identity.join(" | ")}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {site.nameLines.map((line, i) => (
            <div
              key={line}
              style={
                i === 0
                  ? { display: "flex", fontSize: 128, fontStyle: "italic", lineHeight: 0.95, letterSpacing: -2, color: "#e0530a" }
                  : { display: "flex", fontSize: 128, fontWeight: 700, lineHeight: 0.95, letterSpacing: -4 }
              }
            >
              {line}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: "#54483a" }}>
          <div style={{ display: "flex", width: 56, height: 4, background: "#f26a1e", marginRight: 24 }} />
          From pixel to pipeline. {site.location}.
        </div>
      </div>
    ),
    size,
  );
}
