import { motion } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    title: "Ethiopian Yirgacheffe",
    subtitle: "Origin",
    description: "Bright, floral notes with hints of bergamot and blueberry.",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&auto=format&fit=crop",
  },
  {
    title: "Pour Over Method",
    subtitle: "Brewing",
    description: "Precision brewing that unlocks delicate flavor profiles.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop",
  },
  {
    title: "Master Roasters",
    subtitle: "Craft",
    description: "20+ years of expertise in every perfectly roasted batch.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop",
  },
  {
    title: "Colombian Supremo",
    subtitle: "Origin",
    description: "Rich, nutty flavor with caramel sweetness and mild acidity.",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&auto=format&fit=crop",
  },
  {
    title: "French Press",
    subtitle: "Brewing",
    description: "Full-bodied extraction for bold, robust coffee lovers.",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&auto=format&fit=crop",
  },
  {
    title: "Sustainable Sourcing",
    subtitle: "Values",
    description: "Direct trade partnerships supporting farming communities.",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop",
  },
];

// Double the features for seamless infinite scroll
const duplicatedFeatures = [...features, ...features];

const FeatureSlider = () => {
  const sliderRef = useRef<HTMLDivElement>(null);

  return (
    <section className="relative py-32 md:py-48 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-card/20 via-background to-card/20" />

      <div className="relative z-10">
        {/* Header */}
        <div className="container mx-auto px-6 text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            The ESPRESSO Experience
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-title mt-4"
          >
            From Bean to
            <span className="text-primary"> Cup</span>
          </motion.h2>
        </div>

        {/* Infinite Slider */}
        <div ref={sliderRef} className="relative overflow-hidden fade-mask-x">
          <motion.div
            className="flex gap-6 py-8"
            animate={{
              x: [0, -50 * features.length * 6],
            }}
            transition={{
              x: {
                duration: 40,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          >
            {duplicatedFeatures.map((feature, index) => (
              <motion.div
                key={`${feature.title}-${index}`}
                className="group flex-shrink-0 w-[320px] md:w-[380px]"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="premium-card overflow-hidden h-full">
                  {/* Image */}
                  <div className="relative h-48 md:h-56 overflow-hidden">
                    <motion.img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    
                    {/* Subtitle Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 text-xs uppercase tracking-wider bg-background/80 backdrop-blur-sm rounded-full text-primary">
                        {feature.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-serif text-xl md:text-2xl text-foreground group-hover:text-primary transition-colors duration-300 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Navigation Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="container mx-auto px-6 mt-8 flex justify-center"
        >
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span className="w-8 h-px bg-muted-foreground/30" />
            <span>Hover to pause</span>
            <span className="w-8 h-px bg-muted-foreground/30" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureSlider;
