import { motion } from "framer-motion";
import { Instagram, Twitter, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative py-20 overflow-hidden">
      {/* Floating Beans Background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-8 h-8 opacity-10"
            style={{
              left: `${15 + i * 20}%`,
              top: `${20 + (i % 3) * 30}%`,
            }}
            animate={{
              y: [-10, 10, -10],
              rotate: [0, 360],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          >
            <svg viewBox="0 0 100 100" fill="currentColor" className="text-primary">
              <ellipse cx="50" cy="50" rx="40" ry="25" />
              <path d="M25 50 Q50 30 75 50" stroke="currentColor" strokeWidth="4" fill="none" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="relative z-10 container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-1">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-3xl text-gradient mb-4"
            >
              ESPRESSO
            </motion.h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Crafting extraordinary coffee experiences since 2015. 
              Every cup tells a story.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-foreground mb-4">Explore</h4>
            <ul className="space-y-3">
              {["Menu", "Our Story", "Locations", "Careers"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg text-foreground mb-4">Services</h4>
            <ul className="space-y-3">
              {["Reservations", "Catering", "Gift Cards", "Online Orders"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif text-lg text-foreground mb-4">Stay Updated</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Subscribe for exclusive offers and coffee insights.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-full bg-card border border-border text-sm focus:outline-none focus:border-primary transition-colors"
              />
              <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Social & Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border/50">
          {/* Social Links */}
          <div className="flex gap-4 mb-6 md:mb-0">
            {[
              { icon: Instagram, label: "Instagram" },
              { icon: Twitter, label: "Twitter" },
              { icon: Facebook, label: "Facebook" },
            ].map((social) => (
              <motion.a
                key={social.label}
                href="#"
                aria-label={social.label}
                whileHover={{ y: -2 }}
                className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              >
                <social.icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-muted-foreground text-sm text-center md:text-right">
            © {new Date().getFullYear()} ESPRESSO. All rights reserved.
            <span className="mx-2">·</span>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <span className="mx-2">·</span>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </p>
        </div>
      </div>

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-gradient-glow opacity-30" />
    </footer>
  );
};

export default Footer;
