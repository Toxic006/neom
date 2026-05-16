import { Award, ShieldCheck, Sparkles, Headset, Layers, Rocket, CheckCircle2 } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Industry Expertise",
    desc: "21+ years of collective experience delivering enterprise AV and collaboration projects across India.",
    stat: "21+",
    statLabel: "Years Experience",
  },
  {
    icon: Headset,
    title: "Reliable Support",
    desc: "Dedicated post-deployment support, training, and lifecycle services — we stay with you beyond go-live.",
    stat: "24/7",
    statLabel: "Support Coverage",
  },
  {
    icon: Rocket,
    title: "Future-Ready Technology",
    desc: "AI-powered conferencing, intelligent automation, and next-gen collaboration platforms built for what's next.",
    stat: "AI",
    statLabel: "Powered Solutions",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-Grade Security",
    desc: "Secure-by-design surveillance, networking, and access systems that protect people, data, and operations.",
    stat: "100%",
    statLabel: "Secure by Design",
  },
  {
    icon: Layers,
    title: "Single-Partner Ownership",
    desc: "Design, integration, installation, and maintenance — one accountable team across the full stack.",
    stat: "1",
    statLabel: "Accountable Partner",
  },
  {
    icon: Sparkles,
    title: "Premium Brand Portfolio",
    desc: "Trusted distribution partnerships with leading global AV and collaboration technology brands.",
    stat: "50+",
    statLabel: "Global Brands",
  },
];

const trustPoints = [
  "ISO-aligned project execution",
  "Pan-India deployment capability",
  "Certified solution architects",
  "OEM-backed warranties",
];

export function WhyChoose() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      {/* Dark premium background */}
      <div className="absolute inset-0 bg-primary" />
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-[0.08]" />
      <div className="pointer-events-none absolute -top-40 -left-20 h-96 w-96 rounded-full bg-sky-brand/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-cyan-brand/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-brand backdrop-blur">
            <Sparkles className="h-3 w-3" />
            Why Choose Neom
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            The enterprise technology partner{" "}
            <span className="bg-gradient-to-r from-cyan-brand to-white bg-clip-text text-transparent">
              leaders trust
            </span>
          </h2>
          <p className="mt-4 text-base text-white/70 sm:text-lg">
            Six reasons corporates, government bodies, and institutions choose Neom
            Distribution as their long-term technology partner.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-cyan-brand/50 hover:bg-white/[0.07]"
            >
              {/* Hover glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-44 w-44 rounded-full bg-cyan-brand/30 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-brand to-sky-brand shadow-glow">
                  <r.icon className="h-5 w-5 text-white" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-white sm:text-3xl">{r.stat}</div>
                  <div className="text-[10px] font-medium uppercase tracking-wider text-white/50">
                    {r.statLabel}
                  </div>
                </div>
              </div>

              <h3 className="relative mt-5 text-lg font-bold text-white">{r.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-white/70">{r.desc}</p>

              <div className="relative mt-5 h-[2px] w-12 bg-gradient-to-r from-cyan-brand to-transparent transition-all duration-500 group-hover:w-24" />
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:mt-16">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trustPoints.map((point) => (
              <div key={point} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-brand" />
                <span className="text-sm font-medium text-white/85">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
