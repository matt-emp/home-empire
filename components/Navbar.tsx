"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const GOLD = "#D4AF37";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/home" },
  { label: "About", href: "#about" },
  { label: "Photography Hub", href: "#tiers" },
  { label: "Graphics & Design Hub", href: "#tiers" },
  { label: "Fashion & Design Hub", href: "#tiers" },
  { label: "Media Hub", href: "#tiers" },
  { label: "Mentorship Hub", href: "#tiers" },
  { label: "Contact", href: "#signup-form" },
];

export default function NavBar() {
  const router = useRouter();
  const [navOpen, setNavOpen] = useState(false);

  // Disable scrolling when nav is open
  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "";
  }, [navOpen]);

  return (
    <>
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-6 bg-black text-[#D4AF37]">
        {/* Hamburger */}
        <button
          aria-label="Open navigation menu"
          className="flex flex-col gap-1 w-8 h-6 justify-center items-center"
          onClick={() => setNavOpen(true)}
        >
          <span className="block w-8 h-0.5 bg-[#D4AF37] rounded" />
          <span className="block w-8 h-0.5 bg-[#D4AF37] rounded" />
          <span className="block w-8 h-0.5 bg-[#D4AF37] rounded" />
        </button>

        {/* Sign In / Log In */}
        <button
          onClick={() => router.push("/login")}
          className="px-3 py-1 text-sm font-semibold border border-[#D4AF37] rounded hover:bg-[#D4AF37]/20"
        >
          Sign In / Log In
        </button>
      </div>

      {/* Side nav panel */}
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
    </>
  );
}
