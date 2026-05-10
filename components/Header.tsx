"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navItems, siteConfig } from "@/data/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-content mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex flex-col leading-tight">
          <span
            className={`font-serif text-base font-bold tracking-wide transition-colors ${
              scrolled ? "text-ink" : "text-white"
            }`}
          >
            株式会社野佐和商会
          </span>
          <span
            className={`font-display text-[10px] tracking-widest uppercase transition-colors ${
              scrolled ? "text-muted" : "text-white/70"
            }`}
          >
            Nosawa Shokai
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {navItems.slice(0, -1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-sans text-sm transition-colors hover:text-accent ${
                scrolled ? "text-ink" : "text-white/90"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className={`px-5 py-2 text-sm font-medium rounded transition-all ${
              scrolled
                ? "bg-water text-white hover:bg-accent"
                : "bg-white text-water hover:bg-accent hover:text-white"
            }`}
          >
            お問い合わせ
          </Link>
          <a
            href={`tel:${siteConfig.tel}`}
            className={`font-display text-sm font-semibold tracking-wide transition-colors ${
              scrolled ? "text-copper" : "text-white/90"
            }`}
          >
            {siteConfig.tel}
          </a>
        </nav>

        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="メニュー"
        >
          {open ? (
            <X size={22} className={scrolled ? "text-ink" : "text-white"} />
          ) : (
            <Menu size={22} className={scrolled ? "text-ink" : "text-white"} />
          )}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-line overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-ink text-sm py-1 hover:text-accent transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={`tel:${siteConfig.tel}`}
                className="text-copper font-semibold text-sm"
              >
                {siteConfig.tel}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
