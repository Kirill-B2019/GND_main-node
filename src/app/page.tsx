"use client";

import { useEffect } from "react";
import { useLangStore } from "@/lib/lang-store";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Pillars } from "@/components/landing/pillars";
import { Specs } from "@/components/landing/specs";
import { Tokenomics } from "@/components/landing/tokenomics";
import { Mining } from "@/components/landing/mining";
import { Ai } from "@/components/landing/ai";
import { Sharding } from "@/components/landing/sharding";
import { Bridges } from "@/components/landing/bridges";
import { Architecture } from "@/components/landing/architecture";
import { Roadmap } from "@/components/landing/roadmap";
import { Ecosystem } from "@/components/landing/ecosystem";
import { Cta } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";

function Divider() {
  return <div className="divider-glow mx-auto max-w-5xl" aria-hidden />;
}

export default function Home() {
  const initLang = useLangStore((s) => s.init);

  useEffect(() => {
    initLang();
  }, [initLang]);

  return (
    <div className="grid-bg flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Hero />
        <Pillars />
        <Divider />
        <Specs />
        <Divider />
        <Tokenomics />
        <Divider />
        <Mining />
        <Divider />
        <Ai />
        <Divider />
        <Sharding />
        <Divider />
        <Bridges />
        <Divider />
        <Architecture />
        <Divider />
        <Roadmap />
        <Divider />
        <Ecosystem />
        <Divider />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
