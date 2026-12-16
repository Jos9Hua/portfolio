import { ImageResponse } from "next/og";
import { getContent } from "@/content";
import { siteName, type Lang } from "./site";

const ogSize = { width: 1200, height: 630 };

export function ogImage(lang: Lang) {
  const { hero } = getContent(lang).home;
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
          background: "#fff",
          color: "#181818",
        }}
      >
        <div style={{ display: "flex", fontSize: 36 }}>{siteName[lang]}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, letterSpacing: -5, lineHeight: 1.1 }}>
          <span>{hero.titleStart}</span>
          <span style={{ color: "#EB613D" }}>{hero.titleAccent}</span>
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#50576a" }}>{hero.intro}</div>
      </div>
    ),
    ogSize,
  );
}
