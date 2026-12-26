import { ImageResponse } from "next/og";
import { site } from "@/lib/config/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.positioning}`;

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
          background: "#F7F6F0",
          color: "#182A22",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#204C38",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
              <path
                d="M20 8.4c5.6 4.4 8.4 9.2 8.4 13.4A8.4 8.4 0 0 1 20 30.2 8.4 8.4 0 0 1 11.6 21.8C11.6 17.6 14.4 12.8 20 8.4Z"
                fill="#C6E879"
              />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: 28, letterSpacing: 1 }}>Reconnvia</div>
        </div>
        <div style={{ display: "flex", fontSize: 64, lineHeight: 1.05, maxWidth: 920 }}>
          Better sourcing. Stronger supply chains.
        </div>
        <div style={{ display: "flex", color: "#53645A", fontSize: 28 }}>
          {site.positioning}
        </div>
      </div>
    ),
    size,
  );
}
