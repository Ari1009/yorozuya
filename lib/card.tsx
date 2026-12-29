import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

export const size = { width: 1200, height: 630 };

/** The picture people see when a link is shared. */
export async function card(title: string, cover: string) {
  const layer = async (kind: string) => `data:image/png;base64,${(await sharp(readFileSync(join(process.cwd(), `public/covers/${cover}-${kind}.webp`))).resize(480, 480, { fit: "cover" }).png().toBuffer()).toString("base64")}`;
  const [ink, navy] = await Promise.all([layer("ink"), layer("navy")]);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#fbf4e4", color: "#1b1f5c", padding: 64, borderBottom: "24px solid #ff5c7a" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 570, marginRight: 24 }}>
        <div style={{ fontSize: 34, color: "#c92c4c" }}>Yorozuya</div>
        <div style={{ fontSize: title.length > 45 ? 54 : 70, lineHeight: 1.1, marginTop: 18 }}>{title}</div>
        <div style={{ fontSize: 28, marginTop: 28 }}>Arihant Pal</div>
      </div>
      <div style={{ display: "flex", position: "relative", width: 480, height: 480 }}>
        <img src={ink} width={480} height={480} style={{ position: "absolute", left: 8, top: 8 }} />
        <img src={navy} width={480} height={480} style={{ position: "absolute", left: 0, top: 0 }} />
      </div>
    </div>, size);
}
