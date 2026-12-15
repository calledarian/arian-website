"use client";

import React, { useRef, useState, useEffect, CSSProperties } from "react";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  once?: boolean;
  threshold?: number;
  style?: CSSProperties;
}

const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  once = true,
  threshold = 0.2,
  style,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setReduceMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [once, threshold, reduceMotion]);

  const transition = reduceMotion
    ? "none"
    : `opacity 200ms ease ${visible ? delay : 0}ms, transform 200ms ease ${visible ? delay : 0}ms`;

  return (
    <div ref={ref} style={{ ...style }}>
      <div
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(8px)",
          transition,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default FadeIn;