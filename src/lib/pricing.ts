import { buildWhatsAppUrl } from "@/data/homeViewData";

export type EstimatorServiceKey =
  | "Interior Design"
  | "Korean Wallpapers"
  | "China Wallpapers / Custom Mural"
  | "Fiber Shades & Blinds"
  | "Soft Flooring"
  | "Commercial Wall Finish";

export type EstimatorSpaceType =
  | "Living Room"
  | "Master Bedroom"
  | "Kids Room"
  | "Office / Reception"
  | "Full Home";

export type EstimatorTier =
  | "Essential Luxury"
  | "Signature Bespoke"
  | "Royal Turnkey";

export const ESTIMATOR_SERVICES: EstimatorServiceKey[] = [
  "Interior Design",
  "Korean Wallpapers",
  "China Wallpapers / Custom Mural",
  "Fiber Shades & Blinds",
  "Soft Flooring",
  "Commercial Wall Finish",
];

export const ESTIMATOR_SPACES: EstimatorSpaceType[] = [
  "Living Room",
  "Master Bedroom",
  "Kids Room",
  "Office / Reception",
  "Full Home",
];

export const ESTIMATOR_TIERS: {
  name: EstimatorTier;
  subtitle: string;
  multiplier: number;
}[] = [
  {
    name: "Essential Luxury",
    subtitle: "Refined imported finishes & clean installation",
    multiplier: 1.0,
  },
  {
    name: "Signature Bespoke",
    subtitle: "Designer textures, custom trim & accent lighting",
    multiplier: 1.32,
  },
  {
    name: "Royal Turnkey",
    subtitle: "Architectural flagship materials & full concierge execution",
    multiplier: 1.72,
  },
];

interface RateConfig {
  minPerSqFt: number;
  maxPerSqFt: number;
  baseFee: number;
  timelineBase: string;
  timelineLarge: string;
  perks: string[];
}

const SERVICE_RATES: Record<EstimatorServiceKey, RateConfig> = {
  "Interior Design": {
    minPerSqFt: 1850,
    maxPerSqFt: 2800,
    baseFee: 45000,
    timelineBase: "2 to 4 Weeks",
    timelineLarge: "4 to 7 Weeks",
    perks: [
      "Free Site Measurement in Karachi",
      "3D Concept & Material Board",
      "Dedicated Project Supervisor",
    ],
  },
  "Korean Wallpapers": {
    minPerSqFt: 150,
    maxPerSqFt: 235,
    baseFee: 8500,
    timelineBase: "1 to 2 Days",
    timelineLarge: "2 to 4 Days",
    perks: [
      "Free Sample Catalog Home Visit",
      "Seamless 106cm Roll Alignment",
      "Imported Eco-Adhesive Included",
    ],
  },
  "China Wallpapers / Custom Mural": {
    minPerSqFt: 230,
    maxPerSqFt: 360,
    baseFee: 12000,
    timelineBase: "2 to 4 Days",
    timelineLarge: "4 to 6 Days",
    perks: [
      "Digital Proof Scaled to Exact Wall",
      "Silk / Canvas Substrate Options",
      "Free Site Measurement in Karachi",
    ],
  },
  "Fiber Shades & Blinds": {
    minPerSqFt: 650,
    maxPerSqFt: 1100,
    baseFee: 9000,
    timelineBase: "3 to 5 Days",
    timelineLarge: "5 to 8 Days",
    perks: [
      "Precision Laser Window Sizing",
      "Woven Bamboo, Jute & Wood Samples",
      "Heavy-Duty Hardware Fitting",
    ],
  },
  "Soft Flooring": {
    minPerSqFt: 480,
    maxPerSqFt: 740,
    baseFee: 7500,
    timelineBase: "1 to 2 Days",
    timelineLarge: "2 to 3 Days",
    perks: [
      "Non-Toxic Cushioned Safety Foam",
      "Edge Trim & Zero-Gap Fitting",
      "Free Karachi Home Inspection",
    ],
  },
  "Commercial Wall Finish": {
    minPerSqFt: 950,
    maxPerSqFt: 1550,
    baseFee: 25000,
    timelineBase: "4 to 7 Days",
    timelineLarge: "1 to 3 Weeks",
    perks: [
      "After-Hours Installation Team",
      "Heavy-Duty Contract Finishes",
      "Complimentary Lobby Assessment",
    ],
  },
};

const SPACE_FACTORS: Record<EstimatorSpaceType, number> = {
  "Living Room": 1.0,
  "Master Bedroom": 0.96,
  "Kids Room": 0.94,
  "Office / Reception": 1.08,
  "Full Home": 1.05,
};

export interface EstimateCalculation {
  estimateMin: number;
  estimateMax: number;
  timeline: string;
  perks: string[];
}

export function calculateEstimate(params: {
  service: EstimatorServiceKey;
  spaceType: EstimatorSpaceType;
  areaSqFt: number;
  tier: EstimatorTier;
}): EstimateCalculation {
  const rate = SERVICE_RATES[params.service];
  const spaceFactor = SPACE_FACTORS[params.spaceType];
  const tierMultiplier =
    ESTIMATOR_TIERS.find((t) => t.name === params.tier)?.multiplier ?? 1.0;

  const clampedArea = Math.min(Math.max(Math.round(params.areaSqFt), 100), 5000);
  // Subtle volume efficiency discount above 1,000 sq. ft.
  const volumeEfficiency = clampedArea > 1200 ? 0.93 : clampedArea > 600 ? 0.97 : 1.0;

  const rawMin =
    (rate.baseFee + clampedArea * rate.minPerSqFt) *
    spaceFactor *
    tierMultiplier *
    volumeEfficiency;
  const rawMax =
    (rate.baseFee * 1.15 + clampedArea * rate.maxPerSqFt) *
    spaceFactor *
    tierMultiplier *
    volumeEfficiency;

  const estimateMin = Math.round(rawMin / 500) * 500;
  const estimateMax = Math.round(rawMax / 500) * 500;

  const timeline =
    clampedArea >= 900 || params.spaceType === "Full Home"
      ? rate.timelineLarge
      : rate.timelineBase;

  return {
    estimateMin,
    estimateMax,
    timeline,
    perks: rate.perks,
  };
}

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

export function buildEstimateWhatsAppUrl(params: {
  referenceId: string;
  name: string;
  phone: string;
  service: EstimatorServiceKey;
  spaceType: EstimatorSpaceType;
  areaSqFt: number;
  tier: EstimatorTier;
  estimateMin: number;
  estimateMax: number;
  timeline: string;
}): string {
  const message = [
    `Salam Home View! I locked an estimate on your website.`,
    `Ref ID: ${params.referenceId}`,
    `Name: ${params.name}`,
    `Phone: ${params.phone}`,
    `Service: ${params.service}`,
    `Space: ${params.spaceType}`,
    `Approx. Area: ${params.areaSqFt.toLocaleString("en-PK")} sq. ft.`,
    `Finish Tier: ${params.tier}`,
    `Estimated Range: ${formatPKR(params.estimateMin)} – ${formatPKR(params.estimateMax)}`,
    `Timeline: ${params.timeline}`,
    `Please schedule my free site measurement in Karachi.`,
  ].join("\n");

  return buildWhatsAppUrl(message);
}
