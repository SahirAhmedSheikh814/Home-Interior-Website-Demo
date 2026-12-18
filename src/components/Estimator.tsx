"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Calculator,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import {
  ESTIMATOR_SERVICES,
  ESTIMATOR_SPACES,
  ESTIMATOR_TIERS,
  calculateEstimate,
  formatPKR,
  type EstimatorServiceKey,
  type EstimatorSpaceType,
  type EstimatorTier,
} from "@/lib/pricing";

interface EstimatorProps {
  service: EstimatorServiceKey;
  onServiceChange: (service: EstimatorServiceKey) => void;
  resetKey: number;
}

interface LockedResult {
  referenceId: string;
  estimateMin: number;
  estimateMax: number;
  timeline: string;
  whatsappUrl: string;
}

export function Estimator({
  service,
  onServiceChange,
  resetKey,
}: EstimatorProps) {
  const [spaceType, setSpaceType] =
    useState<EstimatorSpaceType>("Living Room");
  const [areaSqFt, setAreaSqFt] = useState<number>(350);
  const [tier, setTier] = useState<EstimatorTier>("Signature Bespoke");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lockedState, setLockedState] = useState<{
    epoch: number;
    result: LockedResult;
  } | null>(null);

  const lockedResult =
    lockedState && lockedState.epoch === resetKey ? lockedState.result : null;

  const liveCalc = useMemo(
    () => calculateEstimate({ service, spaceType, areaSqFt, tier }),
    [service, spaceType, areaSqFt, tier]
  );

  async function handleLockEstimate(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service,
          spaceType,
          areaSqFt,
          tier,
          name,
          phone,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(
          data.error || "Please check your name and phone number and try again."
        );
      } else {
        setLockedState({
          epoch: resetKey,
          result: {
            referenceId: data.referenceId,
            estimateMin: data.estimateMin,
            estimateMax: data.estimateMax,
            timeline: data.timeline,
            whatsappUrl: data.whatsappUrl,
          },
        });
      }
    } catch {
      setErrorMsg(
        "Network error locking estimate. Please try again or WhatsApp us on 0300 9090400."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="estimator"
      className="relative overflow-hidden bg-[#1C1613] py-20 text-[#F7F4EF] dark:border-y dark:border-[#C29B61]/18 sm:py-28"
    >
      {/* Subtle architectural brass glow */}
      <div
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#C29B61]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[#C29B61]">
            <Calculator className="h-3.5 w-3.5" />
            <span>Interactive Cost Estimator</span>
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#F7F4EF] sm:text-4xl lg:text-5xl">
            Plan Your Space With{" "}
            <span className="italic text-[#C29B61]">Transparent</span> PKR
            Guidance.
          </h2>
          <p className="mt-4 font-sans text-sm leading-relaxed text-[#F7F4EF]/75 sm:text-base">
            Configure your service, room size, and finish tier for an instant
            estimate—then lock it to schedule a complimentary measurement visit
            anywhere in Karachi.
          </p>
        </div>

        {/* Main 2-Column Estimator Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Configuration Steps */}
          <div className="space-y-8 rounded-2xl border border-[#C29B61]/22 bg-[#251D19] p-6 sm:p-8 lg:col-span-7">
            {/* Step 1: Service */}
            <div>
              <div className="flex items-center justify-between">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#C29B61]">
                  Step 01 — Select Service
                </span>
              </div>
              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {ESTIMATOR_SERVICES.map((item) => {
                  const active = service === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        onServiceChange(item);
                        setLockedState(null);
                      }}
                      className={`rounded-xl border px-4 py-3 text-left font-sans text-xs font-medium transition-all duration-200 ${
                        active
                          ? "border-[#C29B61] bg-[#C29B61] text-[#1C1613] shadow-sm"
                          : "border-[#C29B61]/22 bg-[#1C1613]/60 text-[#F7F4EF]/85 hover:border-[#C29B61]/60"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Space Type */}
            <div>
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#C29B61]">
                Step 02 — Select Space Type
              </span>
              <div className="mt-3.5 flex flex-wrap gap-2.5">
                {ESTIMATOR_SPACES.map((space) => {
                  const active = spaceType === space;
                  return (
                    <button
                      key={space}
                      type="button"
                      onClick={() => {
                        setSpaceType(space);
                        setLockedState(null);
                      }}
                      className={`rounded-full border px-4 py-2 font-sans text-xs font-medium transition-all duration-200 ${
                        active
                          ? "border-[#C29B61] bg-[#C29B61] text-[#1C1613]"
                          : "border-[#C29B61]/22 bg-[#1C1613]/60 text-[#F7F4EF]/80 hover:border-[#C29B61]/60"
                      }`}
                    >
                      {space}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Area Slider & Finish Tier */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#C29B61]">
                    Step 03 — Approximate Area &amp; Finish Tier
                  </span>
                  <span className="rounded-full border border-[#C29B61]/40 bg-[#1C1613] px-3 py-1 font-sans text-xs font-semibold text-[#E6D5B8]">
                    {areaSqFt >= 3000
                      ? "3,000+ sq. ft."
                      : `${areaSqFt.toLocaleString("en-PK")} sq. ft.`}
                  </span>
                </div>

                <div className="mt-4">
                  <input
                    type="range"
                    min={100}
                    max={3000}
                    step={50}
                    value={areaSqFt}
                    aria-label="Approximate area in square feet"
                    onChange={(e) => {
                      setAreaSqFt(Number(e.target.value));
                      setLockedState(null);
                    }}
                    className="hv-slider"
                  />
                  <div className="mt-2 flex justify-between font-sans text-[11px] text-[#F7F4EF]/55">
                    <span>100 sq. ft.</span>
                    <span>1,000 sq. ft.</span>
                    <span>2,000 sq. ft.</span>
                    <span>3,000+ sq. ft.</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {ESTIMATOR_TIERS.map((t) => {
                  const active = tier === t.name;
                  return (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => {
                        setTier(t.name);
                        setLockedState(null);
                      }}
                      className={`rounded-xl border p-3.5 text-left transition-all duration-200 ${
                        active
                          ? "border-[#C29B61] bg-[#C29B61]/15 shadow-[inset_0_0_0_1px_rgba(194,155,97,0.4)]"
                          : "border-[#C29B61]/20 bg-[#1C1613]/50 hover:border-[#C29B61]/50"
                      }`}
                    >
                      <p className="font-serif text-base font-semibold text-[#F7F4EF]">
                        {t.name}
                      </p>
                      <p className="mt-1 font-sans text-[11px] leading-snug text-[#F7F4EF]/65">
                        {t.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Summary & Lock Estimate Form */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#C29B61]/35 bg-gradient-to-b from-[#2B211C] to-[#1C1613] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-[#C29B61]/20 pb-4">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C29B61]">
                  Approximate Estimate
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C29B61]/15 px-3 py-1 font-sans text-[11px] font-medium text-[#E6D5B8]">
                  <Clock className="h-3 w-3 text-[#C29B61]" />
                  <span>{liveCalc.timeline}</span>
                </span>
              </div>

              <div className="mt-5">
                <p className="font-serif text-3xl font-semibold tracking-tight text-[#F7F4EF] sm:text-4xl">
                  {formatPKR(liveCalc.estimateMin)}
                  <span className="mx-2 font-normal text-[#C29B61]">–</span>
                  {formatPKR(liveCalc.estimateMax)}
                </p>
                <p className="mt-2 font-sans text-xs text-[#F7F4EF]/65">
                  Approximate turnkey estimate for{" "}
                  <span className="text-[#E6D5B8]">{service}</span> ({spaceType},{" "}
                  {areaSqFt >= 3000 ? "3,000+" : areaSqFt} sq. ft., {tier}).
                  Final quote confirmed after free site measurement.
                </p>
              </div>

              {/* Included Perks */}
              <ul className="mt-6 space-y-2.5 border-y border-[#C29B61]/20 py-5">
                {liveCalc.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-2.5 font-sans text-xs text-[#F7F4EF]/85"
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C29B61]" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Lock Form or Confirmation State */}
            {!lockedResult ? (
              <form onSubmit={handleLockEstimate} className="mt-6 space-y-3.5">
                <div>
                  <label
                    htmlFor="est-name"
                    className="mb-1.5 block font-sans text-[11px] font-medium uppercase tracking-wider text-[#E6D5B8]"
                  >
                    Your Name
                  </label>
                  <input
                    id="est-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Saad Ahmed"
                    className="w-full rounded-xl border border-[#C29B61]/25 bg-[#1C1613]/80 px-4 py-3 font-sans text-sm text-[#F7F4EF] placeholder-[#F7F4EF]/35 focus:border-[#C29B61] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="est-phone"
                    className="mb-1.5 block font-sans text-[11px] font-medium uppercase tracking-wider text-[#E6D5B8]"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="est-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 0300 1234567"
                    className="w-full rounded-xl border border-[#C29B61]/25 bg-[#1C1613]/80 px-4 py-3 font-sans text-sm text-[#F7F4EF] placeholder-[#F7F4EF]/35 focus:border-[#C29B61] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-400/30 bg-red-950/40 px-3 py-2 font-sans text-xs text-red-200"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C29B61] px-6 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1613] transition-all duration-200 hover:bg-[#A8824A] hover:text-[#F7F4EF] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Locking Estimate...</span>
                    </>
                  ) : (
                    <span>Lock Estimate &amp; Request Callback</span>
                  )}
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-xl border border-[#C29B61]/50 bg-[#1C1613]/90 p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#C29B61]" />
                  <div>
                    <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[#C29B61]">
                      Estimate Locked — {lockedResult.referenceId}
                    </p>
                    <p className="mt-1.5 font-sans text-sm text-[#F7F4EF]/90">
                      Confirmed Range:{" "}
                      <strong className="text-[#E6D5B8]">
                        {formatPKR(lockedResult.estimateMin)} –{" "}
                        {formatPKR(lockedResult.estimateMax)}
                      </strong>{" "}
                      ({lockedResult.timeline}).
                    </p>
                  </div>
                </div>

                <a
                  href={lockedResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:bg-[#1ebe5d]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send This Estimate on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => setLockedState(null)}
                  className="mt-3 w-full text-center font-sans text-xs text-[#F7F4EF]/60 underline-offset-4 hover:text-[#C29B61] hover:underline"
                >
                  Recalculate Another Space
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
