import React from "react";
import { motion } from "motion/react";
import Logo from "./Logo";

export default function LoadingOverlay() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
      }}
      className="fixed inset-0 z-[99999] bg-[#050505] flex flex-col items-center justify-center select-none"
    >
      <div className="flex flex-col items-center gap-6">
        {/* Pulsing Brand Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
          animate={{ 
            opacity: [0, 1, 0.85, 1],
            scale: [0.9, 1, 0.98, 1],
            filter: ["blur(4px)", "blur(0px)", "blur(0px)", "blur(0px)"]
          }}
          transition={{ 
            duration: 1.6,
            ease: "easeInOut",
            times: [0, 0.4, 0.7, 1]
          }}
          className="relative"
        >
          <Logo className="w-16 h-auto text-white" />
        </motion.div>

        {/* Minimalized Brand Title & Animated Progress Bar */}
        <div className="flex flex-col items-center gap-2.5">
          <motion.span
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
            className="font-sora font-semibold text-xs tracking-[4px] uppercase text-white/50"
          >
            CBLOCK
          </motion.span>
          
          {/* Thin minimalist progress indicator */}
          <div className="w-24 h-[1px] bg-white/10 rounded-full overflow-hidden relative">
            <motion.div
              initial={{ left: "-100%" }}
              animate={{ left: "100%" }}
              transition={{
                repeat: Infinity,
                duration: 1.2,
                ease: "easeInOut",
              }}
              className="absolute top-0 bottom-0 w-1/2 bg-accent"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
