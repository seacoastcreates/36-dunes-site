import { ImageResponse } from "next/og";
import { OgImageTemplate } from "../../lib/og-image";

export const alt = "My Homepage Asked Visitors for Six Different Things — 36 Dunes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <OgImageTemplate
        eyebrow="FIELD NOTES · SMALL BUSINESS"
        title="My Homepage Asked Visitors for Six Different Things"
      />
    ),
    { ...size }
  );
}
