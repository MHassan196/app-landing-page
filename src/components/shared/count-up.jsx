import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";

const DURATION_MS = 1600;

// Counts from 0 to `value` with an ease-out curve. Starts when scrolled into
// view, or right after mount when `immediate` is set (used in the hero).
export default function CountUp({ value, prefix = "", suffix = "", decimals = 0, delay = 200, immediate = false, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();
  const { i18n } = useTranslation();
  const [progress, setProgress] = useState(0);
  const shouldStart = immediate || inView;

  useEffect(() => {
    if (!shouldStart) return;
    if (reduceMotion) {
      setProgress(1);
      return;
    }
    let frame;
    const timer = setTimeout(() => {
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / DURATION_MS, 1);
        setProgress(1 - Math.pow(1 - p, 4));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [shouldStart, reduceMotion, delay]);

  const formatted = (value * progress).toLocaleString(i18n.language, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <div ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </div>
  );
}
