import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";

interface BlurTextProps {
  text: string;
  className?: string;
  delayOffset?: number;
}

export default function BlurText({ text, className = "", delayOffset = 0 }: BlurTextProps) {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <div
      ref={containerRef}
      className={`flex flex-wrap justify-center row-gap-[0.1em] ${className}`}
      style={{
        rowGap: "0.1em",
      }}
    >
      {words.map((word, i) => {
        const delay = delayOffset + (i * 100) / 1000;

        return (
          <motion.span
            key={i}
            initial={{ filter: "blur(6px)", opacity: 0, y: 20 }}
            animate={
              isVisible
                ? {
                    filter: "blur(0px)",
                    opacity: 1,
                    y: 0,
                  }
                : {}
            }
            transition={
              isVisible
                ? {
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                    delay: delay,
                  }
                : {}
            }
            style={{
              display: "inline-block",
              marginRight: "0.28em",
              willChange: "transform, opacity, filter",
            }}
          >
            {word}
          </motion.span>
        );
      })}
    </div>
  );
}
