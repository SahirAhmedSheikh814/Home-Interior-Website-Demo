import { NextResponse } from "next/server";
import { z } from "zod";
import { generateReferenceId, recordLead } from "@/lib/leads";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid Karachi / Pakistan phone or WhatsApp number.")
    .max(25),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  service: z.string().trim().min(2, "Please select a service.").max(120),
  message: z
    .string()
    .trim()
    .min(5, "Please share a brief note about your space or inquiry.")
    .max(1500),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message || "Please check all required fields.";
      return NextResponse.json(
        { success: false, error: firstError },
        { status: 400 }
      );
    }

    const { name, phone, email, service, message } = parsed.data;
    const referenceId = generateReferenceId("HV-INQ");

    await recordLead({
      referenceId,
      type: "contact",
      createdAt: new Date().toISOString(),
      name,
      phone,
      email: email || undefined,
      service,
      message,
    });

    return NextResponse.json({
      success: true,
      referenceId,
      message: `Thank you, ${name}. Your consultation request (${referenceId}) has been received. Our Karachi studio team will call or WhatsApp you shortly.`,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Unable to process your inquiry right now. Please try again or reach us on 0300 9090400.",
      },
      { status: 500 }
    );
  }
}
