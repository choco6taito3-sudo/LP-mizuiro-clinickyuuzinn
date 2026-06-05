import { ImageResponse } from "next/og";

export const runtime = "edge";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #06b6d4, #17b67f)"
        }}
      >
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: 24,
            background: "rgba(255,255,255,0.22)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              background: "white",
              borderRadius: 14,
              position: "relative"
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 8,
                width: 10,
                height: 28,
                transform: "translateX(-50%)",
                background: "#06b6d4",
                borderRadius: 10
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 8,
                top: "50%",
                width: 28,
                height: 10,
                transform: "translateY(-50%)",
                background: "#17b67f",
                borderRadius: 10
              }}
            />
          </div>
        </div>
      </div>
    ),
    { width: 128, height: 128 }
  );
}
