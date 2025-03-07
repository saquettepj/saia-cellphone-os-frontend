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
  '100%': { transform: 'scale(1.2)' },
});

const scaleDown = keyframes({
  '0%': { transform: 'scale(0.8)' },
  '100%': { transform: 'scale(1)' },
});

const minScaleUp = keyframes({
  '0%': { transform: 'scale(1)' },
  '100%': { transform: 'scale(1.04)' },
});

const minScaleDown = keyframes({
  '0%': { transform: 'scale(0.96)' },
  '100%': { transform: 'scale(1)' },
});

const microScaleUp = keyframes({
  '0%': { transform: 'scale(1)' },
  '100%': { transform: 'scale(1.02)' },
});

const microScaleDown = keyframes({
  '0%': { transform: 'scale(0.98)' },
  '100%': { transform: 'scale(1)' },
});

const slideInFromLeft = keyframes({
  '0%': { opacity: 0, transform: 'translateX(-50px)' },
  '100%': { opacity: 1, transform: 'translateX(0)' },
});

export const animations = {
  fadeInDown,
  fadeOutUp,
  flip,
  scaleUp,
  minScaleUp,
  scaleDown,
  minScaleDown,
  microScaleUp,
  microScaleDown,
  slideInFromLeft
};
