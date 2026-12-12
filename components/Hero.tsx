"use client";

import { useEffect, useRef } from "react";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.55)));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Each hand is a window onto the 612×408 fresco, cut in the empty gap between the fingertips, so
  // neither fingertip is clipped as the hands slide. Offsets are the crop rectangles in that image.
  const hand = (side: "left" | "right") => {
    const left = side === "left";
    return (
      <div
        aria-hidden
        className="absolute top-[28.43%] h-[39.71%] overflow-hidden will-change-transform"
        style={{
          left: left ? "6.86%" : "47.71%",
          width: left ? "40.85%" : "46.9%",
          transform: `translate3d(calc(${left ? -1 : 1} * (1 - var(--p)) * min(13vw, 150px)), 0, 0)`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/creation_of_adam.png"
          alt=""
          draggable={false}
          className="absolute max-w-none select-none"
          style={{
            width: left ? "244.8%" : "213.24%",
            height: "251.85%",
            left: left ? "-16.8%" : "-101.74%",
            top: "-71.6%",
          }}
        />
      </div>
    );
  };

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col items-center overflow-hidden px-6 pb-8 pt-24 text-center"
      style={{ "--p": 0 } as React.CSSProperties}
    >
      <div className="flex w-full flex-1 flex-col items-center justify-center">
        <p className="caps hero-in text-[0.9rem] text-ink-3" style={{ "--d": 0 } as React.CSSProperties}>
          Computer Science <span className="mx-2 text-rubric">·</span> University of Toledo
        </p>

        <div
          role="img"
          aria-label="The hands of God and Adam from Michelangelo's Creation of Adam, drawing closer as the page scrolls."
          className="hero-in relative my-[-1vh] aspect-[612/408] w-[min(560px,82vw,55svh)]"
          style={{ "--d": 1 } as React.CSSProperties}
        >
          {hand("left")}
          {hand("right")}
          <span
            aria-hidden
            className="absolute left-[47.7%] top-[46.5%] h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-rubric"
            style={{
              opacity: "clamp(0, calc((var(--p) - 0.85) * 7), 1)",
              boxShadow: "0 0 0 calc(var(--p) * 6px) oklch(0.52 0.16 31 / 0.12)",
            }}
          />
        </div>

        <h1
          className="hero-in mt-0 font-display text-[clamp(2.5rem,min(13.8vw,15svh),9.2rem)] font-medium uppercase leading-[0.9] tracking-[0.1em] text-ink"
          style={{ "--d": 2 } as React.CSSProperties}
        >
          Raj Dangi
        </h1>
        <nav aria-label="Shortcuts" className="hero-in mt-8 flex flex-wrap justify-center gap-x-4 gap-y-2 text-[clamp(1rem,4.8vw,1.15rem)] italic sm:gap-x-10 sm:text-[1.3rem]" style={{ "--d": 3 } as React.CSSProperties}>
          <a className="link" href="#experience">Experience</a>
          <a className="link" href="#iris">Projects</a>
          <a className="link" href="#writing">Writing</a>
          <a className="link" href="#correspondence">Contact</a>
        </nav>
      </div>

      <a
        href="#preface"
        className="hero-in caps group mt-[clamp(1.5rem,4vh,2.5rem)] flex shrink-0 flex-col items-center gap-3 text-[0.85rem] text-ink-3 transition-colors hover:text-rubric"
        style={{ "--d": 5 } as React.CSSProperties}
      >
        About me
        <span aria-hidden className="block h-10 w-px origin-top bg-current transition-transform duration-500 group-hover:scale-y-125" />
      </a>
    </section>
  );
}
