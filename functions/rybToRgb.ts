function cubicInt(t: number, A: number, B: number) {
  var weight = t * t * (3 - 2 * t);
  return A + weight * (B - A);
}

function getR(iR: number, iY: number, iB: number) {
  // red
  var x0 = cubicInt(iB, 1.0, 0.163);
  var x1 = cubicInt(iB, 1.0, 0.0);
  var x2 = cubicInt(iB, 1.0, 0.5);
  var x3 = cubicInt(iB, 1.0, 0.2);
  var y0 = cubicInt(iY, x0, x1);
  var y1 = cubicInt(iY, x2, x3);
  return Math.ceil(255 * cubicInt(iR, y0, y1));
}

function getG(iR: number, iY: number, iB: number) {
  // green
  var x0 = cubicInt(iB, 1.0, 0.373);
  var x1 = cubicInt(iB, 1.0, 0.66);
  var x2 = cubicInt(iB, 0.0, 0.0);
  var x3 = cubicInt(iB, 0.5, 0.094);
  var y0 = cubicInt(iY, x0, x1);
  var y1 = cubicInt(iY, x2, x3);
  return Math.ceil(255 * cubicInt(iR, y0, y1));
}

function getB(iR: number, iY: number, iB: number) {
  // blue
  var x0 = cubicInt(iB, 1.0, 0.6);
  var x1 = cubicInt(iB, 0.0, 0.2);
  var x2 = cubicInt(iB, 0.0, 0.5);
  var x3 = cubicInt(iB, 0.0, 0.0);
  var y0 = cubicInt(iY, x0, x1);
  var y1 = cubicInt(iY, x2, x3);
  return Math.ceil(255 * cubicInt(iR, y0, y1));
}

export default function ryb2rgb(rybR: number, rybY: number, rybB: number) {
  var R = rybR / 255;
  var Y = rybY / 255;
  var B = rybB / 255;
  var R1 = getR(R, Y, B);
  var G1 = getG(R, Y, B);
  var B1 = getB(R, Y, B);
  return { r: R1, g: G1, b: B1 };
}
