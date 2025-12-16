import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=800&auto=format&fit=crop",
    alt: "Cozy café corner",
    size: "large",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop",
    alt: "Barista at work",
    size: "medium",
  },
  {
    src: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600&auto=format&fit=crop",
    alt: "Coffee and pastry",
    size: "small",
  },
  {
    src: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&auto=format&fit=crop",
    alt: "Morning light",
    size: "medium",
  },
  {
    src: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop",
    alt: "Café interior",
    size: "large",
  },
];

const AtmosphereGallery = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Different parallax speeds for depth effect
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <section ref={containerRef} className="relative py-32 md:py-48 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/10 to-background" />

      <div className="relative z-10 container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            The Space
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title mt-4"
          >
            Where Moments
            <span className="text-primary"> Happen</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground mt-6 max-w-xl mx-auto"
          >
            A sanctuary designed for connection, creativity, and the perfect cup.
          </motion.p>
        </div>

        {/* Parallax Gallery Grid */}
        <div className="grid grid-cols-12 gap-4 md:gap-6 max-w-6xl mx-auto">
          {/* Large Image - Left */}
          <motion.div
            style={{ y: y1 }}
            className="col-span-12 md:col-span-7 row-span-2"
          >
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden group"
            >
              <img
                src={galleryImages[0].src}
                alt={galleryImages[0].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              
              {/* Caption */}
              <div className="absolute bottom-6 left-6">
                <p className="text-sm text-foreground/80 font-medium">The Reading Corner</p>
                <p className="text-xs text-muted-foreground">Quiet moments, great coffee</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Stacked Images - Right */}
          <motion.div
            style={{ y: y2 }}
            className="col-span-6 md:col-span-5"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative h-[200px] md:h-[280px] rounded-2xl overflow-hidden group"
            >
              <img
                src={galleryImages[1].src}
                alt={galleryImages[1].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: y3 }}
            className="col-span-6 md:col-span-5"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative h-[200px] md:h-[280px] rounded-2xl overflow-hidden group"
            >
              <img
                src={galleryImages[2].src}
                alt={galleryImages[2].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </motion.div>
          </motion.div>

          {/* Bottom Row */}
          <motion.div
            style={{ y: y2 }}
            className="col-span-6 md:col-span-5"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative h-[180px] md:h-[240px] rounded-2xl overflow-hidden group"
            >
              <img
                src={galleryImages[3].src}
                alt={galleryImages[3].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: y1 }}
            className="col-span-6 md:col-span-7"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative h-[180px] md:h-[240px] rounded-2xl overflow-hidden group"
            >
              <img
                src={galleryImages[4].src}
                alt={galleryImages[4].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              
              {/* Caption */}
              <div className="absolute bottom-6 left-6">
                <p className="text-sm text-foreground/80 font-medium">Community Space</p>
                <p className="text-xs text-muted-foreground">Where ideas brew</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AtmosphereGallery;
