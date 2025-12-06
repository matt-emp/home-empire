"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";

// Components
import SweepButton from "@/components/SweepButton";
import Card from "@/components/Card";
import CardContent from "@/components/CardContent";
import SectionDivider from "@/components/SectionDivider";
import Footer from "@/components/Footer";

export default function HomePage() {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLElement | null>(null);
  const router = useRouter();

  const navItems = [
    "Home",
    "About",
    "Photography Hub",
    "Graphics & Design Hub",
    "Fashion & Design Hub",
    "Media Hub",
    "Mentorship Hub",
    "Contact",
  ];

  // Disable scroll when nav is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
  }, [isOpen]);

  const handleOverlayClick = () => setIsOpen(false);

  return (
    <main
      ref={ref}
      className="min-h-screen text-[#D4AF37] font-sans overflow-x-hidden relative flex flex-col"
      style={{
        background: `
          radial-gradient(circle at 50% 20%, rgba(255,255,255,0.08) 0%, transparent 70%),
          linear-gradient(160deg, #4A001F, #0B1F4F),
          #0B0B2F
        `,
      }}
    >
      {/* Gold overlay */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          background: "radial-gradient(circle at 30% 50%, rgba(212,175,55,0.08), transparent 70%)",
        }}
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      />

      {/* Sign In / Log In button top-right */}
      <div className="fixed top-6 right-6 z-50">
        <SweepButton onClick={() => router.push("/login")} className="px-2 py-0 text-sm">
          Sign In / Log In
        </SweepButton>
      </div>

      {/* Hamburger Nav Menu */}
      {!isOpen && (
        <div className="fixed top-6 left-6 z-50">
          <button
            onClick={() => setIsOpen(true)}
            className="flex flex-col gap-1 w-8 h-6 justify-center items-center"
          >
            <span className="block w-8 h-0.5 bg-[#D4AF37] rounded" />
            <span className="block w-8 h-0.5 bg-[#D4AF37] rounded" />
            <span className="block w-8 h-0.5 bg-[#D4AF37] rounded" />
          </button>
        </div>
      )}

      {isOpen && (
        <>
          <div onClick={handleOverlayClick} className="fixed inset-0 bg-black/60 z-40" />
          <motion.nav
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 left-0 bottom-0 w-64 bg-[#01032A]/95 backdrop-blur-md z-50 p-8 flex flex-col"
          >
            {navItems.map((item, i) => (
              <div key={i} className="flex flex-col">
                <a
                  href={`#${item.replace(/\s+/g, "-").toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="relative group text-xl font-semibold py-3 text-[#D4AF37]/80 hover:text-[#D4AF37] transition-colors duration-300 transform hover:scale-105"
                >
                  {item}
                  <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
                </a>
                {i < navItems.length - 1 && <div className="h-px w-full bg-[#D4AF37]/30" />}
              </div>
            ))}
          </motion.nav>
        </>
      )}

      {/* Hero / Home Section */}
      <section className="relative text-center py-28 px-6 z-10">
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold font-serif mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          House of Matt Empire
        </motion.h1>
        <p className="text-2xl text-[#D4AF37]/80 max-w-2xl mx-auto mb-6 font-sans">
          A digital home for creativity, growth, and legacy.
        </p>

        <SweepButton className="mb-6" onClick={() => router.push("/join")}>
          Join the Movement
        </SweepButton>
      </section>

      <SectionDivider />

      {/* Story & Mission */}
      <section className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 py-16">
        {[
          {
            title: "Our Story",
            text: "House of Matt Empire (H.O.M.E) was born from the belief that every hustler deserves a home — a digital space to create, grow, and thrive.",
          },
          {
            title: "Our Mission",
            text: "To build a digital ecosystem where creators and entrepreneurs can develop their craft, expand their mindset, and grow their empire — together.",
          },
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
          >
            <Card>
              <CardContent>
                <h2 className="text-3xl font-bold font-serif mb-4">{card.title}</h2>
                <p className="text-[#D4AF37]/80 text-lg leading-relaxed font-sans">{card.text}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      <SectionDivider />

      {/* Vision */}
      <section className="relative py-24 px-6 overflow-hidden">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-6 relative z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-5xl font-bold font-serif mb-4">Our Vision</h2>
          <p className="text-[#D4AF37]/80 leading-relaxed text-xl max-w-2xl mx-auto font-sans">
            To become the leading digital home for innovation, self-made success, and creative freedom — where the next generation of empire builders rise from every corner of the world.
          </p>
        </motion.div>
      </section>

      <SectionDivider />

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-3 gap-10 justify-items-center mb-8">
          {[
            { title: "Creativity is Power", desc: "Innovation drives everything we build and believe in." },
            { title: "Integrity Above All", desc: "We grow with honesty, consistency, and authenticity." },
            { title: "Community Wins", desc: <>Together we rise; collaboration<br />over competition.</> },
          ].map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="w-full md:w-[90%]"
            >
              <Card>
                <CardContent>
                  <h3 className="text-2xl font-semibold mb-3 font-serif">{value.title}</h3>
                  <p className="text-[#D4AF37]/80 text-lg font-sans">{value.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-10 justify-items-center md:w-2/3 mx-auto">
          {[
            { title: "Growth Mindset", desc: "Every challenge is an opportunity to level up." },
            { title: "Legacy Thinking", desc: "We don’t just hustle for today — we build for tomorrow." },
          ].map((value, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="w-full"
            >
              <Card>
                <CardContent>
                  <h3 className="text-2xl font-semibold mb-3 font-serif">{value.title}</h3>
                  <p className="text-[#D4AF37]/80 text-lg font-sans">{value.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Explore & Return Buttons at the end */}
      <div className="flex flex-col items-center justify-center gap-4 py-12">
        <SweepButton onClick={() => router.push("/explore")}>
          Explore the Empire
        </SweepButton>
        <SweepButton onClick={() => router.push("/")}>
          ← Return Back
        </SweepButton>
      </div>

      <Footer />
    </main>
  );
}
