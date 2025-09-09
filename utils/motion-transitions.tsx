
export const transitionVariantsPage = {
  initial: {
    x: "100%",
    scaleX: 1.05, 
  },
  animate: {
    x: "0%",
    scaleX: 1, 
    transition: {
      duration: 0.9,
      ease: [0.76, 0, 0.24, 1], 
    },
  },
  exit: {
    x: "100%",
    opacity: 0, 
    transition: {
      duration: 0.6,
      ease: "easeInOut",
    },
  },
};


export const motionTransitionsAbout = {
  initial: {
    opacity: 0,
    y: 120, 
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.6, 
      type: "spring",
      stiffness: 60, 
    },
  },
};


export const fadeIn = (position: string) => {
  return {
    hidden: {
      y: position === "bottom" ? 60 : position === "top" ? -60 : 0,
      x: position === "right" ? 60 : position === "left" ? -60 : 0,
      opacity: 0,
    },
    visible: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: "spring", 
        duration: 1.2,
        delay: 0.3, 
        ease: [0.16, 1, 0.3, 1], 
      },
    },
  };
};
