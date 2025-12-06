"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function BackButton({ className = "" }: { className?: string }) {
  const router = useRouter();

  return (
    <motion.button
      onClick={() => router.back()}
      whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(212,175,55,0.6)" }}
      className={`px-5 py-2 rounded-xl border border-[#D4AF37] text-[#D4AF37] font-semibold hover:bg-[#D4AF37]/10 transition ${className}`}
    >
      ← Return Back
    </motion.button>
  );
}
