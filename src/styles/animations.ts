import { keyframes } from "@stitches/react";

const fadeInDown = keyframes({
  '0%': { opacity: 0, transform: 'translateY(-10px)' },
  '100%': { opacity: 1, transform: 'translateY(0)' },
});

const fadeOutUp = keyframes({
  '0%': { opacity: 1, transform: 'translateY(0)' },
  '100%': { opacity: 0, transform: 'translateY(10px)' },
});

const flip = keyframes({
  '0%': { transform: 'rotate(0deg)' },
  '100%': { transform: 'rotate(180deg)' },
});

const scaleUp = keyframes({
  '0%': { transform: 'scale(1)' },
  '100%': { transform: 'scale(1.3)' },
});

const scaleDown = keyframes({
  '0%': { transform: 'scale(1.3)' },
  '100%': { transform: 'scale(1)' },
});

export const animations = {
  fadeInDown,
  fadeOutUp,
  flip,
  scaleUp,
  scaleDown
};
