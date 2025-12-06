"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Footer from "@/components/Footer";
import SweepButton from "@/components/SweepButton";

const GOLD = "#D4AF37";
const DARK_BLUE = "#0B1F4F";

function TierCard({
  title,
  price,
  bullets,
  featured = false,
  onSelect,
}: {
  title: string;
  price: string;
  bullets: string[];
  featured?: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 160, damping: 18 }}
      className={`relative rounded-3xl p-6 md:p-8 shadow-2xl border ${
        featured ? "border-[#D4AF37]/60" : "border-[#D4AF37]/20"
      } bg-black/60 backdrop-blur-md`}
    >
      {featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#D4AF37]/10 px-3 py-1 rounded-full text-sm font-semibold text-[#D4AF37]">
          Recommended
        </div>
      )}

      <h3 className="text-2xl font-serif font-extrabold mb-2">{title}</h3>
      <p className="text-4xl font-extrabold my-4" style={{ color: GOLD }}>
        {price}
      </p>

      <ul className="space-y-2 mb-6">
        {bullets.map((b, i) => (
          <li key={i} className="text-[#D4AF37]/80 text-lg flex items-start gap-3">
            <span className="inline-block w-2 h-2 mt-2 rounded-full bg-[#D4AF37]" />
            <span className="font-sans">{b}</span>
          </li>
        ))}
      </ul>

      <SweepButton onClick={onSelect}>Join {title}</SweepButton>
    </motion.div>
  );
}

export default function JoinPage() {
  const router = useRouter();
  const [navOpen, setNavOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", tier: "Hustler" });

  const navItems = [
    { label: "Home", href: "/home" },
    { label: "About", href: "#about" },
    { label: "Photography Hub", href: "#tiers" },
    { label: "Graphics & Design Hub", href: "#tiers" },
    { label: "Fashion & Design Hub", href: "#tiers" },
    { label: "Media Hub", href: "#tiers" },
    { label: "Mentorship Hub", href: "#tiers" },
    { label: "Contact", href: "#signup-form" },
  ];

  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "";
  }, [navOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess(null);

    try {
      await new Promise((r) => setTimeout(r, 900));
      setSuccess(`Thanks ${form.name || "Friend"} — we've saved your interest for ${form.tier}.`);
      setForm({ name: "", email: "", tier: "Hustler" });
    } catch {
      setSuccess("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main
      className="min-h-screen text-[#D4AF37] font-sans relative flex flex-col"
      style={{ backgroundColor: DARK_BLUE }}
    >
      {/* Gold shimmer overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-0"
        style={{ background: "radial-gradient(circle at 30% 40%, rgba(212,175,55,0.04), transparent 40%)" }}
        animate={{ opacity: [0.25, 0.45, 0.25] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />

      {/* TOP NAV */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-6 bg-black text-[#D4AF37]">
        <button
          aria-label="Open navigation menu"
          className="flex flex-col gap-1 w-8 h-6 justify-center items-center"
          onClick={() => setNavOpen(true)}
        >
          <span className="block w-8 h-0.5 bg-[#D4AF37] rounded" />
          <span className="block w-8 h-0.5 bg-[#D4AF37] rounded" />
          <span className="block w-8 h-0.5 bg-[#D4AF37] rounded" />
        </button>

        <button
          onClick={() => router.push("/login")}
          className="px-3 py-1 text-sm font-semibold border border-[#D4AF37] rounded hover:bg-[#D4AF37]/20"
        >
          Sign In / Log In
        </button>
      </div>

      {/* SIDE NAV PANEL */}
      {navOpen && (
        <motion.nav
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed top-0 left-0 bottom-0 w-64 bg-black z-50 p-8 flex flex-col"
        >
          <button
            aria-label="Close navigation menu"
            className="mb-6 text-[#D4AF37] font-bold self-end"
            onClick={() => setNavOpen(false)}
          >
            ✕
          </button>

          {navItems.map((item, i) => (
            <a
              key={i}
              href={item.href}
              onClick={() => setNavOpen(false)}
              className="relative group text-xl font-semibold py-3 text-[#D4AF37]/80 hover:text-[#D4AF37] transition-colors duration-300"
            >
              {item.label}
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </motion.nav>
      )}

      {/* HERO SECTION */}
      <section className="relative z-10 pt-24 pb-8 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-6">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-serif font-extrabold leading-tight mb-4">
              Join The Movement
            </h1>
            <p className="text-xl text-[#D4AF37]/80 mb-6 font-sans">
              Turn your hustle into a blueprint — skills, structure, network, and opportunities. Pick a tier, start learning, and build your empire.
            </p>

            <div className="flex gap-4 flex-wrap">
              <SweepButton onClick={() => document.getElementById("tiers")?.scrollIntoView({ behavior: "smooth" })}>
                Explore Tiers
              </SweepButton>
              <SweepButton
                onClick={() => document.getElementById("signup-form")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-black/10 text-[#D4AF37] border border-[#D4AF37]/30"
              >
                Quick Join
              </SweepButton>
            </div>
          </div>

          <div className="hidden md:block w-48 h-48 relative">
            <Image src="/images/home-logo-gold.png" alt="H.O.M.E Logo" fill className="object-contain" />
          </div>
        </div>
      </section>

      {/* TIERS SECTION */}
      <section id="tiers" className="relative z-10 px-6 lg:px-12 max-w-7xl mx-auto py-8">
        <h2 className="text-3xl font-serif font-extrabold mb-6">Choose your Tier</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Hustler", price: "KSh 0", bullets: ["Community chat", "2 free masterclasses", "Monthly challenges"] },
            { title: "Creator", price: "KSh 3,500 / mo", bullets: ["4 hubs access", "Full masterclass library", "Project reviews & templates"], featured: true },
            { title: "Empire", price: "KSh 14,000 / mo", bullets: ["1:1 mentorship", "Personal branding guide", "Priority collaborations"] },
          ].map((tier) => (
            <TierCard
              key={tier.title}
              title={tier.title}
              price={tier.price}
              bullets={tier.bullets}
              featured={tier.featured}
              onSelect={() => {
                setForm((s) => ({ ...s, tier: tier.title }));
                document.getElementById("signup-form")?.scrollIntoView({ behavior: "smooth" });
              }}
            />
          ))}
        </div>
      </section>

      {/* QUICK SIGNUP FORM */}
      <section id="signup-form" className="relative z-10 px-6 lg:px-12 max-w-3xl mx-auto py-12">
        <div className="bg-black/60 rounded-3xl p-8 border border-[#D4AF37]/30 shadow-lg">
          <h3 className="text-2xl font-serif mb-2">Quick Join</h3>
          <p className="text-[#D4AF37]/80 mb-6">
            Tell us your name and email — we’ll save your spot and send next steps.
          </p>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
            <label className="sr-only" htmlFor="name">Name</label>
            <input
              id="name"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
              className="bg-black/40 border border-[#D4AF37]/20 rounded-xl px-4 py-3 outline-none"
              required
            />

            <label className="sr-only" htmlFor="email">Email</label>
            <input
              id="email"
              placeholder="Email address"
              type="email"
              value={form.email}
              onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
              className="bg-black/40 border border-[#D4AF37]/20 rounded-xl px-4 py-3 outline-none"
              required
            />

            <label className="flex items-center gap-3 text-sm text-[#D4AF37]/80" htmlFor="tier">
              <span className="font-sans">Selected tier:</span>
              <select
                id="tier"
                value={form.tier}
                onChange={(e) => setForm((s) => ({ ...s, tier: e.target.value }))}
                className="bg-black/40 border border-[#D4AF37]/20 rounded-xl px-3 py-2"
              >
                <option>Hustler</option>
                <option>Creator</option>
                <option>Empire</option>
              </select>
            </label>

            <div className="flex items-center gap-3">
              <SweepButton type="submit" disabled={submitting}>
                {submitting ? "Saving..." : "Save my spot"}
              </SweepButton>

              <SweepButton
                type="button"
                onClick={() => {
                  setForm({ name: "", email: "", tier: "Hustler" });
                  setSuccess(null);
                }}
                className="bg-black/10 text-[#D4AF37] border border-[#D4AF37]/30"
              >
                Reset
              </SweepButton>
            </div>

            {success && (
              <div role="alert" className="mt-3 text-green-300">
                {success}
              </div>
            )}
          </form>
        </div>
      </section>

      {/* RETURN HOME BUTTON */}
      <div className="flex justify-center py-12">
        <SweepButton onClick={() => router.push("/home")}>Return Home</SweepButton>
      </div>

      <Footer />
    </main>
  );
}
