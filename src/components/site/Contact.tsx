import { useState } from "react";
import { Mail, MapPin, Phone, Send, Clock, CheckCircle2, Loader2 } from "lucide-react";

const FORM_ENDPOINT = "https://formsubmit.co/ajax/sales@neomdistribution.com";

type Status = "idle" | "sending" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      phone: String(data.get("phone") || ""),
      interest: String(data.get("interest") || ""),
      message: String(data.get("message") || ""),
      _subject: `New enquiry from ${String(data.get("name") || "website")}`,
      _template: "table",
      _captcha: "false",
    };

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed to send. Please try again or email us directly.");
      setStatus("success");
      form.reset();
    } catch (err) {
      // Fallback: open user's mail client so the enquiry isn't lost
      const subject = encodeURIComponent(payload._subject);
      const body = encodeURIComponent(
        `Name: ${payload.name}\nEmail: ${payload.email}\nCompany: ${payload.company}\nPhone: ${payload.phone}\nInterested In: ${payload.interest}\n\n${payload.message}`,
      );
      window.location.href = `mailto:sales@neomdistribution.com?subject=${subject}&body=${body}`;
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Could not send enquiry.");
    }
  };

  return (
    <section id="contact" className="relative bg-soft-gradient py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-brand">
            Get In Touch
          </span>
          <h2 className="mt-3 text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            Let's build your <span className="text-brand-gradient">next-gen workspace</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Talk to our enterprise team about your AV, collaboration, surveillance, or
            networking project — we'll respond within one business day.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            {[
              { icon: Mail, label: "Email", value: "sales@neomdistribution.com", href: "mailto:sales@neomdistribution.com" },
              { icon: Phone, label: "Phone", value: "+91 89788 28054 · +91 85000 81618", href: "tel:+918978828054" },
              { icon: MapPin, label: "Office", value: "Hyderabad, India", href: "#" },
              { icon: Clock, label: "Business Hours", value: "Mon – Sat · 9:30 AM to 7:00 PM IST", href: "#" },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="glass group block rounded-2xl p-5 shadow-card transition hover:-translate-y-1 hover:shadow-elegant"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-glow">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {c.label}
                    </div>
                    <div className="mt-1 break-words text-sm font-semibold text-primary group-hover:text-sky-brand">
                      {c.value}
                    </div>
                  </div>
                </div>
              </a>
            ))}

            <div className="overflow-hidden rounded-2xl border border-border shadow-card">
              <iframe
                title="Neom Distribution Hyderabad"
                src="https://www.google.com/maps?q=Hyderabad,India&output=embed"
                width="100%"
                height="220"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full"
              />
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="glass rounded-3xl p-6 shadow-elegant sm:p-8 lg:col-span-3"
          >
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-gradient text-white shadow-glow">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-primary">Enquiry sent successfully</h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Thank you for reaching out to Neom Distribution. Our enterprise team will get back to you within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-primary transition hover:shadow-card"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field name="name" label="Full Name" placeholder="Your name" required />
                  <Field name="email" type="email" label="Work Email" placeholder="you@company.com" required />
                  <Field name="company" label="Company" placeholder="Company name" />
                  <Field name="phone" label="Phone" placeholder="+91" />
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Interested In
                    </label>
                    <select
                      name="interest"
                      defaultValue="Audio Video Integration"
                      className="w-full rounded-xl border border-border bg-white/70 px-4 py-3 text-sm text-foreground outline-none transition focus:border-sky-brand focus:ring-2 focus:ring-sky-brand/20"
                    >
                      <option>Audio Video Integration</option>
                      <option>Video Conferencing</option>
                      <option>Surveillance Solutions</option>
                      <option>Networking Solutions</option>
                      <option>Office Automation</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Project Details
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us about your project, scope, and timeline..."
                      className="w-full rounded-xl border border-border bg-white/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-sky-brand focus:ring-2 focus:ring-sky-brand/20"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-elegant transition hover:scale-[1.01] hover:shadow-glow disabled:opacity-70 sm:w-auto"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending enquiry…
                    </>
                  ) : (
                    <>
                      Send Enquiry <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
                {status === "error" && (
                  <p className="mt-3 text-xs text-destructive">
                    {errorMsg || "Could not send. Opened your mail app as a fallback."}
                  </p>
                )}
                <p className="mt-3 text-xs text-muted-foreground">
                  Enquiries are delivered directly to{" "}
                  <span className="font-semibold text-primary">sales@neomdistribution.com</span>.
                </p>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  name, label, type = "text", placeholder, required, className = "",
}: {
  name: string; label: string; type?: string; placeholder?: string; required?: boolean; className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-white/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-sky-brand focus:ring-2 focus:ring-sky-brand/20"
      />
    </div>
  );
}
