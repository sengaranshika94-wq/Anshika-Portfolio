import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "A pixel dinosaur and cactus beneath a starry night sky";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const banner = await readFile(join(process.cwd(), "public", "linkedin-banner.png"));

  return new ImageResponse(
    <div style={{ ...size, display: "flex", alignItems: "center", backgroundColor: "black" }}>
      {/* The social image renderer needs the original pixels inline. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`data:image/png;base64,${banner.toString("base64")}`} width={1200} height={400} alt="" />
    </div>,
    size,
  );
}
