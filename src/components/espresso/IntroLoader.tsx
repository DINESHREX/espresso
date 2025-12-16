import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

interface IntroLoaderProps {
  onLoadComplete: () => void;
}

const IntroLoader = ({ onLoadComplete }: IntroLoaderProps) => {
  const [phase, setPhase] = useState<"pour" | "steam" | "reveal" | "exit">("pour");

  const onCompleteRef = useRef(onLoadComplete);

  useEffect(() => {
    onCompleteRef.current = onLoadComplete;
  }, [onLoadComplete]);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase("steam"), 1200),
      setTimeout(() => setPhase("reveal"), 2400),
      setTimeout(() => setPhase("exit"), 3800),
      setTimeout(() => onCompleteRef.current(), 4500),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <AnimatePresence>
      {phase !== "exit" ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Ambient Background Glow */}
          <motion.div
            className="absolute w-[600px] h-[600px] rounded-full"
            style={{
              background: "radial-gradient(circle, hsl(var(--antique-brass) / 0.1) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Coffee Cup Container */}
          <div className="relative flex flex-col items-center">
            {/* Cup SVG */}
            <div className="relative w-32 h-32 md:w-40 md:h-40">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full"
                fill="none"
              >
                {/* Cup Body */}
                <motion.path
                  d="M20 35 L20 75 Q20 85 30 85 L70 85 Q80 85 80 75 L80 35"
                  stroke="hsl(var(--antique-brass))"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />

                {/* Cup Handle */}
                <motion.path
                  d="M80 40 Q95 40 95 55 Q95 70 80 70"
                  stroke="hsl(var(--antique-brass))"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                />

                {/* Saucer */}
                <motion.ellipse
                  cx="50"
                  cy="90"
                  rx="35"
                  ry="6"
                  stroke="hsl(var(--antique-brass))"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
                />

                {/* Coffee Fill */}
                <motion.rect
                  x="22"
                  y="75"
                  width="56"
                  height="0"
                  rx="2"
                  fill="hsl(var(--coffee))"
                  initial={{ height: 0, y: 75 }}
                  animate={
                    phase !== "pour"
                      ? { height: 38, y: 37 }
                      : { height: 0, y: 75 }
                  }
                  transition={{
                    duration: 1.2,
                    delay: 0.8,
                    ease: [0.4, 0, 0.2, 1],
                  }}
                />

                {/* Coffee Surface Shine */}
                <motion.ellipse
                  cx="50"
                  cy="40"
                  rx="20"
                  ry="3"
                  fill="hsl(var(--antique-brass) / 0.3)"
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={
                    phase !== "pour"
                      ? { opacity: 1, scaleX: 1 }
                      : { opacity: 0, scaleX: 0 }
                  }
                  transition={{ duration: 0.5, delay: 2 }}
                />
              </svg>

              {/* Steam Particles */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-20 h-16">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute bottom-0 w-1 rounded-full bg-gradient-to-t from-transparent to-espresso-cream/30"
                    style={{
                      left: `${30 + i * 20}%`,
                      height: "100%",
                    }}
                    initial={{ opacity: 0, scaleY: 0, y: 10 }}
                    animate={
                      phase === "steam" || phase === "reveal"
                        ? {
                            opacity: [0, 0.6, 0],
                            scaleY: [0.3, 1, 0.5],
                            y: [10, -20, -40],
                            x: [0, (i - 1) * 5, (i - 1) * 8],
                          }
                        : {}
                    }
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Brand Text */}
            <motion.div
              className="mt-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={
                phase === "reveal"
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            >
              {/* Logo */}
              <motion.h1
                className="font-serif text-4xl md:text-5xl text-gradient tracking-tight"
                initial={{ letterSpacing: "0.3em", opacity: 0 }}
                animate={
                  phase === "reveal"
                    ? { letterSpacing: "-0.02em", opacity: 1 }
                    : {}
                }
                transition={{ duration: 1, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
              >
                ESPRESSO
              </motion.h1>

              {/* Tagline */}
              <motion.p
                className="mt-3 text-sm uppercase tracking-[0.3em] text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={phase === "reveal" ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                Premium Craft Coffee
              </motion.p>
            </motion.div>

            {/* Loading Bar */}
            <motion.div
              className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-32 h-px bg-border overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <motion.div
                className="h-full bg-primary"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3.5, ease: "easeInOut" }}
              />
            </motion.div>
          </div>

          {/* Corner Decorations */}
          <motion.div
            className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-primary/20"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
          <motion.div
            className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-primary/20"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />

          {/* Floating Coffee Beans */}
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-6 h-6 opacity-20"
              style={{
                top: `${20 + (i % 2) * 60}%`,
                left: `${10 + i * 25}%`,
              }}
              initial={{ opacity: 0, rotate: 0, y: 0 }}
              animate={{
                opacity: [0, 0.2, 0],
                rotate: [0, 180, 360],
                y: [-20, 20, -20],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut",
              }}
            >
              <svg viewBox="0 0 100 100" fill="currentColor" className="text-primary">
                <ellipse cx="50" cy="50" rx="40" ry="25" />
                <path d="M25 50 Q50 30 75 50" stroke="currentColor" strokeWidth="4" fill="none" />
              </svg>
            </motion.div>
          ))}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default IntroLoader;
