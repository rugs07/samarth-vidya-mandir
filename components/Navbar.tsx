"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "मुख्यपृष्ठ", href: "/" },
    { name: "आमच्याबद्दल", href: "#about" },
    { name: "वैशिष्ट्ये", href: "#features" },
    { name: "गॅलरी", href: "#gallery" },
    { name: "संपर्क", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-2 sm:py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto glass rounded-2xl px-4 sm:px-6 py-2 sm:py-3 flex items-center justify-between relative">
        
        {/* Logo */}
        <div className="flex items-center gap-4">
            <Link href="/" className="text-xl sm:text-2xl font-bold text-gradient leading-tight">
              श्री समर्थ <br className="sm:hidden"/> विद्या मंदिर
            </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-foreground/80 hover:text-primary transition-colors font-medium relative group text-sm lg:text-base"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-20 left-4 right-4 glass rounded-2xl p-4 md:hidden flex flex-col space-y-4 animate-in fade-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-foreground/80 hover:text-primary transition-colors font-medium p-2 hover:bg-white/5 rounded-lg"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <button className="w-full bg-primary text-white py-2 rounded-xl font-semibold shadow-lg shadow-primary/30">
            प्रवेश घ्या
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
