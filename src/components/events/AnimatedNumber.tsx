"use client";

import React, { useRef, useEffect } from "react";
import { useInView, useMotionValue, useSpring, animate } from "framer-motion";

export function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const count = useMotionValue(0);
    const rounded = useSpring(count, { stiffness: 70, damping: 25 });

    useEffect(() => {
        if (inView) animate(count, value, { duration: 2.2, ease: [0.25, 0.46, 0.45, 0.94] });
    }, [inView, count, value]);

    useEffect(() => {
        return rounded.on("change", (v) => {
            if (ref.current) {
                ref.current.textContent =
                    value >= 1000
                        ? `${Math.floor(v / 1000).toLocaleString()}K${suffix}`
                        : `${Math.floor(v)}${suffix}`;
            }
        });
    }, [rounded, value, suffix]);

    return <span ref={ref} className="tabular-nums">0{suffix}</span>;
}
