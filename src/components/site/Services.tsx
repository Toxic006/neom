import {
  Video, Headphones, Building, ShieldCheck, Network, Users, Settings, Lightbulb, ArrowRight, Sparkles,
} from "lucide-react";

const services = [
  {
    icon: Video,
    title: "Video Conferencing",
    desc: "End-to-end VC platforms for huddle rooms to global boardrooms.",
    value: "Unified meetings across distributed teams with zero friction.",
    tag: "Most Requested",
  },
  {
    icon: Headphones,
    title: "Audio Video Integration",
    desc: "Seamless AV system design, integration, and deployment.",
    value: "Single-partner ownership from blueprint to operational handover.",
  },
  {
    icon: Building,
    title: "Office Automation",
    desc: "Smart automation for modern workplaces and facilities.",
    value: "Reduce overhead with intelligent room, lighting, and access control.",
  },
  {
    icon: ShieldCheck,
    title: "Surveillance Solutions",
    desc: "Enterprise IP CCTV, access control & monitoring systems.",
    value: "Protect people, assets, and data with 24/7 visibility.",
  },
  {
    icon: Network,
    title: "Networking Solutions",
    desc: "Enterprise-grade voice, video & data connectivity.",
    value: "Resilient, scalable infrastructure for mission-critical operations.",
  },
  {
    icon: Users,
    title: "Enterprise Collaboration",
    desc: "Unified tools for hybrid teams to work as one.",
    value: "Boost productivity with frictionless cross-team collaboration.",
  },
  {
    icon: Settings,
    title: "System Integration",
    desc: "Cohesive multi-vendor integration with single ownership.",
    value: "One accountable partner across the entire technology stack.",
  },
  {
    icon: Lightbulb,
    title: "Technical Consulting",
    desc: "Advisory, design, training & lifecycle support.",
    value: "Expert guidance from strategy through long-term optimization.",
  },
];

export function Services() {
  return (
    <section id="solutions" className="relative overflow-hidden py-20 sm:py-28">
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-soft-gradient" />
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-brand/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-sky-brand/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-brand/30 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-brand shadow-card backdrop-blur">
            <Sparkles className="h-3 w-3" />
            Our Solutions
          </span>
          <h2 className="mt-4 text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            End-to-end <span className="text-brand-gradient">enterprise technology</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground sm:text-lg">
            From concept and design to installation, training, and lifecycle support —
            a single accountable partner for your enterprise technology.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-6 shadow-card backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-cyan-brand/50 hover:shadow-elegant"
            >
              {/* Gradient top border on hover */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-brand-gradient opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              {/* Corner glow */}
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-gradient opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-30" />

              {/* Number badge */}
              <div className="absolute right-5 top-5 text-[11px] font-bold tracking-widest text-muted-foreground/40">
                0{i + 1}
              </div>

              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient shadow-glow transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                <s.icon className="h-6 w-6 text-white" />
              </div>

              <h3 className="relative mt-5 text-lg font-bold text-primary">{s.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>

              <div className="relative mt-5 rounded-xl bg-soft-gradient p-3 ring-1 ring-border/60">
                <div className="text-[10px] font-bold uppercase tracking-wider text-sky-brand">
                  Business value
                </div>
                <p className="mt-1 text-xs leading-relaxed text-foreground/75">{s.value}</p>
              </div>

              <a
                href="#contact"
                className="group/btn relative mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition hover:text-sky-brand"
              >
                Discuss this solution
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
