"use client";

import { useState, useEffect } from "react";
import { Instagram, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-dark shadow-lg shadow-neonBlue/10" : "bg-dark"
      }`}
    >
      <nav className="container mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl font-bold bg-gradient-to-r from-neonCyan via-neonBlue to-neonPurple bg-clip-text text-transparent hover:from-neonBlue hover:via-neonPurple hover:to-neonPink transition-all duration-500"
        >
          Portfolio
        </motion.a>

        {/* Desktop Links */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex items-center gap-3"
        >
          {/* WhatsApp - COLOQUE SEU LINK AQUI */}
          <a
            href="https://api.whatsapp.com/send/?phone=556193664831&text&type=phone_number&app_absent=0"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-neonBlue to-neonPurple text-light hover:from-neonCyan hover:to-neonBlue transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] hover:scale-105"
          >
            <Phone size={16} /> WhatsApp
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/pagej_aa/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-neonPurple to-neonPink text-light hover:from-neonPink hover:to-neonPurple transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(236,72,153,0.6)] hover:scale-105"
          >
            <Instagram size={16} /> Instagram
          </a>
        </motion.div>

        {/* Mobile Menu Button */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden text-light/80 hover:text-neonCyan transition-colors duration-300"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Abrir menu"
        >
          <svg
            className="w-6 h-6 transition-transform duration-300"
            style={{ transform: isOpen ? "rotate(90deg)" : "rotate(0deg)" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </motion.button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-dark border-t border-neonBlue/10 overflow-hidden"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col items-center gap-3">
              {/* WhatsApp - COLOQUE SEU LINK AQUI */}
              <motion.a
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                href="https://wa.me/556193664831"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-neonBlue to-neonPurple text-light hover:from-neonCyan hover:to-neonBlue transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                onClick={() => setIsOpen(false)}
              >
                <Phone size={16} /> WhatsApp
              </motion.a>

              {/* Instagram */}
              <motion.a
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: 0.15 }}
                href="https://www.instagram.com/pagej_aa/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-neonPurple to-neonPink text-light hover:from-neonPink hover:to-neonPurple transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                onClick={() => setIsOpen(false)}
              >
                <Instagram size={16} /> Instagram
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
