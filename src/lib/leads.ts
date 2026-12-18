export interface LeadRecord {
  referenceId: string;
  type: "contact" | "estimate";
  createdAt: string;
  name: string;
  phone: string;
  email?: string;
  service: string;
  message?: string;
  metadata?: Record<string, unknown>;
}

const globalStore = globalThis as typeof globalThis & {
  __homeViewLeads?: LeadRecord[];
};

const MAX_IN_MEMORY_LEADS = 200;

export function generateReferenceId(prefix: "HV-2026" | "HV-INQ"): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${num}`;
}

export async function recordLead(lead: LeadRecord): Promise<void> {
  if (!globalStore.__homeViewLeads) {
    globalStore.__homeViewLeads = [];
  }
  globalStore.__homeViewLeads.unshift(lead);
  if (globalStore.__homeViewLeads.length > MAX_IN_MEMORY_LEADS) {
    globalStore.__homeViewLeads.length = MAX_IN_MEMORY_LEADS;
  }

  console.info(
    "[HomeView Lead]",
    JSON.stringify({
      referenceId: lead.referenceId,
      type: lead.type,
      service: lead.service,
      createdAt: lead.createdAt,
      name: lead.name,
      phone: lead.phone,
    })
  );

  // Optional Resend email dispatch hook when env vars are configured
  const resendApiKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.CONTACT_NOTIFICATION_EMAIL;
  if (resendApiKey && notifyEmail) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Home View <onboarding@resend.dev>",
          to: [notifyEmail],
          subject: `[Home View] ${lead.type.toUpperCase()} ${lead.referenceId} — ${lead.name}`,
          text: [
            `Reference ID: ${lead.referenceId}`,
            `Type: ${lead.type}`,
            `Name: ${lead.name}`,
            `Phone: ${lead.phone}`,
            lead.email ? `Email: ${lead.email}` : null,
            `Service: ${lead.service}`,
            lead.message ? `Message: ${lead.message}` : null,
            lead.metadata ? `Details: ${JSON.stringify(lead.metadata, null, 2)}` : null,
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });
    } catch (err) {
      console.warn("[HomeView Lead] Optional email dispatch skipped:", err);
    }
  }
}

export function getRecentLeadsCount(): number {
  return globalStore.__homeViewLeads?.length ?? 0;
}
