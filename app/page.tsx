"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import {
  EXPERTISE_ITEMS,
  LANGS,
  LANG_TO_HTML_LANG,
  translations,
  type Lang,
} from "@/data/translations";
import {
  CATEGORIES,
  DEFAULT_THUMBNAIL,
  getYoutubeId,
  portfolioData,
  type Category,
  type Project,
} from "@/data/portfolio";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
}

const LANG_STORAGE_KEY = "swingby-lang";
const LANG_EVENT = "swingby-lang-change";

function parseLang(raw: string | null): Lang | null {
  if (!raw) return null;
  const normalized = raw.trim().toUpperCase();
  if (normalized === "KR" || normalized === "KO") return "KR";
  if (normalized === "JP" || normalized === "JA") return "JP";
  if (normalized === "EN") return "EN";
  return null;
}

function getLangSnapshot(): Lang {
  if (typeof window === "undefined") return "KR";
  const fromQuery = parseLang(
    new URLSearchParams(window.location.search).get("lang")
  );
  if (fromQuery) return fromQuery;
  try {
    const fromStorage = parseLang(window.localStorage.getItem(LANG_STORAGE_KEY));
    if (fromStorage) return fromStorage;
  } catch {
    // Ignore storage access errors
  }
  return "KR";
}

function getServerLangSnapshot(): Lang {
  return "KR";
}

function subscribeLang(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("popstate", handler);
  window.addEventListener("storage", handler);
  window.addEventListener(LANG_EVENT, handler);
  return () => {
    window.removeEventListener("popstate", handler);
    window.removeEventListener("storage", handler);
    window.removeEventListener(LANG_EVENT, handler);
  };
}

function updateLang(next: Lang) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors
  }
  const url = new URL(window.location.href);
  if (next === "KR") {
    url.searchParams.delete("lang");
  } else {
    url.searchParams.set("lang", next.toLowerCase());
  }
  window.history.replaceState({}, "", url.pathname + url.search + url.hash);
  window.dispatchEvent(new Event(LANG_EVENT));
}

export default function Home() {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getServerLangSnapshot
  );
  const [filter, setFilter] = useState<Category>("ALL");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    company: "",
  });
  const [formStatus, setFormStatus] = useState<
    "idle" | "sending" | "success" | "error" | "rate_limited"
  >("idle");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const isFirstFilterRender = useRef(true);

  const copy = translations[lang];
  const filteredProjects =
    filter === "ALL"
      ? portfolioData
      : portfolioData.filter((item) => item.cats.includes(filter));

  // Sync <html lang="..."> with selected language
  useEffect(() => {
    document.documentElement.lang = LANG_TO_HTML_LANG[lang];
  }, [lang]);

  // One-time scroll animations respecting prefers-reduced-motion
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".expertise-section h2, .animate-item", {
        scrollTrigger: {
          trigger: ".expertise-section",
          start: "top 90%",
          end: "top 60%",
          scrub: 1.5,
        },
        opacity: 0,
        y: 80,
        stagger: 0.15,
      });

      gsap.from("#portfolio h2, #portfolio .filter-bar, #portfolio .portfolio-grid", {
        scrollTrigger: {
          trigger: "#portfolio",
          start: "top 90%",
          toggleActions: "play none none none",
        },
        opacity: 0,
        y: 28,
        duration: 0.6,
        ease: "power2.out",
        clearProps: "all",
      });
    });

    return () => mm.revert();
  }, []);

  // Animate grid only when category filter changes (not on language switch)
  useEffect(() => {
    if (isFirstFilterRender.current) {
      isFirstFilterRender.current = false;
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let ctx: gsap.Context | undefined;
    if (!prefersReducedMotion) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".portfolio-item",
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.025,
            ease: "power2.out",
            clearProps: "all",
            overwrite: "auto",
          }
        );
      });
    }

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      ctx?.revert();
      clearTimeout(timer);
    };
  }, [filter]);

  // Sync native <dialog> modal open/close state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  // Fallback light-dismiss for browsers without <dialog closedby="any"> (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      document.querySelector(id)?.scrollIntoView({ behavior: "auto" });
      return;
    }

    gsap.to(window, {
      duration: 1.0,
      scrollTo: { y: id, offsetY: 72 },
      ease: "power3.inOut",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (
      formStatus === "success" ||
      formStatus === "error" ||
      formStatus === "rate_limited"
    ) {
      setFormStatus("idle");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formStatus === "sending") return;
    setFormStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormStatus("success");
        setFormData({
          name: "",
          phone: "",
          email: "",
          message: "",
          company: "",
        });
      } else if (res.status === 429) {
        setFormStatus("rate_limited");
      } else {
        setFormStatus("error");
      }
    } catch {
      setFormStatus("error");
    }
  };

  const selectedYoutubeId = getYoutubeId(selectedProject?.link);

  return (
    <div className="min-h-screen bg-[#0a0714] text-white font-sans overflow-x-clip relative">
      {/* Lightweight radial-gradient nebula glows (avoids costly large CSS blur filters) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[6%] left-[-15%] w-[65vw] h-[65vw] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(88, 28, 135, 0.16) 0%, rgba(88, 28, 135, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[38%] right-[-15%] w-[55vw] h-[55vw] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(120, 53, 15, 0.1) 0%, rgba(120, 53, 15, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[5%] left-[5%] w-[60vw] h-[60vw] z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(46, 16, 101, 0.16) 0%, rgba(46, 16, 101, 0) 70%)",
        }}
      />

      <header className="fixed top-0 inset-x-0 z-50 bg-[#0a0714]/80 border-b border-white/5 font-display">
        <nav
          aria-label="Main navigation"
          className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 sm:px-8 py-3.5 sm:py-5"
        >
          <div className="justify-self-start">
            <button
              type="button"
              onClick={() => scrollToSection("#hero")}
              className="text-base sm:text-xl font-bold tracking-tighter italic cursor-pointer hover:text-purple-400 transition-colors select-none focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-4 rounded-sm"
            >
              SWINGBY
            </button>
          </div>

          <div
            role="group"
            aria-label={copy.lang_switcher_label}
            className="flex items-center gap-2.5 sm:gap-4 text-[10px] sm:text-xs tracking-widest font-bold bg-black/30 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-white/10"
          >
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => updateLang(l)}
                className={`px-1 py-0.5 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-2 rounded-sm ${
                  lang === l
                    ? "text-purple-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <div className="justify-self-end flex items-center gap-3 sm:gap-6 text-[10px] sm:text-xs font-medium tracking-[0.14em] sm:tracking-[0.2em] uppercase">
            <button
              type="button"
              onClick={() => scrollToSection("#portfolio")}
              className="cursor-pointer hover:text-purple-400 transition-colors focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-4 rounded-sm"
            >
              Works
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("#contact")}
              className="cursor-pointer hover:text-purple-400 transition-colors focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-4 rounded-sm whitespace-nowrap"
            >
              Contact<span className="hidden sm:inline"> Us</span>
            </button>
          </div>
        </nav>
      </header>

      <main className="relative z-10 text-center">
        <section
          id="hero"
          className="relative w-full overflow-hidden bg-[#0a0714] min-h-[65svh] sm:min-h-0 sm:aspect-video max-h-[92svh] flex items-center justify-center pt-16 sm:pt-0"
        >
          <div
            className="absolute inset-0 z-0"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, black 82%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, black 82%, transparent 100%)",
            }}
          >
            <Image
              src="/뒷면_compressed.jpg"
              alt=""
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div className="relative z-10 flex flex-col justify-center items-center text-center px-4 select-none">
            <h1 className="text-[15vw] sm:text-[12vw] font-black leading-none uppercase tracking-tighter italic drop-shadow-[0_10px_30px_rgba(0,0,0,1)] text-white font-display">
              Swingby
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-xl md:text-2xl font-extrabold tracking-[0.3em] uppercase drop-shadow-[0_4px_15px_rgba(0,0,0,0.9)] text-white font-display">
              Production
            </p>
            <button
              type="button"
              onClick={() => scrollToSection("#portfolio")}
              className="mt-8 sm:mt-10 px-6 py-2.5 text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-white/90 bg-black/35 hover:bg-purple-500/25 border border-white/20 hover:border-purple-400/60 rounded-full backdrop-blur-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-4"
            >
              {copy.hero_cta} ↓
            </button>
          </div>
        </section>

        <section
          id="expertise"
          className="expertise-section scroll-mt-20 py-20 md:py-32 px-5 sm:px-8 max-w-6xl mx-auto bg-transparent"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-14 md:mb-20 border-b border-white/10 pb-4 uppercase tracking-widest italic text-white text-center font-display">
            Our Spectrum
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 md:gap-x-16 gap-y-12 md:gap-y-24 text-left">
            {EXPERTISE_ITEMS.map(({ key, label }) => (
              <div key={key} className="animate-item">
                <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6 text-purple-400 italic tracking-wider uppercase border-l-2 border-purple-400 pl-4 font-display">
                  {label}
                </h3>
                <p className="text-gray-200 leading-relaxed text-sm sm:text-base font-normal">
                  {copy[key]}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="portfolio"
          className="scroll-mt-20 py-20 md:py-32 px-4 sm:px-6 max-w-full mx-auto bg-transparent border-t border-white/5 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-10 md:mb-12 uppercase tracking-widest italic text-white font-display">
            Works
          </h2>
          <div
            role="group"
            aria-label={copy.filter_label}
            className="filter-bar flex flex-wrap justify-center gap-x-5 gap-y-2 sm:gap-6 mb-12 md:mb-16 px-2"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={filter === cat}
                onClick={() => setFilter(cat)}
                className={`py-2 px-1 text-xs tracking-[0.2em] uppercase cursor-pointer transition-colors font-display focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-4 rounded-sm ${
                  filter === cat
                    ? "text-purple-400 border-b border-purple-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="portfolio-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7 text-left">
            {filteredProjects.map((item) => {
              const title = item.titles[lang];
              const hasVideo = Boolean(getYoutubeId(item.link));
              const thumbSrc = item.thumbnail || DEFAULT_THUMBNAIL;
              const useContain = Boolean(item.isPortrait || !item.thumbnail);

              const cardMedia = (
                <div
                  className={`relative w-full aspect-video mb-3.5 overflow-hidden border border-white/5 bg-zinc-950/60 rounded-lg shadow-lg transition-colors duration-300 ${
                    hasVideo
                      ? "group-hover:border-purple-500/40 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.18)]"
                      : ""
                  }`}
                >
                  {useContain && item.thumbnail && (
                    <Image
                      src={item.thumbnail}
                      alt=""
                      fill
                      aria-hidden="true"
                      sizes="64px"
                      quality={20}
                      className="object-cover scale-110 blur-md opacity-30 pointer-events-none"
                    />
                  )}
                  <div
                    className={`relative z-10 w-full h-full ${
                      useContain ? "p-1" : ""
                    }`}
                  >
                    <Image
                      src={thumbSrc}
                      alt={title}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                      className={`${
                        useContain
                          ? "object-contain drop-shadow-2xl"
                          : "object-cover"
                      } ${
                        hasVideo
                          ? "motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                          : ""
                      }`}
                    />
                  </div>

                  {item.comingSoon && (
                    <span className="absolute top-3 right-3 z-20 px-3 py-1 text-[9px] tracking-[0.25em] font-bold bg-purple-950/80 border border-purple-400/40 rounded-full text-purple-200 backdrop-blur-xs font-display select-none">
                      COMING SOON
                    </span>
                  )}

                  {hasVideo && (
                    <>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2.5 right-2.5 z-20 flex items-center justify-center w-8 h-8 rounded-full bg-black/65 border border-white/20 text-white/90 text-[10px] pl-0.5 backdrop-blur-xs group-hover:opacity-0 transition-opacity"
                      >
                        ▶
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-purple-950/25 backdrop-blur-[2px]"
                      >
                        <span className="w-12 h-12 border border-purple-400/40 flex items-center justify-center rounded-full bg-purple-900/65 shadow-[0_0_20px_rgba(168,85,247,0.4)] text-purple-200 text-sm pl-0.5 motion-safe:transition-transform motion-safe:group-hover:scale-110">
                          ▶
                        </span>
                      </span>
                    </>
                  )}
                </div>
              );

              const cardText = (
                <>
                  <h3
                    className={`text-base sm:text-lg font-bold text-gray-100 leading-snug transition-colors ${
                      hasVideo ? "group-hover:text-purple-400" : ""
                    }`}
                  >
                    {title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#94a3b8] uppercase tracking-[0.12em] sm:tracking-[0.18em] mt-1.5 font-medium">
                    {copy[item.roleKey]}
                  </p>
                </>
              );

              if (hasVideo) {
                return (
                  <article key={item.id} className="portfolio-item">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(item)}
                      aria-label={`${title} — ${copy.play_video}`}
                      className="group block w-full text-left cursor-pointer motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-4 rounded-lg"
                    >
                      {cardMedia}
                      {cardText}
                    </button>
                  </article>
                );
              }

              return (
                <article key={item.id} className="portfolio-item">
                  {cardMedia}
                  {cardText}
                </article>
              );
            })}
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-20 py-20 md:py-32 px-5 sm:px-8 bg-transparent border-t border-white/5 text-center"
        >
          <div className="max-w-3xl mx-auto">
            <h2
              id="contact-heading"
              className="text-3xl md:text-4xl font-bold mb-6 md:mb-8 uppercase tracking-widest italic text-white font-display"
            >
              Contact Us
            </h2>
            <p className="text-purple-400 mb-10 md:mb-12 text-lg md:text-xl tracking-tighter font-semibold font-display">
              {copy.contact_msg}
            </p>
            <form
              aria-labelledby="contact-heading"
              method="POST"
              action="/api/contact"
              className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left"
              onSubmit={handleSubmit}
            >
              {/* 스팸 봇 차단용 함정 필드 */}
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div>
                <label
                  htmlFor="contact-name"
                  className="text-xs uppercase tracking-widest text-gray-300 mb-2 block font-display"
                >
                  {copy.form_name}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  maxLength={100}
                  autoComplete="name"
                  enterKeyHint="next"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full min-h-12 bg-white/5 border border-white/15 px-4 py-3 text-base text-white focus:border-purple-400 focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-2 user-invalid:border-red-400/70 transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-phone"
                  className="text-xs uppercase tracking-widest text-gray-300 mb-2 block font-display"
                >
                  {copy.form_phone}
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  required
                  maxLength={40}
                  autoComplete="tel"
                  enterKeyHint="next"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full min-h-12 bg-white/5 border border-white/15 px-4 py-3 text-base text-white focus:border-purple-400 focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-2 user-invalid:border-red-400/70 transition-colors"
                />
              </div>
              <div className="md:col-span-2">
                <label
                  htmlFor="contact-email"
                  className="text-xs uppercase tracking-widest text-gray-300 mb-2 block font-display"
                >
                  {copy.form_email}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full min-h-12 bg-white/5 border border-white/15 px-4 py-3 text-base text-white focus:border-purple-400 focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-2 user-invalid:border-red-400/70 transition-colors"
                />
              </div>
              <div className="md:col-span-2">
                <label
                  htmlFor="contact-message"
                  className="text-xs uppercase tracking-widest text-gray-300 mb-2 block font-display"
                >
                  {copy.form_msg}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={5000}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full min-h-32 bg-white/5 border border-white/15 px-4 py-3 text-base text-white focus:border-purple-400 focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-2 user-invalid:border-red-400/70 transition-colors resize-y"
                />
              </div>
              <div className="md:col-span-2 text-center mt-4">
                <button
                  type="submit"
                  disabled={formStatus === "sending"}
                  className="min-h-12 px-12 py-4 bg-white text-black text-xs font-bold uppercase tracking-[0.25em] hover:bg-gradient-to-r hover:from-purple-500 hover:to-amber-500 hover:text-white transition-colors shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] border border-transparent font-display cursor-pointer disabled:opacity-50 disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-4"
                >
                  {formStatus === "sending" ? copy.form_sending : copy.form_send}
                </button>
                <div role="status" aria-live="polite" className="min-h-6 mt-5">
                  {formStatus === "success" && (
                    <p className="text-purple-300 text-sm tracking-wide">
                      {copy.form_success}
                    </p>
                  )}
                  {formStatus === "error" && (
                    <p className="text-red-400 text-sm tracking-wide">
                      {copy.form_error}
                    </p>
                  )}
                  {formStatus === "rate_limited" && (
                    <p className="text-amber-300 text-sm tracking-wide">
                      {copy.form_rate_limited}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5 py-10 px-6 text-center text-xs tracking-[0.2em] text-gray-500 font-display">
        © <span suppressHydrationWarning>{new Date().getFullYear()}</span> SWINGBY
        Production. All rights reserved.
      </footer>

      {/* Native modal dialog for YouTube playback */}
      <dialog
        ref={dialogRef}
        aria-label={selectedProject?.titles[lang] ?? copy.play_video}
        onClose={() => setSelectedProject(null)}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[min(92vw,72rem)] max-w-6xl bg-transparent p-0 border-0 text-white"
      >
        {selectedProject && selectedYoutubeId && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 pb-3">
              <p className="text-sm sm:text-base font-semibold text-gray-200 truncate">
                {selectedProject.titles[lang]}
              </p>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label={copy.close_modal}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white text-xl cursor-pointer transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-purple-400 focus-visible:outline-offset-2"
              >
                ✕
              </button>
            </div>
            <div className="w-full aspect-video bg-black rounded-lg overflow-hidden shadow-2xl border border-white/10">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${selectedYoutubeId}?autoplay=1&rel=0`}
                title={selectedProject.titles[lang]}
                className="w-full h-full"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
