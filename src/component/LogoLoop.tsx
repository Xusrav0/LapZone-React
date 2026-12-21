import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./LogoLoop.css";

export interface LogoItem {
  node?: React.ReactNode;
  src?: string;
  alt?: string;
  title?: string;
  href?: string;
  hoverColor?: string;
}

export interface LogoLoopProps {
  logos: LogoItem[];
  speed?: number; // px per second
  direction?: "left" | "right" | "up" | "down";
  logoHeight?: number;
  gap?: number;
  hoverSpeed?: number; // speed while hovered (0 = pause)
  scaleOnHover?: boolean;
  labels?: "below";
  muted?: boolean;
  ariaLabel?: string;
  className?: string;
}

export default function LogoLoop({
  logos,
  speed = 80,
  direction = "left",
  logoHeight = 28,
  gap = 32,
  hoverSpeed,
  scaleOnHover = false,
  labels,
  muted = false,
  ariaLabel = "Logos",
  className = "",
}: LogoLoopProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const seqRef = useRef<HTMLUListElement>(null);
  const hoverRef = useRef(false);

  const [seqSize, setSeqSize] = useState(0);
  const [copies, setCopies] = useState(2);

  const vertical = direction === "up" || direction === "down";
  const reverse = direction === "right" || direction === "down";

  // Measure one list + how many copies are needed to fill the container
  useLayoutEffect(() => {
    const measure = () => {
      const seq = seqRef.current?.getBoundingClientRect();
      const box = containerRef.current?.getBoundingClientRect();
      if (!seq || !box) return;
      const seqLen = vertical ? seq.height : seq.width;
      const boxLen = vertical ? box.height : box.width;
      if (seqLen <= 0) return;
      setSeqSize(seqLen);
      setCopies(Math.max(2, Math.ceil(boxLen / seqLen) + 1));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    if (seqRef.current) ro.observe(seqRef.current);
    return () => ro.disconnect();
  }, [logos, gap, logoHeight, vertical]);

  // Animation loop
  useEffect(() => {
    const track = trackRef.current;
    if (!track || seqSize <= 0) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let offset = 0;
    let last: number | null = null;
    let raf = 0;

    const apply = () => {
      const pos = reverse ? offset - seqSize : -offset;
      track.style.transform = vertical
        ? `translate3d(0, ${pos}px, 0)`
        : `translate3d(${pos}px, 0, 0)`;
    };

    const tick = (t: number) => {
      if (last === null) last = t;
      const dt = (t - last) / 1000;
      last = t;
      const current =
        hoverRef.current && hoverSpeed !== undefined ? hoverSpeed : speed;
      offset = (offset + current * dt) % seqSize;
      apply();
      raf = requestAnimationFrame(tick);
    };

    apply();
    if (!reduced) raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seqSize, speed, hoverSpeed, reverse, vertical]);

  const classes = [
    "logoloop",
    vertical && "logoloop--vertical",
    scaleOnHover && "logoloop--scale-hover",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={containerRef}
      className={classes}
      role="region"
      aria-label={ariaLabel}
      data-labels={labels}
      data-muted={muted ? "" : undefined}
      style={
        {
          "--logoloop-gap": `${gap}px`,
          "--logoloop-logoHeight": `${logoHeight}px`,
        } as React.CSSProperties
      }
      onMouseEnter={() => (hoverRef.current = true)}
      onMouseLeave={() => (hoverRef.current = false)}
    >
      <div className="logoloop__track" ref={trackRef}>
        {Array.from({ length: copies }).map((_, copy) => (
          <ul
            key={copy}
            ref={copy === 0 ? seqRef : undefined}
            className="logoloop__list"
            aria-hidden={copy > 0}
          >
            {logos.map((logo, i) => {
              const inner = (
                <>
                  {logo.node ? (
                    <span className="logoloop__node">{logo.node}</span>
                  ) : (
                    <img src={logo.src} alt={logo.alt ?? logo.title ?? ""} />
                  )}
                  {labels === "below" && logo.title && (
                    <span className="logoloop__label">{logo.title}</span>
                  )}
                </>
              );
              return (
                <li
                  key={`${copy}-${i}`}
                  className="logoloop__item"
                  data-color={logo.hoverColor ? "" : undefined}
                  style={
                    logo.hoverColor
                      ? ({
                          "--logoloop-item-color": logo.hoverColor,
                        } as React.CSSProperties)
                      : undefined
                  }
                >
                  {logo.href ? (
                    <a
                      className="logoloop__content"
                      href={logo.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={logo.title}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="logoloop__content">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}
