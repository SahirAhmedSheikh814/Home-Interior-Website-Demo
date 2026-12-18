"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Services } from "./Services";
import { Portfolio } from "./Portfolio";
import { Estimator } from "./Estimator";
import { Process } from "./Process";
import { Testimonials } from "./Testimonials";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { FloatingWidgets } from "./FloatingWidgets";
import { PagePreloader } from "./PagePreloader";
import {
  ESTIMATOR_SERVICES,
  type EstimatorServiceKey,
} from "@/lib/pricing";

function isValidEstimatorService(
  val: string | null
): val is EstimatorServiceKey {
  return (
    val !== null &&
    ESTIMATOR_SERVICES.includes(val as EstimatorServiceKey)
  );
}

function ServiceQuerySync({
  onSync,
}: {
  onSync: (service: EstimatorServiceKey) => void;
}) {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");

  useEffect(() => {
    if (isValidEstimatorService(serviceParam)) {
      const id = window.setTimeout(() => onSync(serviceParam), 0);
      return () => window.clearTimeout(id);
    }
  }, [serviceParam, onSync]);

  return null;
}

export function HomeViewExperience() {
  const [selectedService, setSelectedService] =
    useState<EstimatorServiceKey>("Korean Wallpapers");
  const [selectionEpoch, setSelectionEpoch] = useState(0);

  function handleSelectServiceFromCard(service: EstimatorServiceKey) {
    setSelectedService(service);
    setSelectionEpoch((prev) => prev + 1);
    const el = document.getElementById("estimator");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F4EF] transition-colors duration-300 dark:bg-[#1C1613]">
      <Suspense fallback={null}>
        <ServiceQuerySync onSync={setSelectedService} />
      </Suspense>
      <PagePreloader />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services onSelectService={handleSelectServiceFromCard} />
        <Portfolio />
        <Estimator
          service={selectedService}
          onServiceChange={setSelectedService}
          resetKey={selectionEpoch}
        />
        <Process />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWidgets />
    </div>
  );
}
