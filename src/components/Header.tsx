import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  {
    label: "Produits",
    href: "#produits",
    children: ["Compléments alimentaires", "Dispositifs de protection", "Nouveautés", "Promotions"],
  },
  {
    label: "Blog scientifique",
    href: "#blog",
    children: ["Nutrition", "Immunologie", "Protection", "Recherches"],
  },
  {
    label: "Espace Pro",
    href: "#espace-pro",
    children: ["Connexion pro", "Catalogue B2B", "Formation", "Support"],
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-[#98FF98]/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4CAF50] to-[#98FF98] flex items-center justify-center shadow-lg"
            >
              <span className="text-white font-bold text-lg">B</span>
            </motion.div>
            <div>
              <span className="text-xl font-bold text-[#1a3a2a] tracking-tight">
                Biorl
              </span>
              <span className="hidden sm:inline text-xs text-[#4CAF50] ml-1 font-medium">
                .fr
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-[#333333] hover:text-[#4CAF50] transition-colors relative group"
                >
                  {link.label}
                  <motion.span
                    className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#4CAF50] origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </a>

                <AnimatePresence>
                  {activeDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 w-56 bg-white rounded-2xl shadow-xl border border-[#98FF98]/30 overflow-hidden"
                    >
                      {link.children.map((child, i) => (
                        <motion.a
                          key={child}
                          href={link.href}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="block px-5 py-3 text-sm text-[#333333] hover:bg-[#98FF98]/20 hover:text-[#4CAF50] transition-colors"
                        >
                          {child}
                        </motion.a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full hover:bg-[#98FF98]/30 transition-colors"
              aria-label="Rechercher"
            >
              <svg className="w-5 h-5 text-[#333333]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#98FF98]/30 transition-colors"
              aria-label="Panier"
            >
              <svg className="w-5 h-5 text-[#333333]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-[#4CAF50] text-white text-xs rounded-full flex items-center justify-center font-bold">
                3
              </span>
            </motion.button>

            <motion.a
              href="#espace-pro"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:inline-flex px-5 py-2.5 bg-gradient-to-r from-[#4CAF50] to-[#66BB6A] text-white text-sm font-semibold rounded-full shadow-lg shadow-[#4CAF50]/30"
            >
              Espace Pro
            </motion.a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#98FF98]/30"
              aria-label="Menu"
            >
              <svg className="w-6 h-6 text-[#333333]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-[#98FF98]/30 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-lg font-semibold text-[#333333] py-2"
                  >
                    {link.label}
                  </a>
                  <div className="pl-4 space-y-2">
                    {link.children.map((child) => (
                      <a
                        key={child}
                        href={link.href}
                        className="block text-sm text-[#666666] py-1"
                      >
                        {child}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
              <a
                href="#espace-pro"
                className="block w-full text-center px-5 py-3 bg-gradient-to-r from-[#4CAF50] to-[#66BB6A] text-white font-semibold rounded-full"
              >
                Espace Pro
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
