"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ProfileHeroProps = {
  navItems: string[];
};

export function ProfileHero({ navItems }: ProfileHeroProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const animationFrame = requestAnimationFrame(() => {
      setIsLoaded(true);
    });

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  useEffect(() => {
    if (!isPhotoOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsPhotoOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isPhotoOpen]);

  return (
    <>
      <section
        id="home"
        className="relative border-b border-stone-200 bg-[radial-gradient(circle_at_top_left,#d9efe7,transparent_34%),linear-gradient(135deg,#fffdf8_0%,#f6eee4_55%,#eef6f1_100%)]">
        <div className="mx-auto flex min-h-[86vh] max-w-7xl flex-col px-5 py-6 sm:px-8 lg:px-10">
          <div className="flex h-full flex-1 flex-col justify-between gap-14">
            <nav className="flex flex-col gap-4 text-sm text-stone-600 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center justify-between gap-4">
                <button
                  className={`group inline-flex w-fit items-center gap-3 font-semibold text-stone-900 transition duration-700 ease-out hover:text-teal-700 ${
                    isLoaded
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-4 opacity-0"
                  }`}
                  type="button"
                  onClick={() => setIsPhotoOpen(true)}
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
                </button>
                <button
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-md border border-teal-100 bg-white/70 shadow-sm shadow-teal-900/5 transition duration-300 hover:bg-white sm:hidden ${
                    isLoaded
                      ? "translate-y-0 opacity-100 delay-150"
                      : "-translate-y-4 opacity-0"
                  }`}
                  type="button"
                  aria-label="Toggle navigation menu"
                  aria-expanded={isMenuOpen}
                  onClick={() => setIsMenuOpen((current) => !current)}>
                  <span className="flex w-5 flex-col gap-1.5">
                    <span
                      className={`h-0.5 rounded-full bg-stone-800 transition duration-300 ${
                        isMenuOpen ? "translate-y-2 rotate-45" : ""
                      }`}
                    />
                    <span
                      className={`h-0.5 rounded-full bg-stone-800 transition duration-300 ${
                        isMenuOpen ? "opacity-0" : "opacity-100"
                      }`}
                    />
                    <span
                      className={`h-0.5 rounded-full bg-stone-800 transition duration-300 ${
                        isMenuOpen ? "-translate-y-2 -rotate-45" : ""
                      }`}
                    />
                  </span>
                </button>
              </div>
              <div
                className={`grid w-full grid-cols-1 gap-2 overflow-hidden text-center transition duration-500 ease-out min-[420px]:grid-cols-2 sm:flex sm:w-auto sm:justify-end sm:gap-6 sm:overflow-visible sm:text-left ${
                  isMenuOpen
                    ? "max-h-64 translate-y-0 opacity-100"
                    : "max-h-0 -translate-y-2 opacity-0 sm:max-h-none sm:translate-y-0 sm:opacity-100"
                } ${
                isLoaded
                  ? "delay-150"
                  : "-translate-y-4 opacity-0"
                }`}>
                {navItems.map((item) => (
                  <a
                    className="rounded-md bg-white/55 px-3 py-2 text-xs font-medium transition-colors duration-300 hover:bg-white/80 hover:text-teal-700 sm:bg-transparent sm:px-0 sm:py-0 sm:text-sm sm:font-normal sm:hover:bg-transparent"
                    href={`#${item.toLowerCase()}`}
                    key={item}
                    onClick={() => setIsMenuOpen(false)}>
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
              className={`mx-auto max-w-5xl text-4xl font-semibold leading-[1.06] text-stone-950 transition duration-1000 ease-out group-hover:scale-[1.02] group-hover:text-teal-950 sm:text-6xl sm:leading-[1.02] lg:text-7xl ${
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
                className="inline-flex h-12 w-full items-center justify-center rounded-md bg-teal-700 px-6 text-sm font-semibold text-white shadow-lg shadow-teal-900/15 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-teal-800 hover:shadow-xl motion-safe:hover:animate-pulse sm:w-auto"
                href="#projects">
                View Projects
              </a>
              <a
                className="inline-flex h-12 w-full items-center justify-center rounded-md border border-stone-300 bg-white/60 px-6 text-sm font-semibold text-stone-900 transition duration-300 hover:-translate-y-1 hover:scale-105 hover:border-rose-300 hover:bg-white hover:text-rose-700 hover:shadow-lg hover:shadow-rose-900/10 sm:w-auto"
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

      {isPhotoOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/65 p-4 backdrop-blur-md transition duration-300"
          role="dialog"
          aria-modal="true"
          aria-label="Nehal Hamada photo preview"
          onClick={() => setIsPhotoOpen(false)}>
          <button
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-2xl leading-none text-stone-900 shadow-lg transition duration-300 hover:scale-105 hover:bg-white"
            type="button"
            onClick={() => setIsPhotoOpen(false)}
            aria-label="Close photo preview">
            ×
          </button>

          <div
            className="relative max-h-[88vh] w-full max-w-sm overflow-hidden rounded-lg bg-white p-2 shadow-2xl shadow-black/30 transition duration-500 motion-safe:animate-pulse sm:max-w-md"
            onClick={(event) => event.stopPropagation()}>
            <Image
              className="max-h-[84vh] w-full rounded-md object-contain"
              src="/formal.jpg"
              alt="Nehal Hamada Abdelhady enlarged portrait"
              width={960}
              height={1280}
              priority
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
