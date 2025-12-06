"use client";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`bg-black/60 backdrop-blur-md border border-[#D4AF37]/30 rounded-3xl shadow-2xl p-8 ${className}`}>
      {children}
    </div>
  );
}
