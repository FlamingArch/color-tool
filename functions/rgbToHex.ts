export default function rgbToHex(r: number, g: number, b: number): string {
  // Ensure values are within the valid range (0-255)
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));

  // Convert each component to a two-digit hexadecimal string
  const hexR = (r < 16 ? '0' : '') + r.toString(16);
  const hexG = (g < 16 ? '0' : '') + g.toString(16);
  const hexB = (b < 16 ? '0' : '') + b.toString(16);

  // Concatenate the hexadecimal strings
  return `#${hexR}${hexG}${hexB}`;
}
