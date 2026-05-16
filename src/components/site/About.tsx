import { Award, Building2, Cpu, Users, Target, Compass } from "lucide-react";
import aboutImg from "@/assets/about-enterprise-av.jpg";

const stats = [
  { icon: Award, value: "21+", label: "Years Experience" },
  { icon: Cpu, value: "100+", label: "Enterprise AV Solutions" },
  { icon: Building2, value: "Gov & Corp", label: "Trusted Clients" },
  { icon: Users, value: "Future", label: "Ready Technology" },
];

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    desc: "Deliver future-ready AV and collaboration technology that simplifies how enterprises communicate, collaborate, and grow.",
  },
  {
    icon: Compass,
    title: "Our Vision",
    desc: "To be India's preferred enterprise technology partner for new-future audio, video, and collaboration products.",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-brand">
              About Neom Distribution
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
              Simplifying business with{" "}
              <span className="text-brand-gradient">future-ready</span> technology
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              Neom Distribution Pvt Ltd is a Hyderabad-based enterprise technology
              company specializing in Audio Video System Integration, Office
              Automation, Acoustics, Surveillance, and Collaboration Technologies.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              With 21+ years of collective expertise, we partner with corporates,
              government, healthcare, and education to deliver end-to-end solutions —
              from technical design and project management to installation, training,
              and lifecycle support.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-border bg-card p-5 shadow-card"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft-gradient ring-1 ring-border">
                    <p.icon className="h-5 w-5 text-sky-brand" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-primary">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:sticky lg:top-28">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-soft-gradient blur-2xl" />
            <div className="overflow-hidden rounded-3xl border border-border shadow-elegant">
              <img
                src={aboutImg}
                alt="Modern enterprise boardroom with integrated audio video conferencing system"
                width={1536}
                height={1024}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="group rounded-2xl border border-border bg-card p-5 shadow-card transition hover:-translate-y-1 hover:border-cyan-brand/40 hover:shadow-elegant"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 text-xl font-bold text-primary sm:text-2xl">{s.value}</div>
                  <div className="text-xs text-muted-foreground sm:text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
