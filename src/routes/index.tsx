import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Products } from "@/components/site/Products";
import { Services } from "@/components/site/Services";
import { WhyChoose } from "@/components/site/WhyChoose";
import { CTABanner } from "@/components/site/CTABanner";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Neom Distribution — Enterprise Audio Video & Collaboration Solutions" },
      {
        name: "description",
        content:
          "Hyderabad-based enterprise distributor of Audio Video, Conferencing, Surveillance, and Networking solutions. Simplify your business with next-generation collaboration technology.",
      },
      { property: "og:title", content: "Neom Distribution — Enterprise AV & Collaboration" },
      { property: "og:description", content: "Next-generation conferencing, surveillance, networking and collaboration technology for the modern enterprise." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <Services />
        <WhyChoose />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
