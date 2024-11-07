import { keyframes } from "@stitches/react";

const fadeInDown = keyframes({
  '0%': { opacity: 0, transform: 'translateY(-10px)' },
  '100%': { opacity: 1, transform: 'translateY(0)' },
});
const fadeOutUp = keyframes({
  '0%': { opacity: 1, transform: 'translateY(0)' },
  '100%': { opacity: 0, transform: 'translateY(10px)' },
});

export const animations = {
  fadeInDown,
  fadeOutUp,
};
