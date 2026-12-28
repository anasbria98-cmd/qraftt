type Region = readonly [top: number, height: number];

/** Whole image first, then overlapping bands: tall phone screenshots often hold a small code. */
const attempts: ReadonlyArray<{ maxSide: number; region: Region }> = [
  { maxSide: 1000, region: [0, 1] },
  { maxSide: 1800, region: [0, 1] },
  { maxSide: 500, region: [0, 1] },
  { maxSide: 1000, region: [0, 0.5] },
  { maxSide: 1000, region: [0.25, 0.5] },
  { maxSide: 1000, region: [0.5, 0.5] },
];

async function loadImage(file: Blob) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Reads a QR code from an image on the visitor's device. The file is never sent anywhere. */
export async function readQrFromImage(file: Blob): Promise<string | null> {
  const [{ default: jsQR }, image] = await Promise.all([import("jsqr"), loadImage(file)]);
  const width = image.naturalWidth || 1000;
  const height = image.naturalHeight || 1000;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Canvas is unavailable");

  for (const { maxSide, region: [top, share] } of attempts) {
    const sourceHeight = height * share;
    const scale = maxSide / Math.max(width, sourceHeight);
    const drawWidth = Math.max(1, Math.round(width * scale));
    const drawHeight = Math.max(1, Math.round(sourceHeight * scale));
    // A white border restores the quiet zone that tight crops remove.
    const border = Math.round(maxSide * 0.05);
    canvas.width = drawWidth + border * 2;
    canvas.height = drawHeight + border * 2;
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, height * top, width, sourceHeight, border, border, drawWidth, drawHeight);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
    const result = jsQR(pixels.data, canvas.width, canvas.height, { inversionAttempts: "attemptBoth" });
    if (result?.data) return result.data;
    // Let the browser paint between attempts.
    await new Promise((resolve) => { setTimeout(resolve, 0); });
  }
  return null;
}
