import { ArrowRight, PhoneCall } from "lucide-react";

export function CTABanner() {
  return (
    <section className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-6 py-16 shadow-elegant sm:px-12 sm:py-20">
        <div className="grid-pattern pointer-events-none absolute inset-0 opacity-20" />
        <div className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 rounded-full bg-cyan-brand/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-sky-brand/30 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur">
              Ready When You Are
            </span>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Transform Your Business Communication Infrastructure
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75">
              Partner with Neom Distribution to design, deploy, and scale future-ready
              AV and collaboration solutions across your organization.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-2 lg:justify-end">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-primary shadow-elegant transition hover:scale-[1.02]"
            >
              Contact Our Team
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="tel:+918978828054"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              <PhoneCall className="h-4 w-4" />
              +91 89788 28054
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
