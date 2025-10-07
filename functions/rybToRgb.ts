export default function rybToRgb(red: number, yellow: number, blue: number): {
    r: number;
    g: number;
    b: number;
} {
  // Normalize values to be between 0 and 1 (important!)
  red   = red / 255;
  yellow = yellow / 255;
  blue  = blue / 255;

  // RYB to RGB conversion formulas (simplified)
  let r = (red * 0.5) + (yellow * 0.3) + (blue * 0.2);
  let g = (red * 0.3) + (yellow * 0.6) + (blue * 0.1);
  let b = (red * 0.2) + (yellow * 0.1) + (blue * 0.7);

  // Clamp values to be between 0 and 1
  r = Math.max(0, Math.min(1, r));
  g = Math.max(0, Math.min(1, g));
  b = Math.max(0, Math.min(1, b));

  // Convert back to 0-255 for display
  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
}
