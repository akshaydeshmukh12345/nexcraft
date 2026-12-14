// Staggered section/card entrances.
// The group owns a single viewport observer; items inherit the animation state.
//
// Use variant="fade" for elements whose CSS already owns a hover transform
// (cards that lift on hover). Animating y on those would override the CSS
// transform with inline Framer Motion styles and break the hover lift.
import { motion, useReducedMotion } from "framer-motion";
import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_STAGGER,
  MOTION_VIEWPORT,
} from "./tokens";

const fadeUpItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION, ease: MOTION_EASE },
  },
};

const fadeItem = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function StaggerGroup({
  as = "div",
  children,
  className,
  delay = 0,
  stagger = MOTION_STAGGER,
  amount = MOTION_VIEWPORT.amount,
  ...rest
}) {
  const reduceMotion = useReducedMotion();
  const StaticTag = as;

  if (reduceMotion) {
    return (
      <StaticTag className={className} {...rest}>
        {children}
      </StaticTag>
    );
  }

  const MotionTag =
    typeof as === "string" ? motion[as] || motion.div : as;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...MOTION_VIEWPORT, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

export function StaggerItem({
  as = "div",
  variant = "fadeUp",
  children,
  className,
  ...rest
}) {
  const reduceMotion = useReducedMotion();
  const StaticTag = as;

  if (reduceMotion) {
    return (
      <StaticTag className={className} {...rest}>
        {children}
      </StaticTag>
    );
  }

  const MotionTag =
    typeof as === "string" ? motion[as] || motion.div : as;

  return (
    <MotionTag
      className={className}
      variants={variant === "fade" ? fadeItem : fadeUpItem}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
