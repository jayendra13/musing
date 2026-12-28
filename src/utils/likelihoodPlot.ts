/**
 * Geometry for the Bernoulli likelihood plot L(θ | D) = θ^h (1 − θ)^t.
 *
 * Shared by the LikelihoodPlot component's server render (static SVG) and its
 * client script (sliders + hover), so both draw exactly the same thing.
 */

export const PLOT = {
  width: 600,
  height: 320,
  margin: { top: 20, right: 20, bottom: 44, left: 84 },
} as const;

const innerWidth = PLOT.width - PLOT.margin.left - PLOT.margin.right;
const innerHeight = PLOT.height - PLOT.margin.top - PLOT.margin.bottom;
const SAMPLES = 200;

export const X_TICKS = [0, 0.2, 0.4, 0.6, 0.8, 1];

export function likelihood(theta: number, heads: number, tails: number) {
  // Math.pow(0, 0) === 1, which is the right limit at the edges.
  return Math.pow(theta, heads) * Math.pow(1 - theta, tails);
}

/** θ that maximises the likelihood, or null when there is no data. */
export function mleTheta(heads: number, tails: number) {
  return heads + tails === 0 ? null : heads / (heads + tails);
}

export function xScale(theta: number) {
  return PLOT.margin.left + theta * innerWidth;
}

export function yScale(value: number, yMax: number) {
  return PLOT.margin.top + innerHeight * (1 - value / yMax);
}

/** Inverse of xScale, clamped to [0, 1]. */
export function thetaFromX(x: number) {
  return Math.min(1, Math.max(0, (x - PLOT.margin.left) / innerWidth));
}

export function formatValue(v: number) {
  if (v === 0) return "0";
  if (v < 0.001) return v.toExponential(1);
  return Number(v.toPrecision(3)).toString();
}

/** Round a raw tick step to 1, 2 or 5 × 10^n. */
function niceStep(raw: number) {
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  return (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
}

export function mleLabel(theta: number | null, value: number) {
  return theta === null
    ? "No data: every θ is equally likely"
    : `Maximum at θ = ${formatValue(theta)}, L = ${formatValue(value)}`;
}

export function buildPlot(heads: number, tails: number) {
  const theta = mleTheta(heads, tails);
  const peak = theta === null ? 1 : likelihood(theta, heads, tails);
  const yMax = peak * 1.1;

  const points: string[] = [];
  for (let i = 0; i <= SAMPLES; i++) {
    const t = i / SAMPLES;
    const x = xScale(t).toFixed(2);
    const y = yScale(likelihood(t, heads, tails), yMax).toFixed(2);
    points.push(`${x},${y}`);
  }
  const curve = `M${points.join("L")}`;
  const baseline = yScale(0, yMax).toFixed(2);
  const area = `${curve}L${xScale(1)},${baseline}L${xScale(0)},${baseline}Z`;

  const step = niceStep(yMax / 4);
  const yTicks: { y: number; label: string }[] = [];
  for (let i = 0; i * step <= yMax * (1 + 1e-9); i++) {
    const v = i * step;
    yTicks.push({
      y: yScale(v, yMax),
      label: formatValue(Number(v.toPrecision(6))),
    });
  }

  const mle =
    theta === null
      ? null
      : { theta, value: peak, x: xScale(theta), y: yScale(peak, yMax) };

  return { curve, area, yTicks, yMax, mle };
}
