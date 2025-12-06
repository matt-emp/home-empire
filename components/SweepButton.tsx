// components/SweepButton.tsx
"use client";

import { FC, ButtonHTMLAttributes } from "react";
import { motion } from "framer-motion";

interface SweepButtonProps extends Pick<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "disabled" | "onClick" | "className"> {
  children: React.ReactNode;
}

const SweepButton: FC<SweepButtonProps> = ({ children, type = "button", disabled = false, onClick, className = "" }) => {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative overflow-hidden px-6 py-3 font-bold rounded-xl
        text-black bg-[#D4AF37] hover:bg-opacity-90
        transition-all duration-300 ease-in-out
        shadow-lg hover:shadow-xl
        ${className}
      `}
    >
      {/* Optional shimmer overlay */}
      <span
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 hover:opacity-50 transition-opacity duration-300 pointer-events-none"
      ></span>

      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export default SweepButton;
