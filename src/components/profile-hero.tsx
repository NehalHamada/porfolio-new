"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ProfileHeroProps = {
  navItems: string[];
};

export function ProfileHero({ navItems }: ProfileHeroProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const animationFrame = requestAnimationFrame(() => {
      setIsLoaded(true);
    });

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <section
      id="home"
      className="relative border-b border-stone-200 bg-[radial-gradient(circle_at_top_left,#d9efe7,transparent_34%),linear-gradient(135deg,#fffdf8_0%,#f6eee4_55%,#eef6f1_100%)]">
      <div className="mx-auto flex min-h-[86vh] max-w-7xl flex-col px-5 py-6 sm:px-8 lg:px-10">
        <div className="flex h-full flex-1 flex-col justify-between gap-14">
          <nav className="flex items-center justify-between gap-5 text-sm text-stone-600">
            <a
              className={`group inline-flex items-center gap-3 font-semibold text-stone-900 transition duration-700 ease-out hover:text-teal-700 ${
                isLoaded
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-4 opacity-0"
              }`}
              href="/formal.jpg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Nehal Hamada photo">
              <span className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-white bg-teal-50 shadow-md shadow-stone-900/10 transition duration-300 group-hover:-translate-y-0.5 group-hover:border-teal-200">
                <Image
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-110"
                  src="/formal.jpg"
                  alt="Nehal Hamada Abdelhady"
                  width={88}
                  height={88}
                  priority
                />
              </span>
              <span>Nehal Hamada</span>
            </a>
            <div
              className={`flex flex-wrap justify-end gap-4 transition duration-700 ease-out sm:gap-6 ${
                isLoaded
                  ? "translate-y-0 opacity-100 delay-150"
                  : "-translate-y-4 opacity-0"
              }`}>
              {navItems.map((item) => (
                <a
                  className="transition-colors duration-300 hover:text-teal-700"
                  href={`#${item.toLowerCase()}`}
                  key={item}>
                  {item}
                </a>
              ))}
            </div>
          </nav>

          <div
            className={`group mx-auto max-w-4xl py-12 text-center transition duration-1000 ease-out hover:-translate-y-1 sm:py-16 lg:py-20 ${
              isLoaded
                ? "translate-y-0 scale-100 opacity-100 delay-200"
                : "translate-y-8 scale-[0.98] opacity-0"
            }`}>
            <div
              className={`mb-6 inline-flex items-center gap-3 rounded-md border border-teal-100 bg-white/70 px-4 py-2 text-sm font-medium text-teal-800 shadow-sm shadow-teal-900/5 transition duration-700 ease-out hover:-translate-y-1 hover:scale-105 hover:bg-white hover:shadow-lg hover:shadow-teal-900/10 ${
                isLoaded
                  ? "translate-y-0 opacity-100 delay-300"
                  : "translate-y-4 opacity-0"
              }`}>
              <span className="h-2.5 w-2.5 rounded-full bg-teal-600 motion-safe:animate-pulse" />
              Frontend Developer
            </div>
            <h1
              className={`mx-auto max-w-5xl text-5xl font-semibold leading-[1.02] text-stone-950 transition duration-1000 ease-out group-hover:scale-[1.02] group-hover:text-teal-950 sm:text-6xl lg:text-7xl ${
                isLoaded
                  ? "translate-y-0 opacity-100 delay-500"
                  : "translate-y-6 opacity-0"
              }`}>
              Nehal Hamada Abdelhady
            </h1>
            <p
              className={`mx-auto mt-6 max-w-3xl text-lg leading-8 text-stone-600 transition duration-1000 ease-out group-hover:text-stone-700 sm:text-xl ${
                isLoaded
                  ? "translate-y-0 opacity-100 delay-700"
                  : "translate-y-6 opacity-0"
              }`}>
              Passionate Frontend Engineer with ITI training, skilled in
              React.js, JavaScript, and modern web technologies. I build
              responsive, high-performance interfaces and user-focused, scalable
              web solutions.
            </p>
            <div
              className={`mt-8 flex flex-col justify-center gap-3 transition duration-1000 ease-out sm:flex-row ${
                isLoaded
                  ? "translate-y-0 opacity-100 delay-900"
                  : "translate-y-6 opacity-0"
              }`}>
              <a
                className="inline-flex h-12 items-center justify-center rounded-md bg-teal-700 px-6 text-sm font-semibold text-white shadow-lg shadow-teal-900/15 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-teal-800 hover:shadow-xl motion-safe:hover:animate-pulse"
                href="#projects">
                View Projects
              </a>
              <a
                className="inline-flex h-12 items-center justify-center rounded-md border border-stone-300 bg-white/60 px-6 text-sm font-semibold text-stone-900 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:border-rose-300 hover:bg-white hover:text-rose-700 hover:shadow-lg hover:shadow-rose-900/10"
                href="/nehal-hamada-frontend-developer.pdf"
                target="_blank"
                rel="noopener noreferrer">
                Download CV
              </a>
            </div>
          </div>

          <a
            className="hidden w-fit text-sm font-medium text-stone-500 transition-colors duration-300 hover:text-teal-700 lg:inline-flex"
            href="#experience">
            Scroll to profile
            <span className="ml-2 motion-safe:animate-bounce">v</span>
          </a>
        </div>
      </div>
    </section>
  );
}
