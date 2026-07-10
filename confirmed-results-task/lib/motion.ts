export const executiveEase: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: executiveEase },
};

export const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: executiveEase },
};

export const heroFadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: executiveEase },
};

export const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, amount: 0.18 },
  transition: { staggerChildren: 0.06, delayChildren: 0.04 },
};

export const cardHover = {
  y: -3,
  transition: { duration: 0.25, ease: executiveEase },
};
