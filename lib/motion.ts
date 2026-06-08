/**
 * Unified motion system for PS-Tech
 * Defines cinematic easing curves and spring physics used across all animations.
 */

// Custom cubic-bezier easing for a smooth, high-end "Linear/Apple" feel
export const EASE_CUSTOM = [0.22, 1, 0.36, 1];
export const EASE_APPROX = [0.16, 1, 0.3, 1];
export const EASE_EXPO = [0.19, 1, 0.22, 1];

// Reusable animation variants for consistent reveal patterns
export const MOTION_VARIANTS = {
  fadeIn: {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE_CUSTOM }
  },
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }
};

// High-performance spring physics for interactive elements and modals
export const SPRING_PREMIUM = {
  type: "spring",
  damping: 20,
  stiffness: 100,
  mass: 0.5
};

// Standard cinematic transition object for staggered reveals and hover states
export const TRANSITION_CINEMATIC = {
  duration: 0.8,
  ease: EASE_CUSTOM
};
