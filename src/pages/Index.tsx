import { useEffect } from "react";
import SiteHeader from "@/components/site/SiteHeader";
import Hero from "@/components/site/Hero";
import Ticker from "@/components/site/Ticker";
import Work from "@/components/site/Work";
import Trajectory from "@/components/site/Trajectory";
import About from "@/components/site/About";
import Contact from "@/components/site/Contact";
import SiteFooter from "@/components/site/SiteFooter";

export default function Index() {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;

    const target = document.getElementById(hash);
    if (!target) return;

    const frame = window.requestAnimationFrame(() => {
      target.scrollIntoView({ block: "start" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="paper-grain min-h-screen overflow-x-clip bg-paper text-ink">
      <a href="#contenido" className="skip-link">
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="contenido">
        <Hero />
        <Ticker />
        <Work />
        <Trajectory />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
