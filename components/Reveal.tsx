"use client";

import React, { ReactNode } from "react";
import { motion } from "framer-motion";
import { EASE_CUSTOM } from "@/lib/motion";

interface Props {
  children: ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  yOffset?: number;
  duration?: number;
}

/**
 * Universal Reveal Wrapper
 * Standardizes the "fade-up with blur" entrance animation used across the site.
 * Utilizes intersection observer via Framer Motion's 'whileInView'.
 */
export const Reveal = ({ 
  children, 
  width = "fit-content", 
  delay = 0, 
  yOffset = 20,
  duration = 0.8
}: Props) => {
  return (
    <div style={{ position: "relative", width }}>
      <motion.div
        variants={{
          hidden: { 
            opacity: 0, 
            y: yOffset
          },
          visible: { 
            opacity: 1, 
            y: 0
          },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }} // Trigger early to ensure smooth appearance
        transition={{ 
          duration, 
          delay,
          ease: EASE_CUSTOM 
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default Reveal;
