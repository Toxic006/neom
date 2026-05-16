import { Check, ArrowRight } from "lucide-react";
import c1612 from "@/assets/product-c1612.jpg";
import c1630 from "@/assets/product-c1630.jpg";
import c5305 from "@/assets/product-c5305.jpg";
import cm500 from "@/assets/product-cm500.jpg";

const products = [
  {
    img: c1612,
    title: "Rapoo C1612",
    subtitle: "Full HD PTZ Conference Camera",
    desc: "Professional 1080p PTZ camera with 12x optical zoom and silent operation — perfect for medium and large conference rooms.",
    features: ["1080p Full HD", "12x Optical Zoom", "PTZ Control", "USB Plug & Play"],
  },
  {
    img: c1630,
    title: "Rapoo C1630",
    subtitle: "Intelligent PTZ AI Camera",
    desc: "AI-powered tracking PTZ camera with auto-framing and speaker detection for immersive hybrid meetings.",
    features: ["AI Auto Tracking", "Speaker Detect", "Smart Framing", "Low Light Performance"],
  },
  {
    img: c5305,
    title: "Rapoo C5305",
    subtitle: "4K All-in-One Conference Camera",
    desc: "All-in-one 4K Ultra HD video bar with integrated microphone array and speaker for huddle to large rooms.",
    features: ["4K Ultra HD", "Built-in Mic Array", "Noise Cancellation", "Plug & Play"],
  },
  {
    img: cm500,
    title: "Rapoo CM500",
    subtitle: "Omnidirectional Speakerphone",
    desc: "Premium omnidirectional speakerphone with voice tracking and AI noise reduction for crystal-clear audio.",
    features: ["360° Voice Pickup", "AI Noise Reduction", "Echo Cancellation", "USB & Bluetooth"],
  },
];

export function Products() {
  return (
    <section id="products" className="relative bg-soft-gradient py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-brand">
              Featured Products
            </span>
            <h2 className="mt-3 text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
              Built for <span className="text-brand-gradient">enterprise collaboration</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Premium AV devices engineered for modern conference rooms, hybrid teams,
              and immersive collaboration.
            </p>
          </div>
          <a
            href="#contact"
            className="group hidden items-center gap-2 text-sm font-semibold text-primary hover:text-sky-brand lg:inline-flex"
          >
            Request full catalogue
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <article
              key={p.title}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-cyan-brand/50 hover:shadow-elegant"
            >
              <div className="relative aspect-square overflow-hidden bg-soft-gradient">
                <div className="absolute inset-0 bg-brand-gradient opacity-0 transition-opacity duration-500 group-hover:opacity-10" />
                <img
                  src={p.img}
                  alt={p.title}
                  width={800}
                  height={800}
                  loading="lazy"
                  className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-brand">
                  {p.subtitle}
                </div>
                <h3 className="mt-2 text-lg font-bold text-primary">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <ul className="mt-5 space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-foreground/80">
                      <Check className="h-3.5 w-3.5 text-cyan-brand" strokeWidth={3} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="group/btn mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition hover:text-sky-brand"
                >
                  Learn More
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
