import { ArrowRight, CalendarCheck, ShieldCheck, Award, Cpu, Headphones } from "lucide-react";
import heroImg from "@/assets/hero-conference.jpg";

const trustBadges = [
  { icon: Award, label: "21+ Years Experience" },
  { icon: ShieldCheck, label: "Trusted Technology Partner" },
  { icon: Cpu, label: "Enterprise Solutions" },
  { icon: Headphones, label: "Audio Video Specialists" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="bg-hero relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -top-20 -right-20 h-[28rem] w-[28rem] rounded-full bg-cyan-brand/25 blur-3xl animate-blob" />
      <div
        className="pointer-events-none absolute top-40 -left-20 h-[28rem] w-[28rem] rounded-full bg-sky-brand/20 blur-3xl animate-blob"
        style={{ animationDelay: "-6s" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="animate-fade-up lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary shadow-card backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-brand" />
              Simplify Your Business
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-primary sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
              Future-Ready{" "}
              <span className="text-brand-gradient">Audio Video</span>{" "}
              & Collaboration Solutions
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Helping enterprises, corporates, healthcare, education, and
              government sectors simplify communication through advanced AV and
              collaboration technologies.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant transition hover:scale-[1.02] hover:shadow-glow"
              >
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-7 py-3.5 text-sm font-semibold text-primary backdrop-blur transition hover:bg-white hover:shadow-card"
              >
                <CalendarCheck className="h-4 w-4 text-sky-brand" />
                Book Consultation
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
              {trustBadges.map((b) => (
                <div
                  key={b.label}
                  className="inline-flex items-center gap-2 text-xs font-medium text-foreground/70"
                >
                  <b.icon className="h-4 w-4 text-sky-brand" />
                  {b.label}
                </div>
              ))}
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                { v: "21+", l: "Years of Expertise" },
                { v: "100+", l: "Enterprise Deployments" },
                { v: "24/7", l: "Dedicated Support" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-2xl font-bold text-primary sm:text-3xl">{s.v}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="relative animate-fade-up lg:col-span-5"
            style={{ animationDelay: "150ms" }}
          >
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-brand-gradient opacity-20 blur-2xl" />
            <div className="overflow-hidden rounded-3xl border border-white/60 bg-white/40 p-2 shadow-elegant backdrop-blur">
              <img
                src={heroImg}
                alt="Enterprise video conferencing room with Neom AV solutions"
                width={1536}
                height={1024}
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>

            <div className="glass absolute -bottom-6 -left-4 hidden rounded-2xl p-4 shadow-elegant sm:block animate-float">
              <div className="flex items-center gap-3">
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_2px_oklch(0.7_0.18_150)]" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Live Session
                  </div>
                  <div className="text-xs font-semibold text-primary">Conference Active</div>
                </div>
              </div>
            </div>

            <div
              className="glass absolute -top-4 -right-4 hidden rounded-2xl px-4 py-3 shadow-elegant sm:block animate-float"
              style={{ animationDelay: "-3s" }}
            >
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                AI Tracking
              </div>
              <div className="text-sm font-bold text-primary">4K Ultra HD</div>
            </div>

            <div
              className="glass absolute top-1/2 -right-6 hidden -translate-y-1/2 rounded-2xl px-4 py-3 shadow-elegant md:block animate-float"
              style={{ animationDelay: "-1.5s" }}
            >
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Noise Cancel
              </div>
              <div className="text-sm font-bold text-primary">AI Powered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
