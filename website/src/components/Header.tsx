"use client";

import { useState } from "react";
import { HardHat, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Serviços", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1e3a5f] shadow-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <HardHat className="text-[#f59e0b] w-8 h-8 flex-shrink-0" />
            <div className="leading-tight">
              <span className="text-white font-bold text-sm sm:text-base block">
                BF Planejamento
              </span>
              <span className="text-[#f59e0b] text-xs block">
                e Orçamentos de Obras
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-200 hover:text-[#f59e0b] font-medium transition-colors duration-200 text-sm tracking-wide"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/5563999938103"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#f59e0b] text-[#1e3a5f] font-bold px-4 py-2 rounded-lg text-sm hover:bg-amber-400 transition-colors duration-200"
            >
              Solicitar Orçamento
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#162d4a] border-t border-blue-800">
          <div className="px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-200 hover:text-[#f59e0b] font-medium transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/5563999938103"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#f59e0b] text-[#1e3a5f] font-bold px-4 py-3 rounded-lg text-center hover:bg-amber-400 transition-colors duration-200"
            >
              Solicitar Orçamento
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
