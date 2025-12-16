import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const BrandStory = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative py-32 md:py-48 overflow-hidden"
    >
      {/* Curved Background Shape */}
      <div className="absolute inset-0">
        <svg
          className="absolute top-0 left-0 w-full h-32"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C480,120 960,120 1440,0 L1440,120 L0,120 Z"
            fill="hsl(var(--dark-jungle))"
          />
        </svg>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text Content */}
          <motion.div style={{ y: y2, opacity }} className="space-y-8">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="section-subtitle"
            >
              Our Story
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="section-title"
            >
              Crafted with
              <span className="text-primary block">Passion</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-muted-foreground text-lg leading-relaxed"
            >
              Born from a deep love for the perfect cup, ESPRESSO began as a small 
              roastery in the heart of the city. We source our beans directly from 
              sustainable farms across Ethiopia, Colombia, and Indonesia.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-muted-foreground text-lg leading-relaxed"
            >
              Every bean tells a story—of the soil it grew in, the hands that 
              harvested it, and the artisans who roasted it to perfection. This is 
              coffee as it was meant to be experienced.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex gap-12 pt-4"
            >
              {[
                { value: "2015", label: "Founded" },
                { value: "12+", label: "Origins" },
                { value: "50K+", label: "Cups Daily" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-serif text-primary">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image Grid */}
          <motion.div style={{ y: y1 }} className="relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden premium-card">
                  <img
                    src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop"
                    alt="Coffee preparation"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden premium-card">
                  <img
                    src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400&auto=format&fit=crop"
                    alt="Coffee beans"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-4 pt-12"
              >
                <div className="aspect-square rounded-2xl overflow-hidden premium-card">
                  <img
                    src="https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=400&auto=format&fit=crop"
                    alt="Latte art"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden premium-card">
                  <img
                    src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop"
                    alt="Café atmosphere"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-gradient-glow blur-3xl opacity-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
