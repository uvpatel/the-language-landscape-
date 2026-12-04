
"use client";

import { motion, useReducedMotion } from "motion/react";

const languages = [
  { name: "Sanskrit", native: "संस्कृत", x: 54, y: 5 },
  { name: "French", native: "Français", x: 31, y: 18 },
  { name: "English", native: "English", x: 79, y: 21 },
  { name: "Arabic", native: "العربية", x: 12, y: 38 },
  { name: "Chinese", native: "中文", x: 85, y: 43 },
  { name: "German", native: "Deutsch", x: 7, y: 60 },
  { name: "Japanese", native: "日本語", x: 88, y: 67 },
  { name: "Latin", native: "Latine", x: 24, y: 81 },
  { name: "Korean", native: "한국어", x: 75, y: 88 },
  { name: "Spanish", native: "Español", x: 52, y: 97 },
];

const landmarks = [
  { name: "eiffel", x: 20, y: 13, width: 62, rotate: -2 },
  { name: "pagoda", x: 89, y: 29, width: 75, rotate: 3 },
  { name: "colosseum", x: 20, y: 69, width: 85, rotate: -4 },
  { name: "torii", x: 78, y: 64, width: 80, rotate: 0 },
  { name: "temple", x: 73, y: 81, width: 85, rotate: 2 },
  { name: "temple2", x: 40, y: 88, width: 70, rotate: -2 },
];

function Landmark({ type }: { type: string }) {
  const fill = "#A88E76";

  if (type === "eiffel") {
    return (
      <svg viewBox="0 0 100 160" fill="none">
        <g stroke={fill} strokeWidth="3" strokeLinecap="round">
          <path d="M50 5 L42 65 L14 150 M50 5 L58 65 L86 150 M14 150 H86" />
          <path d="M35 93 H65 M24 123 H76 M39 65 H61 M31 105 L69 105 M42 65 L58 93 M58 65 L42 93 M14 150 L50 65 L86 150" />
          <path d="M50 5 V150 M35 93 L65 123 M65 93 L35 123" />
        </g>
        <path d="M45 150 L50 137 L55 150Z" fill={fill} />
      </svg>
    );
  }

  if (type === "pagoda" || type === "temple" || type === "temple2") {
    return (
      <svg viewBox="0 0 130 110" fill="none">
        <g fill={fill}>
          <path d="M65 5 L68 15 H62Z" />
          <path d="M42 24 Q65 12 88 24 L105 30 Q65 35 25 30Z" opacity=".85" />
          <path d="M49 30 H81 V48 H49Z" />
          <path d="M35 48 Q65 35 95 48 L115 54 Q65 59 15 54Z" />
          <path d="M43 57 H87 V72 H43Z" />
          <path d="M28 72 Q65 60 102 72 L125 79 Q65 84 5 79Z" />
          <path d="M38 82 H92 V104 H38Z" opacity=".75" />
          <path d="M55 24 V104 M75 24 V104" fill="none" stroke="#F8F5EF" strokeWidth="2" opacity=".5" />
        </g>
      </svg>
    );
  }

  if (type === "colosseum") {
    return (
      <svg viewBox="0 0 150 95" fill="none">
        <path d="M10 27 Q75 -2 140 27 L132 88 H18Z" fill={fill} opacity=".75" />
        <path d="M10 27 Q75 -2 140 27" stroke={fill} strokeWidth="5" />
        {[28, 50, 72, 94, 116].map((x) => (
          <g key={x} fill="#F8F5EF" opacity=".85">
            <path d={`M${x} 42 Q${x + 8} 28 ${x + 16} 42 V64 H${x}Z`} />
            <path d={`M${x} 69 Q${x + 8} 55 ${x + 16} 69 V87 H${x}Z`} />
          </g>
        ))}
        <path d="M15 87 H135" stroke={fill} strokeWidth="4" />
      </svg>
    );
  }

  if (type === "torii") {
    return (
      <svg viewBox="0 0 130 110" fill="none">
        <g fill={fill}>
          <path d="M12 17 Q65 3 118 17 L113 25 Q65 15 17 25Z" />
          <path d="M22 29 H108 V36 H22Z" />
          <path d="M34 31 H43 V101 H34Z M87 31 H96 V101 H87Z" />
          <path d="M23 43 H107 V48 H23Z" opacity=".65" />
        </g>
      </svg>
    );
  }

  return null;
}

export default function TLLHero() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduceMotion ? 0 : 0.85,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F8F5EF] text-[#292624]">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-[10%] h-[600px] w-[600px] rounded-full bg-[#E9D8C8]/20 blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#B32526]/[0.025] blur-[120px]" />
      </div>

      <section className="relative mx-auto grid min-h-screen max-w-[1600px] items-center gap-8 px-6 py-14 md:px-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-0 lg:px-[6.2%] lg:py-12">

        {/* LEFT CONTENT */}
        <div className="relative z-10 max-w-[790px]">

          <motion.div
            {...reveal(0.1)}
            className="mb-10 flex items-center gap-4"
          >
            <span className="h-px w-12 bg-[#9F2529]" />
            <span className="text-[11px] font-semibold tracking-[0.25em] text-[#88776A]">
              THE LANGUAGE LANDSCAPES
            </span>
          </motion.div>

          <motion.h1
            {...reveal(0.2)}
            className="font-serif text-[clamp(3.4rem,6.1vw,6.5rem)] leading-[0.99] tracking-[-0.065em]"
          >
            Step in curious,
            <br />
            step out{" "}
            <span className="italic text-[#9F2529]">
              multilingual.
            </span>
          </motion.h1>

          <motion.h2
            {...reveal(0.35)}
            className="mt-7 font-serif text-[clamp(2rem,3.2vw,3.1rem)] leading-tight tracking-[-0.045em] text-[#9F2529]"
          >
            Unity through language.
          </motion.h2>

          <motion.p
            {...reveal(0.5)}
            className="mt-8 max-w-[620px] text-[16px] leading-[2] tracking-[-0.02em] text-[#514C47] md:text-[17px]"
          >
            Language, in all its forms - spoken and unspoken - serves as a
            bridge to understanding oneself and the world. From music to
            gestures, dance, film, theatre and even silence, every form of
            human expression carries the depth of language. It&apos;s what
            transforms experience into meaning, and meaning into
            understanding. Join us and start your journey to find yourself.
          </motion.p>

          <motion.div
            {...reveal(0.65)}
            className="mt-11 flex flex-wrap items-center gap-8"
          >
            <a
              href="/programs"
              className="group inline-flex items-center gap-5 bg-[#9F2529] px-8 py-[19px] text-[14px] font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#801D22] hover:shadow-[0_12px_35px_rgba(159,37,41,0.2)]"
            >
              Explore Our Programs
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>

            <a
              href="/about"
              className="group inline-flex items-center gap-3 text-[15px] font-medium"
            >
              <span className="border-b border-[#9F2529] pb-1">
                Discover Our Story
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>
          </motion.div>
        </div>

        {/* RIGHT LANGUAGE ILLUSTRATION */}
        <div className="relative mx-auto aspect-square w-full max-w-[700px] lg:ml-auto lg:mr-[-3%]">

          {/* Outer orbit */}
          <motion.div
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[4%] rounded-full border border-[#C8B29C]/45"
          >
            <span className="absolute left-[9%] top-[40%] h-2.5 w-2.5 rounded-full bg-[#A98B69]" />
            <span className="absolute right-[8%] top-[57%] h-2.5 w-2.5 rounded-full bg-[#A98B69]" />
          </motion.div>

          {/* Second orbit */}
          <motion.div
            animate={reduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 95, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[13%] rounded-full border border-[#D1BDA9]/65"
          >
            <span className="absolute left-[12%] top-[19%] h-2 w-2 rounded-full bg-[#9F2529]" />
            <span className="absolute bottom-[14%] right-[17%] h-2 w-2 rounded-full bg-[#9F2529]" />
          </motion.div>

          {/* Inner orbit */}
          <div className="absolute inset-[23%] rounded-full border border-[#D7C7B8]/60" />

          {/* Globe */}
          <div className="absolute inset-[23%] overflow-hidden rounded-full border border-[#E0D2C4] bg-[radial-gradient(circle_at_40%_35%,#FFF9F3_0%,#F2E7DC_62%,#E9DCCF_100%)] shadow-[0_25px_80px_rgba(105,76,53,0.10)]">

            {/* Globe grid and continents */}
            <svg
              viewBox="0 0 400 400"
              className="absolute inset-0 h-full w-full opacity-[0.32]"
              fill="none"
              aria-hidden="true"
            >
              <g stroke="#B8A18B" strokeWidth="1">
                <circle cx="200" cy="200" r="185" />
                <ellipse cx="200" cy="200" rx="85" ry="185" />
                <ellipse cx="200" cy="200" rx="145" ry="185" />
                <ellipse cx="200" cy="200" rx="185" ry="70" />
                <ellipse cx="200" cy="200" rx="185" ry="125" />
                <path d="M15 200H385 M200 15V385" />
              </g>

              <g fill="#B49B83">
                <path d="M65 96 L93 67 L130 72 L148 99 L174 108 L184 135 L160 157 L146 181 L119 172 L101 145 L73 137Z" />
                <path d="M130 183 L159 174 L177 193 L171 230 L153 270 L139 315 L121 280 L126 240 L111 213Z" />
                <path d="M206 84 L238 70 L274 82 L291 107 L327 115 L343 145 L318 161 L289 146 L270 171 L241 159 L220 132Z" />
                <path d="M231 181 L267 167 L302 182 L321 218 L305 260 L281 293 L251 275 L237 237 L211 215Z" />
                <path d="M315 300 L340 290 L359 312 L344 337 L321 329Z" />
              </g>
            </svg>

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_40%,rgba(151,112,79,0.07)_100%)]" />
          </div>

          {/* Landmark illustrations */}
          {landmarks.map((landmark) => (
            <motion.div
              key={landmark.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.48, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8 }}
              style={{
                left: `${landmark.x}%`,
                top: `${landmark.y}%`,
                width: landmark.width,
                rotate: `${landmark.rotate}deg`,
              }}
              className="pointer-events-none absolute z-[5] drop-shadow-[0_8px_9px_rgba(94,65,42,0.12)]"
            >
              <Landmark type={landmark.name} />
            </motion.div>
          ))}

          {/* Additional atmospheric light */}
          <div className="absolute left-[31%] top-[28%] h-[40%] w-[40%] rounded-full bg-[#FFF9F2]/40 blur-[35px]" />

          {/* Central Hello */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="absolute left-1/2 top-1/2 z-10 flex aspect-square w-[34%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#C75D5B]/30 bg-[#9F2529] text-white shadow-[0_20px_65px_rgba(126,29,34,0.24)]"
          >
            <span className="font-serif text-[clamp(2rem,4.5vw,4rem)] italic tracking-[-0.06em]">
              Hello.
            </span>
            <span className="mt-1 text-[9px] tracking-[0.4em] text-white/80 md:text-[10px]">
              LANGUAGES
            </span>
          </motion.div>

          {/* Language pills */}
          {languages.map((language, index) => (
            <motion.div
              key={language.name}
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              animate={
                reduceMotion
                  ? { opacity: 1, scale: 1, y: 0 }
                  : {
                      opacity: 1,
                      scale: 1,
                      y: [0, -4, 0],
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.7, delay: 0.8 + index * 0.1 },
                      scale: { duration: 0.7, delay: 0.8 + index * 0.1 },
                      y: {
                        duration: 4 + (index % 3),
                        delay: index * 0.25,
                        repeat: Infinity,
                        ease: "easeInOut",
                      },
                    }
              }
              whileHover={reduceMotion ? undefined : {
                scale: 1.07,
                zIndex: 30,
                boxShadow: "0 14px 35px rgba(85,57,39,0.16)",
              }}
              style={{
                left: `${language.x}%`,
                top: `${language.y}%`,
              }}
              className="absolute z-20 flex min-w-[100px] -translate-x-1/2 -translate-y-1/2 cursor-default flex-col items-center rounded-full border border-white/80 bg-[#FFFCF8]/90 px-4 py-3 shadow-[0_8px_25px_rgba(85,57,39,0.09)] backdrop-blur-md md:min-w-[116px] md:px-5 md:py-3.5"
            >
              <span className="text-[14px] font-medium tracking-[-0.035em] text-[#302A25] md:text-[16px]">
                {language.name}
              </span>
              <span className="mt-0.5 font-serif text-[12px] italic text-[#76665B] md:text-[13px]">
                {language.native}
              </span>
            </motion.div>
          ))}

          {/* Decorative stars */}
          {[
            { x: 15, y: 12 },
            { x: 88, y: 12 },
            { x: 5, y: 49 },
            { x: 94, y: 53 },
            { x: 16, y: 93 },
            { x: 80, y: 94 },
          ].map((point, i) => (
            <motion.span
              key={i}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      opacity: [0.3, 0.85, 0.3],
                      scale: [0.8, 1.2, 0.8],
                    }
              }
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.4,
              }}
              style={{
                left: `${point.x}%`,
                top: `${point.y}%`,
              }}
              className="absolute z-[6] h-2.5 w-2.5 rounded-full bg-[#9F2529]"
            />
          ))}

          {/* Small decorative star shapes */}
          <span className="absolute left-[15%] top-[12%] text-xl text-[#C7B29C]">
            ✦
          </span>
          <span className="absolute right-[8%] bottom-[17%] text-sm text-[#C7B29C]">
            ✧
          </span>
        </div>
      </section>
    </main>
  );
}
