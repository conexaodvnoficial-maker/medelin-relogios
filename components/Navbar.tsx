
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, MessageCircle } from "lucide-react";
import { Button } from "./ui/Button";
import { cn } from "../lib/utils";

interface NavbarProps {
  whatsappLink: string;
}

const Navbar: React.FC<NavbarProps> = ({ whatsappLink }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Coleção", href: "#collection" },
    { name: "Depoimentos", href: "#testimonials" },
    { name: "VIPs", href: "#artists" },
    { name: "Sobre", href: "#about" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          isScrolled
            ? "bg-white/80 backdrop-blur-md shadow-md py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
               <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_6903c95d0740045b5e75a1f4/724c6f9fe_WhatsAppImage2025-10-30at173041.jpg"
                alt="Logo"
                className="h-10 w-10 rounded-full border border-amber-500"
              />
              <span className={cn("font-bold text-xl tracking-tight", isScrolled ? "text-gray-900" : "text-gray-900")}>
                Medellín
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="text-sm font-medium text-gray-700 hover:text-amber-600 transition-colors"
                >
                  {link.name}
                </button>
              ))}
              <Button
                size="sm"
                className="bg-gray-900 text-white hover:bg-amber-600 transition-colors"
                onClick={() => window.open(whatsappLink, '_blank')}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Fale Conosco
              </Button>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden p-2 text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[60px] left-0 right-0 bg-white z-30 border-b shadow-xl md:hidden"
          >
            <div className="p-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="text-left px-4 py-3 hover:bg-gray-50 rounded-lg font-medium text-gray-900"
                >
                  {link.name}
                </button>
              ))}
              <Button
                className="w-full bg-amber-500 text-white mt-2"
                onClick={() => window.open(whatsappLink, '_blank')}
              >
                Atendimento WhatsApp
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
