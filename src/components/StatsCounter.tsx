"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const stats = [
  { value: 500, suffix: "M+", prefix: "$", label: "Capital Deployed" },
  { value: 200, suffix: "+", label: "Client Relationships" },
  { value: 15, suffix: "+", label: "Years of Experience" },
  { value: 98, suffix: "%", label: "Client Retention Rate" },
];

function useCountUp(
  target: number,
  duration: number = 2000,
  start: boolean = false
) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let t0: number | null = null;
    const step = (ts: number) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function Stat({
  value,
  suffix,
  prefix,
  label,
  delay,
}: {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const count = useCountUp(value, 2000, visible);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="flex flex-col items-center md:items-start text-center md:text-left border-l-[3px] border-[#C9A227]/30 hover:border-[#C9A227] transition-colors duration-500 pl-8 py-2"
    >
      <span className="text-[clamp(3rem,5vw,4.5rem)] font-heading font-bold text-[#C9A227] tabular-nums tracking-tight leading-none">
        {prefix}
        {count}
        {suffix}
      </span>
      <span className="mt-3 text-xs uppercase tracking-[0.25em] text-white font-semibold">
        {label}
      </span>
    </motion.div>
  );
}

export default function StatsCounter() {
  return (
    <section
      className="py-28 lg:py-40 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, #1B4332 0%, #0F2D1F 40%, #081A10 100%)",
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, #C9A227 0%, transparent 60%)",
            opacity: 0.03,
          }}
        />
        <div
          className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, #2D6A4F 0%, transparent 70%)",
            opacity: 0.15,
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at center, #D4B44A 0%, transparent 70%)",
            opacity: 0.04,
          }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16 justify-items-center md:justify-items-start">
          {stats.map((s, i) => (
            <Stat key={s.label} {...s} delay={i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
}
