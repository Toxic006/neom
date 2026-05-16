import { Linkedin, Mail, Phone, Twitter, Facebook, MapPin } from "lucide-react";
import logo from "@/assets/neom-logo.jpeg";

const quickLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Products", "#products"],
  ["Solutions", "#solutions"],
  ["Contact", "#contact"],
] as const;

const solutionLinks = [
  "Video Conferencing",
  "Audio Video Integration",
  "Surveillance Solutions",
  "Networking Solutions",
  "Office Automation",
  "Enterprise Collaboration",
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <img src={logo} alt="Neom Distribution" className="h-12 w-auto" />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Hyderabad-based enterprise technology distribution company delivering
            Audio Video, Collaboration, Surveillance, and Networking solutions for
            over two decades.
          </p>
          <div className="mt-5 flex gap-3">
            {[Linkedin, Twitter, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-primary transition hover:bg-brand-gradient hover:text-white hover:shadow-glow"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary">Quick Links</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {quickLinks.map(([l, h]) => (
              <li key={l}>
                <a href={h} className="text-muted-foreground transition hover:text-sky-brand">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary">Solutions</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {solutionLinks.map((s) => (
              <li key={s}>
                <a href="#solutions" className="text-muted-foreground transition hover:text-sky-brand">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-brand" />
              <a href="mailto:sales@neomdistribution.com" className="break-all hover:text-sky-brand">
                sales@neomdistribution.com
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-brand" />
              <span>+91 89788 28054<br />+91 85000 81618</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-brand" />
              <span>Hyderabad, India</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Neom Distribution Pvt Ltd. All rights reserved.</p>
          <p className="text-primary/80">Simplify Your Business.</p>
        </div>
      </div>
    </footer>
  );
}
