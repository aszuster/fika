"use client";

import { AnimatePresence, motion } from "motion/react";

const SWEEP_DURATION = 0.9;
const EASE_IN_OUT = [0.76, 0, 0.24, 1];

export default function FormatChooserPresence({ children }) {
  return (
    <AnimatePresence>
      {children && (
        <motion.div
          key="format-chooser"
          initial={false}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: SWEEP_DURATION, ease: EASE_IN_OUT }}
          className="fixed inset-0 z-46"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
