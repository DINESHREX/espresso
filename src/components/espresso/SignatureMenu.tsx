import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

const menuItems = [
  {
    name: "Classic Espresso",
    description: "Pure intensity. Single origin Ethiopian beans with notes of dark chocolate and citrus.",
    price: "$4.50",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&auto=format&fit=crop",
  },
  {
    name: "Velvet Latte",
    description: "Silky smooth steamed milk meets our signature espresso blend. A perfect balance.",
    price: "$5.50",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&auto=format&fit=crop",
  },
  {
    name: "Cold Brew Reserve",
    description: "20-hour steeped Colombian beans. Smooth, bold, and refreshingly complex.",
    price: "$6.00",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&auto=format&fit=crop",
  },
  {
    name: "Caramel Macchiato",
    description: "Espresso marked with vanilla, steamed milk, and house-made caramel drizzle.",
    price: "$5.75",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=600&auto=format&fit=crop",
  },
];

const SignatureMenu = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={containerRef} className="relative py-32 md:py-48 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />

      <div className="relative z-10 container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            Signature Collection
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title mt-4"
          >
            Our Finest
            <span className="text-primary"> Creations</span>
          </motion.h2>
        </div>

        {/* Menu Grid */}
        <motion.div style={{ y }} className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative"
            >
              <div className="premium-card p-6 h-full transition-all duration-500 hover:border-primary/30">
                <div className="flex gap-6">
                  {/* Image */}
                  <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0 rounded-xl overflow-hidden">
                    <motion.img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      animate={{
                        scale: hoveredIndex === index ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.5 }}
                    />
                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="font-serif text-xl md:text-2xl text-foreground group-hover:text-primary transition-colors duration-300">
                          {item.name}
                        </h3>
                        <span className="text-primary font-medium text-lg">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Order Button */}
                    <motion.button
                      className="self-start mt-4 text-sm text-primary flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                      whileHover={{ x: 4 }}
                    >
                      Order Now
                      <span>→</span>
                    </motion.button>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <motion.div
                  className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                  style={{
                    background: "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), hsl(var(--antique-brass) / 0.06), transparent 40%)",
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View Full Menu CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <button className="btn-ghost">
            View Full Menu
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default SignatureMenu;
