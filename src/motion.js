export const textVariant = (delay) => {
  return {
    hidden: {
      y: -50,
      opacity: 0,
      scale: 0.9,
    },
    show: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        duration: 1.25,
        delay: delay,
      },
    },
  };
};

export const fadeIn = (direction, type, delay, duration) => {
  return {
    hidden: {
      x: direction === "left" ? 100 : direction === "right" ? -100 : 0,
      y: direction === "up" ? 100 : direction === "down" ? -100 : 0,
      opacity: 0,
      scale: 0.95,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: type,
        delay: delay,
        duration: duration || 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };
};

export const zoomIn = (delay, duration) => {
  return {
    hidden: {
      scale: 0,
      opacity: 0,
    },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        delay: delay,
        duration: duration || 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };
};

export const slideIn = (direction, type, delay, duration) => {
  return {
    hidden: {
      x: direction === "left" ? "-100%" : direction === "right" ? "100%" : 0,
      y: direction === "up" ? "100%" : direction === "down" ? "100%" : 0,
      opacity: 0,
    },
    show: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: type,
        delay: delay,
        duration: duration || 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };
};

export const staggerContainer = (staggerChildren, delayChildren) => {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren: staggerChildren || 0.1,
        delayChildren: delayChildren || 0,
      },
    },
  };
};

// New classical animation variants
export const drawLine = (delay = 0, duration = 1.5) => {
  return {
    hidden: {
      pathLength: 0,
      opacity: 0,
    },
    show: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay, duration, ease: "easeInOut" },
        opacity: { delay, duration: 0.01 },
      },
    },
  };
};

export const scaleIn = (delay = 0, duration = 0.6) => {
  return {
    hidden: {
      scale: 0.8,
      opacity: 0,
    },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 12,
        delay,
        duration,
      },
    },
  };
};

export const rotateIn = (delay = 0, duration = 0.8) => {
  return {
    hidden: {
      rotate: -10,
      opacity: 0,
      scale: 0.9,
    },
    show: {
      rotate: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay,
        duration,
      },
    },
  };
};

export const flipIn = (delay = 0, duration = 0.8) => {
  return {
    hidden: {
      rotateX: -90,
      opacity: 0,
    },
    show: {
      rotateX: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        delay,
        duration,
      },
    },
  };
};

export const textReveal = (delay = 0) => {
  return {
    hidden: {
      clipPath: "inset(0 100% 0 0)",
      opacity: 0,
    },
    show: {
      clipPath: "inset(0 0% 0 0)",
      opacity: 1,
      transition: {
        delay,
        duration: 1,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };
};
