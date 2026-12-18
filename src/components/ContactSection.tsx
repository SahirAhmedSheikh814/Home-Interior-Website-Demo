"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import {
  BUSINESS_INFO,
  SERVICES,
  buildWhatsAppUrl,
} from "@/data/homeViewData";
import { CustomSelect, type CustomSelectOption } from "./CustomSelect";

const SERVICE_OPTIONS: CustomSelectOption[] = [
  ...SERVICES.map((s) => ({
    value: s.title,
    label: s.title,
    hint: s.startingHint,
  })),
  {
    value: "Free Site Measurement & Sample Visit",
    label: "Free Site Measurement & Sample Visit",
    hint: "Complimentary across Karachi",
  },
];

export function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(SERVICES[0].title);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          service,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(
          data.error || "Please complete all required fields and try again."
        );
      } else {
        setConfirmation({
          referenceId: data.referenceId,
          message: data.message,
        });
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setErrorMsg(
        "Unable to send inquiry right now. Please call or WhatsApp 0300 9090400."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClasses =
    "w-full rounded-xl border border-[#4A3426]/20 bg-[#F7F4EF]/70 px-4 py-3 font-sans text-sm text-[#1F1A17] placeholder-[#6B5E54]/55 transition-all duration-200 focus:border-[#C29B61] focus:bg-[#FFFFFF] focus:outline-none focus:ring-2 focus:ring-[#C29B61]/20 dark:border-[#C29B61]/25 dark:bg-[#1C1613]/85 dark:text-[#F7F4EF] dark:placeholder-[#C8BEB3]/45 dark:focus:bg-[#1C1613]";

  const labelClasses =
    "mb-1.5 block font-sans text-[11px] font-semibold uppercase tracking-wider text-[#4A3426] dark:text-[#E6D5B8]";

  return (
    <section
      id="contact"
      className="bg-[#F7F4EF] py-20 text-[#1F1A17] transition-colors duration-300 dark:bg-[#1C1613] dark:text-[#F7F4EF] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[#A8824A] dark:text-[#C29B61]">
            Visit Our Showroom or Book a Free Home Visit
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#1F1A17] dark:text-[#F7F4EF] sm:text-4xl lg:text-5xl">
            Let&apos;s Design Your{" "}
            <span className="italic text-[#4A3426] dark:text-[#C29B61]">
              Karachi Space
            </span>
            .
          </h2>
          <p className="mt-4 font-sans text-sm leading-relaxed text-[#6B5E54] dark:text-[#C8BEB3] sm:text-base">
            Serving {BUSINESS_INFO.serviceArea}. Request a complimentary sample
            catalog visit or drop by our Sector 5-L showroom open daily until
            midnight.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Consultation Form */}
          <div className="rounded-2xl border border-[#4A3426]/14 bg-[#FFFFFF] p-6 shadow-[0_14px_40px_rgba(28,22,19,0.05)] transition-colors dark:border-[#C29B61]/22 dark:bg-[#241C18] sm:p-8 lg:col-span-6">
            <h3 className="font-serif text-2xl font-semibold text-[#1F1A17] dark:text-[#F7F4EF]">
              Request a Consultation
            </h3>
            <p className="mt-1.5 font-sans text-xs text-[#6B5E54] dark:text-[#C8BEB3]">
              Share your space requirements and we will arrange a free measurement
              &amp; catalog visit.
            </p>

            {confirmation ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 rounded-2xl border border-[#C29B61]/45 bg-[#EFEAE1]/70 p-6 dark:bg-[#1C1613]"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#A8824A] dark:text-[#C29B61]" />
                  <div>
                    <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#A8824A] dark:text-[#C29B61]">
                      Inquiry Confirmed — {confirmation.referenceId}
                    </p>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-[#1F1A17] dark:text-[#F7F4EF]/90">
                      {confirmation.message}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Salam Home View! I just submitted inquiry ${confirmation.referenceId} on your website and would like to confirm my consultation.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#1ebe5d]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="rounded-full border border-[#4A3426]/25 px-5 py-2.5 font-sans text-xs font-medium text-[#4A3426] hover:bg-[#4A3426]/5 dark:border-[#C29B61]/30 dark:text-[#E6D5B8] dark:hover:bg-[#C29B61]/10"
                  >
                    Send Another Request
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={labelClasses}>
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Bilal Siddiqui"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className={labelClasses}>
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-email" className={labelClasses}>
                      Email{" "}
                      <span className="font-normal text-[#6B5E54] dark:text-[#C8BEB3]/70">
                        (Optional)
                      </span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={inputClasses}
                    />
                  </div>

                  <CustomSelect
                    id="contact-service"
                    label="Service Needed *"
                    value={service}
                    options={SERVICE_OPTIONS}
                    onChange={setService}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelClasses}>
                    Project Details &amp; Karachi Area *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your neighborhood (e.g. DHA Phase 6, Clifton, Bahadurabad), room dimensions, or preferred visit timing..."
                    className={inputClasses}
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-300 bg-red-50 px-3.5 py-2.5 font-sans text-xs text-red-700 dark:border-red-400/30 dark:bg-red-950/40 dark:text-red-200"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1613] px-6 py-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#F7F4EF] shadow-sm transition-all duration-200 hover:bg-[#4A3426] disabled:opacity-60 dark:bg-[#C29B61] dark:text-[#1C1613] dark:hover:bg-[#A8824A] dark:hover:text-[#F7F4EF]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-[#C29B61] dark:text-[#1C1613]" />
                      <span>Submitting Request...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 text-[#C29B61] dark:text-[#1C1613]" />
                      <span>Send Consultation Request</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Showroom Details & Full-Width Responsive Google Map */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#4A3426]/14 bg-[#EFEAE1] p-6 transition-colors dark:border-[#C29B61]/22 dark:bg-[#241C18] sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#4A3426]/14 pb-5 dark:border-[#C29B61]/20">
                <div>
                  <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.25em] text-[#A8824A] dark:text-[#C29B61]">
                    Karachi Flagship Showroom
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1F1A17] dark:text-[#F7F4EF]">
                    Home View Studio
                  </h3>
                </div>

                <a
                  href={BUSINESS_INFO.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#C29B61] px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1C1613] transition-colors hover:bg-[#A8824A] hover:text-[#F7F4EF]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A8824A] dark:text-[#C29B61]" />
                  <div>
                    <dt className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#6B5E54] dark:text-[#C8BEB3]">
                      Address
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1F1A17] dark:text-[#F7F4EF]">
                      {BUSINESS_INFO.shortAddress}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A8824A] dark:text-[#C29B61]" />
                  <div>
                    <dt className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#6B5E54] dark:text-[#C8BEB3]">
                      Phone / WhatsApp
                    </dt>
                    <dd className="mt-0.5 flex flex-wrap items-center gap-3">
                      <a
                        href={`tel:${BUSINESS_INFO.phoneRaw}`}
                        className="font-semibold text-[#1F1A17] hover:text-[#A8824A] dark:text-[#F7F4EF] dark:hover:text-[#C29B61]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          "Salam Home View! I'd like to visit your Sector 5-L Karachi showroom."
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1d9f4d] hover:underline dark:text-[#25D366]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp Direct</span>
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#A8824A] dark:text-[#C29B61]" />
                  <div>
                    <dt className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#6B5E54] dark:text-[#C8BEB3]">
                      Business Hours
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#1F1A17] dark:text-[#F7F4EF]">
                      {BUSINESS_INFO.hours}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Full-Width Edge-to-Edge Responsive Google Map */}
            <div className="relative h-[300px] w-full overflow-hidden rounded-xl border border-[#4A3426]/18 bg-[#2A201B] shadow-inner dark:border-[#C29B61]/20 sm:h-[340px] lg:h-[360px]">
              <iframe
                title="Home View Showroom Location — Shop R, 209, Sector 5-L, Karachi"
                src={BUSINESS_INFO.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 block h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
