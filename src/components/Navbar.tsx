"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    
    // Hide navbar if scrolling down, show if scrolling up
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    // Add background if scrolled past 50px
    setScrolled(latest > 50);
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-brand-bg/75 backdrop-blur-md border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight text-white">
          mollie
        </Link>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-text-muted">
          <Link href="#overview" className="hover:text-white transition-colors">Overview</Link>
          <Link href="#science" className="hover:text-white transition-colors">The Science</Link>
          <Link href="#prebiotics" className="hover:text-white transition-colors">Prebiotics</Link>
          <Link href="#flavors" className="hover:text-white transition-colors">Flavors</Link>
          <Link href="#shop" className="hover:text-white transition-colors">Shop</Link>
        </div>

        {/* CTA */}
        <button className="relative px-5 py-2 text-sm font-semibold text-white bg-transparent border border-white/20 rounded-full overflow-hidden group hover:border-brand-primary/50 transition-colors duration-300">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/0 via-brand-primary/10 to-brand-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <span className="relative z-10 group-hover:text-glow transition-all duration-300">
            Order Pink Punisher
          </span>
        </button>
      </div>
    </motion.nav>
  );
}
