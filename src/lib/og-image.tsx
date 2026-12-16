import { ImageResponse } from "next/og";
import { getContent } from "@/content";
import { siteName, type Lang } from "./site";

const ogSize = { width: 1200, height: 630 };

export function ogImage(lang: Lang) {
  const { hero } = getContent(lang).home;
  const sheet = (offset: number, background: string) => (
    <div
      style={{
        position: "absolute",
        right: 130 - offset,
        top: 130 + offset,
        width: 290,
        height: 340,
        background,
        border: "3px solid #1E2654",
      }}
    />
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#DFE6EA",
          color: "#1E2654",
        }}
      >
        {sheet(60, "#F8C9D4")}
        {sheet(30, "#FFE784")}
        {sheet(0, "#FFFFFF")}
        <div style={{ display: "flex", fontSize: 36 }}>{siteName[lang]}</div>
        <div style={{ display: "flex", width: 640, fontSize: 88, letterSpacing: -2, lineHeight: 1.08 }}>
          {hero.title}
        </div>
        <div style={{ display: "flex", width: 640, fontSize: 32, color: "#4A5178" }}>{hero.intro}</div>
      </div>
    ),
    ogSize,
  );
}
