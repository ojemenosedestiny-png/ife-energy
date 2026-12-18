"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

// Skip the transition on the very first load so content paints instantly (better LCP).
let firstLoad = true;

/** Smooth page transition: each route fades and rises in. */
export default function Template({ children }: { children: React.ReactNode }) {
  const skip = firstLoad;
  useEffect(() => {
    firstLoad = false;
  }, []);
  return (
    <motion.div
      initial={skip ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
