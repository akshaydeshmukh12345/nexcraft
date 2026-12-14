// Shared entrance reveal built on Framer Motion.
// Only opacity/transform are animated; reduced-motion users get static content.
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_DURATION, MOTION_EASE, MOTION_VIEWPORT } from "./tokens";

export default function Reveal({
  as = "div",
  children,
  className,
  delay = 0,
  y = 18,
  duration = MOTION_DURATION,
  ease = MOTION_EASE,
  amount = MOTION_VIEWPORT.amount,
  margin = MOTION_VIEWPORT.margin,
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

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ ...MOTION_VIEWPORT, amount, margin }}
      transition={{ duration, delay, ease }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
