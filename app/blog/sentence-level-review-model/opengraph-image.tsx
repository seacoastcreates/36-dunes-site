import { ImageResponse } from "next/og";
import { OgImageTemplate } from "../../lib/og-image";

export const alt = "The Biggest Complaint My Review Model Couldn't See — 36 Dunes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <OgImageTemplate
        eyebrow="APPLIED NLP · BUILD LOG"
        title="The Biggest Complaint My Review Model Couldn't See"
      />
    ),
    { ...size }
  );
}
