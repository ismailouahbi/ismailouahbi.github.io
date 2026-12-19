import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div initial={reduce ? false : { opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>;
}

export function CountUp({ value, suffix = "", decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [count, setCount] = useState(value);
  useEffect(() => {
    if (!visible || reduce) { setCount(value); return; }
    let frame: number;
    let start: number;
    const tick = (time: number) => {
      start ??= time;
      const progress = Math.min((time - start) / 1200, 1);
      setCount(value * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, reduce, value]);
  return <span ref={ref} aria-label={value.toFixed(decimals) + suffix}>
    <span aria-hidden="true">{count.toFixed(decimals)}{suffix}</span>
  </span>;
}

export function PageMotion() {
  const { scrollY, scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const [showTop, setShowTop] = useState(false);
  useMotionValueEvent(scrollY, "change", value => setShowTop(value > 700));
  return <>
    <motion.div aria-hidden="true" className="reading-progress" style={{ scaleX: reduce ? scrollYProgress : progress }} />
    <AnimatePresence>
      {showTop && <motion.button key="back-to-top" aria-label="Back to top"
        initial={{ opacity: 0, y: reduce ? 0 : 12 }} animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.2 }}
        className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" })}>
        <ArrowUp size={20} />
      </motion.button>}
    </AnimatePresence>
  </>;
}
