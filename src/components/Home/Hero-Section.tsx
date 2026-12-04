"use client";

import { useEffect, useState, type PointerEvent } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

const SERIF = "font-['Instrument_Serif','Cormorant_Garamond',Georgia,serif]";
const EASE = [0.22, 1, 0.36, 1] as const;

const LANGUAGES = [
  { name: "Sanskrit", native: "संस्कृत", hello: "नमो नमः", lang: "sa" },
  { name: "English", native: "English", hello: "Hello", lang: "en" },
  { name: "Chinese", native: "中文", hello: "你好", lang: "zh" },
  { name: "Japanese", native: "日本語", hello: "こんにちは", lang: "ja" },
  { name: "Korean", native: "한국어", hello: "안녕하세요", lang: "ko" },
  { name: "Spanish", native: "Español", hello: "Hola", lang: "es" },
  { name: "Latin", native: "Latine", hello: "Salve", lang: "la" },
  { name: "German", native: "Deutsch", hello: "Hallo", lang: "de" },
  { name: "Arabic", native: "العربية", hello: "مرحبا", lang: "ar" },
  { name: "French", native: "Français", hello: "Bonjour", lang: "fr" },
];

/** Position on a circle, in % of the square stage. 0deg = top. */
const polar = (deg: number, radius: number) => {
  const rad = (deg * Math.PI) / 180;
  return {
    x: +(50 + radius * Math.sin(rad)).toFixed(3),
    y: +(50 - radius * Math.cos(rad)).toFixed(3),
  };
};

const LANDMARKS = [
  // pagoda
  { angle: 54, d: "M32 4v8M18 22q14-4 14-10 0 6 14 10zM23 22v10M41 22v10M12 40q20-4 20-8 0 4 20 8zM20 40v18M44 40v18M12 58h40M29 58V48h6v10" },
  // torii gate
  { angle: 126, d: "M6 14q26 8 52 0M10 22h44M17 18l-2 40M47 18l2 40M32 17v13M14 30h36" },
  // colosseum
  { angle: 234, d: "M8 56V26q24-12 48 0v30zM8 36q24-10 48 0M8 46q24-8 48 0M16 56v-6a3 3 0 016 0v6M29 56v-8a3 3 0 016 0v8M42 56v-6a3 3 0 016 0v6" },
  // eiffel tower
  { angle: 306, d: "M32 4v8M32 12q-2 28-16 46M32 12q2 28 16 46M27 26h10M23 40h18M22 58q10-18 20 0" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
      <path d="M4 12l8-8M5 4h7v7" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function LanguageOrbit() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setActive((i) => (i + 1) % LANGUAGES.length), 2600);
    return () => clearInterval(id);
  }, [paused, reduce]);

  // Gentle 3D tilt that follows the cursor
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 80, damping: 18 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), spring);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onLeave = () => {
    px.set(0);
    py.set(0);
    setPaused(false);
  };

  const current = LANGUAGES[active];
  const target = polar(active * 36, 42);

  return (
    <div onPointerMove={onMove} onPointerLeave={onLeave} className="relative mx-auto w-full max-w-[680px] [container-type:inline-size] [perspective:1200px]">
      <motion.div style={{ rotateX, rotateY }} className="relative aspect-square w-full [transform-style:preserve-3d]">
        {/* Ambient glow */}
        <motion.div
          aria-hidden
          animate={reduce ? undefined : { scale: [1, 1.06, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(155,34,38,0.13),rgba(193,154,107,0.08)_45%,transparent_70%)]"
        />

        {/* Rings, globe lines and active connector */}
        <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full overflow-visible">
          <circle cx="50" cy="50" r="42" fill="none" stroke="#9b2226" strokeOpacity="0.18" strokeWidth="0.18" />
          <circle cx="50" cy="50" r="33" fill="none" stroke="#a98467" strokeOpacity="0.28" strokeWidth="0.15" />
          <g fill="none" stroke="#a98467" strokeOpacity="0.22" strokeWidth="0.15">
            <circle cx="50" cy="50" r="24" />
            <ellipse cx="50" cy="50" rx="11" ry="24" />
            <ellipse cx="50" cy="50" rx="24" ry="9" />
            <path d="M26 50h48M50 26v48" />
          </g>
          <motion.line
            key={active}
            x1="50"
            y1="50"
            x2={target.x}
            y2={target.y}
            stroke="#9b2226"
            strokeWidth="0.25"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.55 }}
            transition={{ duration: 0.7, ease: EASE }}
          />
        </svg>

        {/* Orbiting dots */}
        {[
          { r: 48, dur: 60, dir: 1, color: "bg-[#9b2226]", offset: 20 },
          { r: 42, dur: 42, dir: -1, color: "bg-[#a98467]", offset: 160 },
          { r: 33, dur: 28, dir: 1, color: "bg-[#9b2226]", offset: 280 },
        ].map((o) => (
          <motion.div
            key={o.r}
            aria-hidden
            className="pointer-events-none absolute rounded-full border border-dashed border-[#a98467]/15"
            style={{ inset: `${50 - o.r}%` }}
            initial={{ rotate: o.offset }}
            animate={reduce ? undefined : { rotate: o.offset + 360 * o.dir }}
            transition={{ duration: o.dur, repeat: Infinity, ease: "linear" }}
          >
            <span className={`absolute left-1/2 top-0 size-[1.5cqw] -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_0_0.7cqw_rgba(155,34,38,0.08)] ${o.color}`} />
          </motion.div>
        ))}

        {/* Landmarks */}
        {LANDMARKS.map((l, i) => {
          const p = polar(l.angle, 29);
          return (
            <div key={l.angle} aria-hidden className="absolute w-[10.5cqw] -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              <svg viewBox="0 0 64 64" className="w-full text-[#a98467]/75">
                <motion.path
                  d={l.d}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: 0.8 + i * 0.2, ease: "easeInOut" }}
                />
              </svg>
            </div>
          );
        })}

        {/* Center greeting */}
        <div className="absolute inset-[32%] [transform:translateZ(40px)]">
          {!reduce &&
            [0, 1.5].map((delay) => (
              <motion.span
                key={delay}
                aria-hidden
                className="absolute inset-0 rounded-full border border-[#9b2226]/40"
                animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
                transition={{ duration: 3, delay, repeat: Infinity, ease: "easeOut" }}
              />
            ))}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            className="relative flex size-full flex-col items-center justify-center overflow-hidden rounded-full bg-[radial-gradient(circle_at_30%_22%,#b23a3f,#9b2226_45%,#651317)] text-[#fdf8f1] shadow-[0_3cqw_7cqw_-1.5cqw_rgba(101,19,23,0.55),inset_0_0_0_1px_rgba(255,255,255,0.12)]"
          >
            <span aria-hidden className="absolute inset-[7%] rounded-full border border-white/15" />
            <AnimatePresence mode="wait">
              <motion.span
                key={current.lang}
                lang={current.lang}
                dir="auto"
                initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -14, filter: "blur(6px)" }}
                transition={{ duration: 0.35 }}
                className={`${SERIF} whitespace-nowrap text-[6.4cqw] italic leading-[1.3]`}
              >
                {current.hello}.
              </motion.span>
            </AnimatePresence>
            <span className="mt-[1cqw] text-[1.5cqw] uppercase tracking-[0.35em] text-white/75">{current.name}</span>
          </motion.div>
        </div>

        {/* Language chips */}
        {LANGUAGES.map((l, i) => {
          const p = polar(i * 36, 42);
          const isActive = i === active;
          const select = () => {
            setActive(i);
            setPaused(true);
          };
          return (
            <div key={l.name} className="absolute -translate-x-1/2 -translate-y-1/2 [transform-style:preserve-3d]" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.08, ease: EASE }}
              >
                <motion.div
                  animate={reduce ? undefined : { y: [0, i % 2 ? -7 : 7, 0] }}
                  transition={{ duration: 4.5 + (i % 3), repeat: Infinity, ease: "easeInOut" }}
                >
                  <motion.button
                    type="button"
                    aria-pressed={isActive}
                    onPointerEnter={select}
                    onPointerLeave={() => setPaused(false)}
                    onFocus={select}
                    onBlur={() => setPaused(false)}
                    onClick={select}
                    animate={{ scale: isActive ? 1.12 : 1 }}
                    whileTap={{ scale: 0.96 }}
                    className={`flex w-[18.5cqw] cursor-pointer flex-col items-center rounded-full border py-[1.5cqw] backdrop-blur-md transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b2226] ${
                      isActive
                        ? "border-[#9b2226] bg-[#9b2226] text-white shadow-[0_1.8cqw_3.5cqw_-1cqw_rgba(155,34,38,0.6)]"
                        : "border-white bg-white/75 text-[#4a2323] shadow-[0_1.5cqw_3.5cqw_-1.5cqw_rgba(110,60,40,0.35)]"
                    }`}
                  >
                    <span className={`${SERIF} text-[clamp(11px,3.1cqw,21px)] leading-tight`}>{l.name}</span>
                    <span lang={l.lang} dir="auto" className="text-[clamp(9px,2cqw,13px)] italic leading-snug opacity-75">
                      {l.native}
                    </span>
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate overflow-hidden bg-[#fbf6ef] text-[#262322]">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_45%,rgba(232,196,172,0.35),transparent_55%)]" />

        <div className="mx-auto grid min-h-[min(100svh,880px)] max-w-[1440px] items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:px-16 xl:px-24">
          <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
            <motion.div variants={fadeUp} className="flex items-center gap-4">
              <span className="h-px w-12 bg-[#9b2226]" />
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8a7565]">The Language Landscapes</span>
            </motion.div>

            <h1 className={`${SERIF} mt-8 text-[clamp(3rem,13vw,4.5rem)] lg:text-[clamp(3rem,5.2vw,5.6rem)] leading-[0.94] tracking-[-0.025em]`}>
              <motion.span variants={fadeUp} className="block">Step in curious,</motion.span>
              <motion.span variants={fadeUp} className="block">
                step out{" "}
                <span className="text-[#9b2226]">multilingual.</span>
              </motion.span>
            </h1>

            <motion.p variants={fadeUp} className={`${SERIF} mt-6 text-[clamp(1.8rem,3.2vw,3.25rem)] leading-tight text-[#9b2226]`}>
              Unity through language.
            </motion.p>

            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-[1.8] text-[#4b4542] sm:text-lg">
              Language, in all its forms - spoken and unspoken - serves as a bridge to understanding oneself and the world. From music to gestures, dance, film, theatre and even silence, every form of human expression carries the depth of language. It&rsquo;s what transforms experience into meaning, and meaning into understanding. Join us and start your journey to find yourself.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
              <motion.a
                href="#programs"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex items-center gap-4 overflow-hidden bg-[#9b2226] px-8 py-4 font-medium text-white shadow-[0_16px_30px_-14px_rgba(155,34,38,0.7)]"
              >
                <span aria-hidden className="absolute inset-0 -translate-x-full bg-[#74171b] transition-transform duration-500 group-hover:translate-x-0" />
                <span className="relative">Explore Our Programs</span>
                <span className="relative"><Arrow /></span>
              </motion.a>

              <a href="#story" className="group inline-flex items-center gap-4 font-medium">
                <span>Discover Our Story</span>
                <Arrow />
              </a>
            </motion.div>
          </motion.div>

          <LanguageOrbit />
        </div>
      </section>
    </MotionConfig>
  );
}