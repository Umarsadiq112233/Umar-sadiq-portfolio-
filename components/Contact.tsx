"use client";
import { useState, type FormEvent } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { profile, emailJs } from "@/lib-data/data";
import Reveal from "./Reveal";
import SocialLinks from "./SocialLinks";
import BrandIcon from "./BrandIcon";
import SectionHeading from "./SectionHeading";

const field = "glass glass-flat w-full rounded-3xl px-5 py-3.5 text-[#2a2e35] placeholder:text-[#8a919c] outline-none transition-shadow duration-300 focus:shadow-[0_0_0_3px_rgba(255,255,255,0.95),0_0_32px_rgba(255,255,255,0.95)]";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const message = String(fd.get("message") || "").trim();
    if (!name || !email || !message) { setStatus("error"); setError("Please fill in all fields"); return; }
    setStatus("sending");
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: emailJs.serviceId,
          template_id: emailJs.templateId,
          user_id: emailJs.publicKey,
          template_params: { from_name: name, from_email: email, message, reply_to: email },
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Failed to send message");
    }
  }

  const info = [
    { I: Mail, l: "Email", v: profile.email, h: `mailto:${profile.email}` },
    { I: Phone, l: "Phone", v: profile.phone, h: `tel:${profile.phone}` },
    { I: MapPin, l: "Location", v: profile.location },
    { I: null, l: "WhatsApp", v: profile.whatsappDisplay, h: profile.whatsapp },
  ];

  return (
    <section id="contact" className="w-full px-[clamp(1rem,4vw,4rem)] py-24">
      <SectionHeading eyebrow="Contact" title="Get in touch" />
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="glass rounded-[2rem] p-8">
            <h3 className="text-2xl font-bold">Let&apos;s talk about your project</h3>
            <p className="mt-3 text-[#565d69]">I&apos;m always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>
            <ul className="mt-6 space-y-3">
              {info.map(({ I, l, v, h }) => (
                <li key={l} className="flex items-center gap-4">
                  <span className="glass glass-flat grid h-12 w-12 shrink-0 place-items-center rounded-full">{I ? <I className="h-5 w-5" /> : <BrandIcon name="WhatsApp" className="h-5 w-5" />}</span>
                  <span className="min-w-0">
                    <span className="block text-xs text-[#565d69]">{l}</span>
                    {h ? <a href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="block truncate font-semibold">{v}</a> : <span className="block font-semibold">{v}</span>}
                  </span>
                </li>
              ))}
            </ul>
            <SocialLinks className="mt-6" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="glass relative space-y-4 rounded-[2rem] p-8" noValidate>
            <AnimatePresence>
              {status === "ok" && (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10 grid place-items-center rounded-[2rem] bg-white/70 backdrop-blur-md"
                >
                  <div className="text-center">
                    <svg viewBox="0 0 52 52" className="mx-auto h-20 w-20" aria-hidden>
                      <motion.circle cx="26" cy="26" r="23" fill="none" stroke="#565d69" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                      <motion.path d="M15 27 l8 8 l15 -16" fill="none" stroke="#2a2e35" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.5 }} />
                    </svg>
                    <p className="mt-3 text-lg font-bold">Message sent successfully!</p>
                    <button type="button" onClick={() => setStatus("idle")} className="btn glass glass-hover mt-4 !py-2 text-sm">Send another</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <label className="sr-only" htmlFor="name">Name</label>
            <input id="name" name="name" placeholder="Enter your name" className={field} autoComplete="name" />
            <label className="sr-only" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="Enter your email" className={field} autoComplete="email" />
            <label className="sr-only" htmlFor="message">Message</label>
            <textarea id="message" name="message" rows={5} placeholder="Enter your message" className={field} />
            <button type="submit" disabled={status === "sending"} className="btn btn-strong glass glass-hover w-full justify-center disabled:opacity-60">
              <Send className="h-4 w-4" /> {status === "sending" ? "Sending..." : "Send Message"}
            </button>
            <p role="status" className="min-h-5 text-center text-sm text-[#3b4048]">
                            {status === "error" && `Error: ${error}`}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
