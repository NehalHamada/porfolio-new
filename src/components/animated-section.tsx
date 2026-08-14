"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

type AnimatedSectionProps = ComponentPropsWithoutRef<"section"> & {
  children: ReactNode;
  innerClassName?: string;
};

export function AnimatedSection({
  children,
  className = "",
  innerClassName = "",
  ...props
}: AnimatedSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section className={className} ref={sectionRef} {...props}>
      <div
        className={`transition duration-1000 ease-out motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 ${
          isVisible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-10 scale-[0.98] opacity-0"
        } ${innerClassName}`}>
        {children}
      </div>
    </section>
  );
}
