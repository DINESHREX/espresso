import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "Menu", href: "#menu" },
  { name: "Story", href: "#story" },
  { name: "Experience", href: "#experience" },
  { name: "Visit", href: "#visit" },
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border/50"
            : "bg-transparent"
        }`}
      >
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-2 font-serif text-2xl"
            initial="initial"
            whileHover="hover"
          >
            <motion.img
              src="/L1.png"
              alt="Logo"
              className="h-16 w-auto object-contain"
              variants={{
                initial: { rotate: 0 },
                hover: {
                  rotate: [0, -15, 15, -15, 15, 0],
                  transition: { duration: 0.6, ease: "easeInOut" },
                },
              }}
            />
            <span className="text-gradient">ESPRESSO</span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors relative group"
                whileHover={{ y: -1 }}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link to="/reservation">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="hidden md:block btn-magnetic text-sm px-6 py-2.5"
              >
                Reserve
              </motion.button>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center text-foreground"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{
          opacity: isMobileMenuOpen ? 1 : 0,
          pointerEvents: isMobileMenuOpen ? "auto" : "none",
        }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-40 md:hidden"
      >
        <div
          className="absolute inset-0 bg-background/95 backdrop-blur-xl"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{
            y: isMobileMenuOpen ? 0 : 20,
            opacity: isMobileMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="relative pt-24 px-6"
        >
          <div className="flex flex-col gap-6">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                initial={{ x: -20, opacity: 0 }}
                animate={{
                  x: isMobileMenuOpen ? 0 : -20,
                  opacity: isMobileMenuOpen ? 1 : 0,
                }}
                transition={{ delay: index * 0.1 + 0.2 }}
                className="font-serif text-3xl text-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
            <Link to="/reservation" className="w-full">
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{
                  y: isMobileMenuOpen ? 0 : 20,
                  opacity: isMobileMenuOpen ? 1 : 0,
                }}
                transition={{ delay: 0.5 }}
                className="btn-magnetic mt-6 w-full"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Reserve a Table
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default Navigation;
