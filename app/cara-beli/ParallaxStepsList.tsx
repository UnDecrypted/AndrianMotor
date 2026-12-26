// app/cara-beli/ParallaxStepsList.tsx
"use client";

import { useEffect, useRef } from "react";

export type StepItem = {
    number: string;
    title: string;
    description: string;
    detail: string;
};

export default function ParallaxStepsList({ steps }: { steps: StepItem[] }) {
    const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);

    useEffect(() => {
        let rafId: number | null = null;
        const heroEl = document.querySelector<HTMLElement>(
            "[data-hero-parallax]"
        );

        const updateParallax = () => {
            const scrollY = window.scrollY;
            const viewportHeight = window.innerHeight;

            if (heroEl) {
                const heroOffset = Math.min(scrollY * 0.14, 72);
                heroEl.style.transform = `translate3d(0, ${heroOffset}px, 0)`;
            }

            numberRefs.current.forEach((el) => {
                if (!el) return;
                const rect = el.getBoundingClientRect();
                if (rect.bottom < -80 || rect.top > viewportHeight + 80) {
                    return;
                }

                const progress =
                    (rect.top + rect.height * 0.5 - viewportHeight * 0.5) /
                    viewportHeight;
                const offsetY = Math.max(Math.min(progress * -18, 18), -18);
                el.style.transform = `translate3d(0, ${offsetY}px, 0)`;
            });

            rafId = null;
        };

        const handleScroll = () => {
            if (rafId !== null) return;
            rafId = window.requestAnimationFrame(updateParallax);
        };

        updateParallax();
        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId);
            }
        };
    }, []);

    return (
        <div className="border-t border-white/10">
            {steps.map((step, index) => (
                <div
                    key={step.number}
                    className="group grid gap-5 border-b border-white/10 py-9 transition-colors hover:bg-white/[0.02] sm:grid-cols-[90px_1fr_1fr] sm:items-center sm:gap-8 sm:px-5"
                >
                    <span
                        ref={(el) => {
                            numberRefs.current[index] = el;
                        }}
                        className="inline-block text-3xl font-light tracking-tighter text-red-600 will-change-transform"
                    >
                        {step.number}
                    </span>

                    <div>
                        <h3 className="text-xl font-bold uppercase tracking-wide transition-colors group-hover:text-red-500 sm:text-2xl">
                            {step.title}
                        </h3>
                        <p className="mt-3 max-w-lg text-sm leading-7 text-white/45">
                            {step.description}
                        </p>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-white/30 sm:justify-end">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                        {step.detail}
                    </div>
                </div>
            ))}
        </div>
    );
}