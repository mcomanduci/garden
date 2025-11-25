// --- CONFIGURATION ---
export const STAGE_DURATION_MS = 5 * 60 * 1000; // 5 Minutes real time
export const DEV_SPEED = true; // Set to TRUE to grow in 5 seconds for testing
export const ACTIVE_DURATION = DEV_SPEED ? 1000 : STAGE_DURATION_MS;

// --- ANIMATION VARIANTS ---
export const plotVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 300, damping: 25 },
  },
  exit: { opacity: 0, scale: 0.5, transition: { duration: 0.2 } },
};

export const revealVariants = {
  hidden: { scale: 0, rotate: -45 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: { type: "spring" as const, bounce: 0.5, duration: 0.8 },
  },
};

export const modalVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring" as const, bounce: 0.3 },
  },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};
