"use client";

export default function Footer() {
  return (
    <footer className="bg-black w-full py-8 text-center text-[#D4AF37]/80 font-sans">
      &copy; {new Date().getFullYear()} House of Matt Empire. All rights reserved.
    </footer>
  );
}
