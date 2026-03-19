"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemStatement from "@/components/ProblemStatement";
import FeaturesGrid from "@/components/FeaturesGrid";
import HowItWorks from "@/components/HowItWorks";
import ValueProps from "@/components/ValueProps";
import Pricing from "@/components/Pricing";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"parents" | "schools">("parents");

  return (
    <>
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <main>
        <div
          key={activeTab}
          className="animate-fade-in"
        >
          <Hero tab={activeTab} />
          <ProblemStatement tab={activeTab} />
          <FeaturesGrid tab={activeTab} />

          {activeTab === "parents" ? (
            <HowItWorks />
          ) : (
            <ValueProps />
          )}

          <Pricing tab={activeTab} />
          <CTASection tab={activeTab} />
        </div>
      </main>

      <Footer />
    </>
  );
}
