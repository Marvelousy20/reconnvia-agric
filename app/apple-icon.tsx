import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#204C38",
        }}
      >
        <svg width="120" height="120" viewBox="0 0 40 40" fill="none">
          <path
            d="M20 8.4c5.6 4.4 8.4 9.2 8.4 13.4A8.4 8.4 0 0 1 20 30.2 8.4 8.4 0 0 1 11.6 21.8C11.6 17.6 14.4 12.8 20 8.4Z"
            fill="#C6E879"
          />
          <path d="M20 12.2v15.4" stroke="#204C38" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M8.2 27.4c3.4-2.6 7.2-3.4 11.8-2.2"
            stroke="#F7F6F0"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M31.8 27.4c-3.4-2.6-7.2-3.4-11.8-2.2"
            stroke="#C97948"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    size,
  );
}
