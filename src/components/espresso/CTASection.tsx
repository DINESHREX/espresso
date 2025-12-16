import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Clock, Phone } from "lucide-react";

const CTASection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={containerRef} className="relative py-32 md:py-48 overflow-hidden">
      {/* Background Glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px]"
        style={{
          background: "radial-gradient(ellipse at center, hsl(var(--antique-brass) / 0.1) 0%, transparent 60%)",
        }}
        animate={{
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.8 }}
      />

      <motion.div
        style={{ scale, opacity }}
        className="relative z-10 container mx-auto px-6"
      >
        <div className="max-w-4xl mx-auto text-center">
          {/* SVG Morph Shape */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative mb-12"
          >
            <svg
              className="w-24 h-24 mx-auto text-primary"
              viewBox="0 0 100 100"
            >
              <motion.path
                d="M50 10 C70 10 90 30 90 50 C90 70 70 90 50 90 C30 90 10 70 10 50 C10 30 30 10 50 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeOut" }}
              />
              <motion.circle
                cx="50"
                cy="50"
                r="3"
                fill="currentColor"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.5 }}
              />
            </svg>
          </motion.div>

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            Visit Us
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title mt-4 mb-6"
          >
            Your Table
            <span className="text-primary"> Awaits</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-xl mx-auto mb-12"
          >
            Step into a world where every detail is crafted with care. 
            Reserve your experience today.
          </motion.p>

          {/* CTA Button with Magnetic Effect */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <motion.button
              className="btn-magnetic text-lg px-12 py-5"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">Reserve a Table</span>
              {/* Ripple Effect */}
              <motion.span
                className="absolute inset-0 rounded-full bg-foreground/10"
                initial={{ scale: 0, opacity: 0.5 }}
                animate={isHovered ? { scale: 1.5, opacity: 0 } : {}}
                transition={{ duration: 0.6 }}
              />
            </motion.button>
          </motion.div>

          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="grid md:grid-cols-3 gap-6 mt-20"
          >
            {[
              {
                icon: MapPin,
                title: "Location",
                lines: ["123 Artisan Street", "Downtown District"],
              },
              {
                icon: Clock,
                title: "Hours",
                lines: ["Mon-Fri: 7am - 9pm", "Sat-Sun: 8am - 10pm"],
              },
              {
                icon: Phone,
                title: "Contact",
                lines: ["+1 (555) 123-4567", "hello@espresso.cafe"],
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="premium-card p-6 text-center group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-serif text-lg text-foreground mb-2">
                  {item.title}
                </h3>
                {item.lines.map((line, i) => (
                  <p key={i} className="text-muted-foreground text-sm">
                    {line}
                  </p>
                ))}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTASection;
