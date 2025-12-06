"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";

// Components
import SweepButton from "@/components/SweepButton";
import Footer from "@/components/Footer";

export default function LandingPage() {
  const router = useRouter();

  return (
    <main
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

      {/* Landing Section */}
      <motion.section
        className="flex flex-col items-center justify-center min-h-screen text-center px-6 pt-10 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <Image
          src="/images/home-logo-gold.png"
          alt="House of Matt Empire Logo"
          width={400}
          height={100}
          className="object-contain mb-6"
        />
        <motion.h1
          className="text-6xl md:text-7xl font-extrabold mb-3 font-serif"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Welcome to H.O.M.E
        </motion.h1>
        <motion.p
          className="text-xl text-[#D4AF37]/80 max-w-xl mx-auto mb-4 font-sans"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          Where hustlers grow and empires begin.
        </motion.p>

        {/* Enter the Empire Button */}
        <SweepButton onClick={() => router.push("/home")}>
          Enter the Empire
        </SweepButton>
      </motion.section>

      <Footer />
    </main>
  );
}
