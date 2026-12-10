
"use client";

import { motion } from "framer-motion";

const differentiators = [
  {
    number: "01",
    title: "Learning with inclusion",
    description:
      "We believe language education should be accessible and welcoming. TLL's philosophy recognises that every learner deserves the opportunity to discover and express themselves.",
  },
  {
    number: "02",
    title: "Language beyond words",
    description:
      "Language is also culture, identity and human connection. We encourage learners to explore the perspectives and expressions that make communication meaningful.",
  },
  {
    number: "03",
    title: "A holistic approach",
    description:
      "Listening, speaking, reading, writing and grammar come together to build a more complete understanding of a language.",
  },
  {
    number: "04",
    title: "Learning for different goals",
    description:
      "From young learners and examination candidates to educators and professionals, TLL offers different learning pathways for different aspirations.",
  },
];

const values = [
  {
    title: "Understand",
    description: "Discover the meaning behind language.",
  },
  {
    title: "Express",
    description: "Develop confidence in communication.",
  },
  {
    title: "Connect",
    description: "Build bridges across cultures.",
  },
];

export default function WhyChooseTLLSection() {
  return (
    <section
      id="why-tll"
      className="overflow-hidden bg-[#292624] px-5 py-24 text-[#F8F5EF] sm:px-8 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <h2 className="max-w-3xl font-[family-name:var(--font-heading)] text-5xl leading-[1.05] text-[#F8F5EF] sm:text-6xl lg:text-7xl">
              More than learning.
              <br />
              <span className="text-[#D9C6A5]">
                A way of connecting.
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="max-w-lg pb-1 text-base leading-8 text-[#D8CEC2] lg:ml-auto"
          >
            At The Language Landscapes, we see language as more than a
            subject to study. It is a way to understand ourselves, appreciate
            others and find our place in a connected world.
          </motion.p>
        </div>

        {/* Main philosophy panel */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mb-8 overflow-hidden rounded-sm border border-white/10 bg-[#040708] p-8 sm:p-12 lg:p-16"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-8 -top-8 h-64 w-64 rounded-full border border-white/10" />

          <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center">
            <div>
              <span className="mb-6 block text-xs uppercase tracking-[0.2em] text-[#B32625]">
                Our teaching philosophy
              </span>

              <h3 className="max-w-xl font-[family-name:var(--font-heading)] text-4xl leading-tight text-[#FFFFFF] sm:text-5xl lg:text-6xl">
                Every learner has a voice.
                <span className="text-[#B32625]">
                  {" "}Every voice matters.
                </span>
              </h3>

              <p className="mt-7 max-w-xl text-sm leading-8 text-[#FFFFFF]/80 sm:text-base">
                We believe that learning should create opportunities to
                understand, communicate and participate. Our philosophy
                places the learner at the heart of the experience and
                celebrates the many ways people engage with language.
              </p>
            </div>

            <div className="space-y-0">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="flex items-center gap-5 py-6 first:pt-0 last:pb-0"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-xs font-semibold text-[#B32625]">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="font-[family-name:var(--font-heading)] text-2xl text-[#FFFFFF]">
                      {value.title}
                    </h4>
                    <p className="mt-1 text-sm text-[#FFFFFF]/65">
                      {value.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Differentiators */}
        <div className="mb-10 mt-20">
          <span className="mb-4 block text-xs font-semibold uppercase tracking-[0.2em] text-[#B32625]">
            What makes the difference
          </span>

          <h3 className="max-w-2xl font-[family-name:var(--font-heading)] text-4xl leading-tight text-[#F8F5EF] sm:text-5xl">
            A thoughtful approach at every step.
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {differentiators.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-sm border border-white/10 bg-white/[0.035] p-7 transition-all duration-300 hover:border-[#D9C6A5]/40 hover:bg-white/[0.07] sm:p-9"
            >
              <div className="mb-9 flex items-center justify-between">
                <span className="h-2.5 w-2.5 rounded-full bg-[#B32625]" />

                <span className="font-body text-2xl text-[#7A6340]">
                  {item.number}
                </span>
              </div>

              <h4 className="mb-4 font-[family-name:var(--font-heading)] text-3xl text-[#F8F5EF] sm:text-4xl">
                {item.title}
              </h4>

              <p className="max-w-lg text-sm leading-8 text-[#C2B7AC]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Closing statement */}
        <div className="mt-20 pt-10">
          <div className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <span className="mb-4 block text-xs uppercase tracking-[0.2em] text-[#B32625]">
                The TLL promise
              </span>

              <p className="max-w-3xl font-body text-3xl font-normal leading-snug text-[#F8F5EF] sm:text-4xl">
                Step in curious.
                <span className="text-[#D9C6A5]">
                  {" "}Step out multilingual.
                </span>
              </p>
            </div>

            <a
              href="#contact"
              className="group inline-flex w-fit items-center gap-3 rounded-sm bg-[#FFFFFF] px-6 py-3.5 text-sm font-semibold text-[#040708] transition-colors hover:bg-[#B32625] hover:text-[#FFFFFF]"
            >
              Begin your journey
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
