import { NextResponse } from "next/server";
import { z } from "zod";
import { generateConciergeReply } from "@/lib/concierge";

const chatSchema = z.object({
  message: z.string().trim().min(1, "Please enter a message.").max(800),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(1200),
      })
    )
    .max(12)
    .optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = chatSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues[0]?.message || "Invalid chat request.",
        },
        { status: 400 }
      );
    }

    const result = await generateConciergeReply(
      parsed.data.message,
      parsed.data.history ?? []
    );

    return NextResponse.json({
      success: true,
      reply: result.reply,
      whatsappUrl: result.whatsappUrl,
      suggestions: result.suggestions ?? [],
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Concierge is momentarily unavailable. Please tap WhatsApp or call 0300 9090400.",
      },
      { status: 500 }
    );
  }
}
