import { BUSINESS_INFO, buildWhatsAppUrl } from "@/data/homeViewData";

export interface ConciergeReply {
  reply: string;
  whatsappUrl: string;
  suggestions?: string[];
}

const SYSTEM_PROMPT = `You are the "Home View Concierge", the luxury interior design assistant for Home View in Karachi, Pakistan.
Always remain warm, refined, concise, and helpful.
Real Business Facts:
- Brand: Home View — Bespoke Interiors, Wallpapers & Architectural Finishes
- Showroom: ${BUSINESS_INFO.address}
- Phone / WhatsApp: ${BUSINESS_INFO.phoneDisplay} (${BUSINESS_INFO.whatsappBaseUrl})
- Hours: ${BUSINESS_INFO.hours}
- Service Areas: ${BUSINESS_INFO.serviceArea}
- Services & Typical PKR Starting Guidance:
  1. Bespoke Home Interior Design: From PKR 1,850/sq.ft. (living rooms, master bedrooms, custom walnut cabinetry, lighting, 2–7 weeks turnkey).
  2. Korean Wallpapers: From PKR 150/sq.ft. (106cm wide breathable linen/stone/travertine rolls, zero-seam look, 1–4 days installation).
  3. China Wallpapers & Custom Murals: From PKR 230/sq.ft. (chinoiserie florals, panoramic landscapes, custom wide-format prints scaled to exact wall dimensions, 2–6 days).
  4. Fiber Shades & Window Blinds: From PKR 650/sq.ft. (natural woven jute/bamboo Roman shades, wooden Venetian blinds, 3–8 days).
  5. Kids Room Soft Flooring: From PKR 480/sq.ft. (non-toxic 20mm cushioned interlocking flooring, safe & acoustic, 1–3 days).
  6. Commercial & Office Installations: From PKR 950/sq.ft. (executive receptions, acoustic wood slats, after-hours installation).
Always invite visitors to use the on-page Cost Estimator or book a Free Karachi Site Measurement & Sample Catalog Visit.`;

function builtInKnowledgeEngine(input: string): ConciergeReply {
  const q = input.toLowerCase();

  // Check if user provided a phone number or booking request
  const hasPhone = /(\+?92|0)?\s*3\d{2}[\s-]?\d{7}/.test(input);
  if (hasPhone) {
    return {
      reply:
        "Thank you! I have noted your contact details. For the fastest confirmation of your free Karachi site measurement and catalog visit, tap 'Continue on WhatsApp' below or call us directly at 0300 9090400 (daily 12 PM – 12 AM).",
      whatsappUrl: buildWhatsAppUrl(
        `Salam Home View! I shared my details in your website concierge: "${input}". Please schedule a free site visit.`
      ),
      suggestions: ["Showroom Location & Hours", "Korean Wallpapers"],
    };
  }

  if (
    q.includes("korean") ||
    (q.includes("china") && q.includes("wall")) ||
    q.includes("mural") ||
    q.includes("wallpaper") ||
    q.includes("compare")
  ) {
    if (q.includes("china") || q.includes("mural") || q.includes("print")) {
      return {
        reply:
          "Our **China Wallpapers & Custom Murals** (starting ~PKR 230/sq. ft.) specialize in Chinoiserie florals, scenic panoramas, and bespoke wide-format mural printing scaled precisely to your wall dimensions on silk or canvas substrates. Typically installed in 2–4 days.",
        whatsappUrl: buildWhatsAppUrl(
          "Salam Home View! I would like to see China Wallpaper & Custom Mural catalogs."
        ),
        suggestions: ["Korean Wallpapers", "Interior Design Quote", "Book Free Site Visit"],
      };
    }

    return {
      reply:
        "**Korean Wallpapers** (starting ~PKR 150/sq. ft.) come in extra-wide 106cm rolls with minimalist linen, travertine stone, and warm neutral textures—delivering a near-seamless architectural look in 1–2 days.\n\nIf you want statement Chinoiserie art or a photo-scaled landscape, our **China Custom Murals** (from ~PKR 230/sq. ft.) are printed to your exact wall size. We bring physical swatch books straight to your Karachi home!",
      whatsappUrl: buildWhatsAppUrl(
        "Salam Home View! I'd like to explore Korean Wallpapers & Custom Murals at my home."
      ),
      suggestions: ["Interior Design Quote", "Book Free Site Visit", "Showroom Location & Hours"],
    };
  }

  if (
    q.includes("shade") ||
    q.includes("blind") ||
    q.includes("fiber") ||
    q.includes("window") ||
    q.includes("curtain")
  ) {
    return {
      reply:
        "We craft **Fiber Shades & Architectural Window Blinds** starting from ~PKR 650/sq. ft.—including natural woven bamboo/jute Roman shades (with optional blackout lining for Karachi heat) and smoked walnut wooden Venetian blinds. Laser measurement is free, with custom fabrication in 3–5 days.",
      whatsappUrl: buildWhatsAppUrl(
        "Salam Home View! Please share options and pricing for Fiber Shades & Window Blinds."
      ),
      suggestions: ["Book Free Site Visit", "Korean Wallpapers"],
    };
  }

  if (
    q.includes("kid") ||
    q.includes("soft") ||
    q.includes("floor") ||
    q.includes("nursery") ||
    q.includes("playroom")
  ) {
    return {
      reply:
        "Our **Kids Room Soft Flooring** (starting ~PKR 480/sq. ft.) uses high-density, odorless, non-toxic cushioned interlocking mats in warm oat, wood-grain, and pastel palettes. It protects against falls, insulates sound, wipes clean effortlessly, and installs in 1–2 days.",
      whatsappUrl: buildWhatsAppUrl(
        "Salam Home View! I'm interested in Kids Room Soft Flooring & nursery finishes."
      ),
      suggestions: ["Book Free Site Visit", "Korean Wallpapers"],
    };
  }

  if (
    q.includes("commercial") ||
    q.includes("office") ||
    q.includes("reception") ||
    q.includes("clinic")
  ) {
    return {
      reply:
        "For **Commercial & Office Installations** (from ~PKR 950/sq. ft.), we design executive reception feature walls, acoustic walnut paneling, and metallic contract wallcoverings across Karachi—with dedicated after-hours fitting so your business operations never pause.",
      whatsappUrl: buildWhatsAppUrl(
        "Salam Home View! I'd like to discuss a commercial/office wall finish project."
      ),
      suggestions: ["Book Free Site Visit", "Interior Design Quote"],
    };
  }

  if (
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("quote") ||
    q.includes("estimate") ||
    q.includes("rate") ||
    q.includes("pkr") ||
    q.includes("budget") ||
    q.includes("interior design")
  ) {
    return {
      reply:
        "Here is our transparent PKR guidance:\n• **Korean Wallpapers:** From PKR 150 / sq. ft.\n• **China Custom Murals:** From PKR 230 / sq. ft.\n• **Kids Soft Flooring:** From PKR 480 / sq. ft.\n• **Fiber Shades & Blinds:** From PKR 650 / sq. ft.\n• **Full Bespoke Interior Design:** From PKR 1,850 / sq. ft.\n\nScroll to our **Interactive Cost Estimator** right on this page for an instant tailored range, or tap below for a free Karachi site measurement!",
      whatsappUrl: buildWhatsAppUrl(
        "Salam Home View! I would like an interior design / wallpaper quote for my space in Karachi."
      ),
      suggestions: ["Book Free Site Visit", "Korean Wallpapers", "Fiber Shades & Blinds"],
    };
  }

  if (
    q.includes("location") ||
    q.includes("address") ||
    q.includes("where") ||
    q.includes("hour") ||
    q.includes("time") ||
    q.includes("open") ||
    q.includes("showroom") ||
    q.includes("map") ||
    q.includes("phone") ||
    q.includes("contact")
  ) {
    return {
      reply:
        `Visit the **Home View Showroom** at **${BUSINESS_INFO.address}**.\n• **Hours:** ${BUSINESS_INFO.hours}\n• **Phone / WhatsApp:** ${BUSINESS_INFO.phoneDisplay}\n• **Service Areas:** DHA, Clifton, PECHS, Bahadurabad, Gulshan, North Nazimabad & Bahria Town.\n\nWe also bring sample books directly to your residence!`,
      whatsappUrl: buildWhatsAppUrl(
        "Salam Home View! I'd like directions / showroom appointment details."
      ),
      suggestions: ["Book Free Site Visit", "Interior Design Quote"],
    };
  }

  if (
    q.includes("visit") ||
    q.includes("book") ||
    q.includes("measure") ||
    q.includes("sample") ||
    q.includes("catalog") ||
    q.includes("appointment")
  ) {
    return {
      reply:
        "We offer a **100% Free Site Measurement & Sample Catalog Visit** across Karachi (DHA, Clifton, PECHS, Bahadurabad, Gulshan, North Nazimabad & Bahria Town). Share your area & preferred time here—or tap **Continue on WhatsApp** below to lock your visit immediately.",
      whatsappUrl: buildWhatsAppUrl(
        "Salam Home View! Please book a free site measurement & sample catalog visit at my Karachi address."
      ),
      suggestions: ["Interior Design Quote", "Showroom Location & Hours"],
    };
  }

  return {
    reply:
      "Welcome to **Home View**, Karachi's bespoke studio for **Home Interiors, Imported Korean & China Wallpapers, Custom Murals, Fiber Shades, and Kids Soft Flooring**.\n\nHow may I assist your space today? You can ask about pricing in PKR, compare wallpaper collections, or book a free home measurement visit.",
    whatsappUrl: buildWhatsAppUrl(
      "Salam Home View! I visited your website and would like to inquire about interior design and wallpapers."
    ),
    suggestions: [
      "Korean Wallpapers",
      "Interior Design Quote",
      "Fiber Shades & Blinds",
      "Book Free Site Visit",
    ],
  };
}

export async function generateConciergeReply(
  message: string,
  history: Array<{ role: "user" | "assistant"; content: string }> = []
): Promise<ConciergeReply> {
  const fallback = builtInKnowledgeEngine(message);
  const openAiKey = process.env.OPENAI_API_KEY;
  const geminiKey = process.env.GEMINI_API_KEY;

  if (openAiKey) {
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          temperature: 0.4,
          max_tokens: 280,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...history.slice(-6),
            { role: "user", content: message },
          ],
        }),
      });
      if (response.ok) {
        const data = (await response.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const aiText = data.choices?.[0]?.message?.content?.trim();
        if (aiText) {
          return {
            reply: aiText,
            whatsappUrl: fallback.whatsappUrl,
            suggestions: fallback.suggestions,
          };
        }
      }
    } catch {
      // Gracefully fall back to built-in domain knowledge engine
    }
  }

  if (geminiKey) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          geminiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: [
              ...history.slice(-6).map((h) => ({
                role: h.role === "assistant" ? "model" : "user",
                parts: [{ text: h.content }],
              })),
              { role: "user", parts: [{ text: message }] },
            ],
            generationConfig: { temperature: 0.4, maxOutputTokens: 280 },
          }),
        }
      );
      if (response.ok) {
        const data = (await response.json()) as {
          candidates?: Array<{
            content?: { parts?: Array<{ text?: string }> };
          }>;
        };
        const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (aiText) {
          return {
            reply: aiText,
            whatsappUrl: fallback.whatsappUrl,
            suggestions: fallback.suggestions,
          };
        }
      }
    } catch {
      // Gracefully fall back to built-in domain knowledge engine
    }
  }

  return fallback;
}
