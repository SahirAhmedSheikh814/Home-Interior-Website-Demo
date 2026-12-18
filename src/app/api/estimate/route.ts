import { NextResponse } from "next/server";
import { z } from "zod";
import { generateReferenceId, recordLead } from "@/lib/leads";
import {
  buildEstimateWhatsAppUrl,
  calculateEstimate,
  ESTIMATOR_SERVICES,
  ESTIMATOR_SPACES,
  ESTIMATOR_TIERS,
  type EstimatorServiceKey,
  type EstimatorSpaceType,
  type EstimatorTier,
} from "@/lib/pricing";

const estimateSchema = z.object({
  service: z.enum(
    ESTIMATOR_SERVICES as [EstimatorServiceKey, ...EstimatorServiceKey[]]
  ),
  spaceType: z.enum(
    ESTIMATOR_SPACES as [EstimatorSpaceType, ...EstimatorSpaceType[]]
  ),
  areaSqFt: z.coerce.number().min(100).max(5000),
  tier: z.enum(
    ESTIMATOR_TIERS.map((t) => t.name) as [EstimatorTier, ...EstimatorTier[]]
  ),
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name to lock your estimate.")
    .max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid mobile / WhatsApp number.")
    .max(25),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = estimateSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ||
        "Please complete all estimator details accurately.";
      return NextResponse.json(
        { success: false, error: firstError },
        { status: 400 }
      );
    }

    const { service, spaceType, areaSqFt, tier, name, phone } = parsed.data;
    const calc = calculateEstimate({ service, spaceType, areaSqFt, tier });
    const referenceId = generateReferenceId("HV-2026");

    const whatsappUrl = buildEstimateWhatsAppUrl({
      referenceId,
      name,
      phone,
      service,
      spaceType,
      areaSqFt,
      tier,
      estimateMin: calc.estimateMin,
      estimateMax: calc.estimateMax,
      timeline: calc.timeline,
    });

    await recordLead({
      referenceId,
      type: "estimate",
      createdAt: new Date().toISOString(),
      name,
      phone,
      service,
      metadata: {
        spaceType,
        areaSqFt,
        tier,
        estimateMin: calc.estimateMin,
        estimateMax: calc.estimateMax,
        timeline: calc.timeline,
      },
    });

    return NextResponse.json({
      success: true,
      referenceId,
      estimateMin: calc.estimateMin,
      estimateMax: calc.estimateMax,
      timeline: calc.timeline,
      whatsappUrl,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Unable to calculate your estimate right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
