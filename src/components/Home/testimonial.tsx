
import React from 'react'
import Link from 'next/link'

const testimonials = [
  {
    quote:
      'I was nervous about the TCF exam, but the personalized attention and clear feedback at TLL made all the difference. The sessions were structured, yet flexible to my pace. Highly recommend!',
    name: 'Priya Patel',
    featured: true,
  },
  {
    quote:
      "What I loved most was the balance of grammar drills and real-life practice. The toolkit and resources were so well-organized, and the faculty was always available to guide me. I couldn't have done it without TLL!",
    name: 'Samiksha Gandhi',
  },
  {
    quote:
      'I wanted DELF to boost my career profile, and TLL helped me every step of the way. The classes were practical, the resources were excellent, and I cleared my exam with ease.',
    name: 'Arjun Parikh',
  },
  {
    quote:
      "What stood out was the cultural immersion TLL added to the lessons. It wasn't just exam prep, it was learning to live the language. My DELF results were beyond what I expected!",
    name: 'Ravi Kalmani',
  },
]

export default function Testimonial() {
  return (
    <section className="relative overflow-hidden bg-[#F7F5F0] px-5 py-16 sm:px-8 sm:py-24 md:px-10 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-[1440px]">

        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end md:gap-8">

          <div className="max-w-2xl">
            <h2 className="font-heading text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#24211F]">
              Stories of learning.
              <br />
              <span className="text-[#000000]">
                Journeys of growth.
              </span>
            </h2>
          </div>

          <p className="max-w-sm font-body text-sm font-normal leading-7 text-[#514A45] sm:text-base md:pb-1">
            Every learner has a story. Discover how language learning has
            helped our students build confidence, achieve their goals and
            see the world differently.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-sm border border-[#E7E0D7] bg-[#EFE9DF] p-6 transition-all duration-500 hover:border-[#B32625]/40 hover:bg-[#F0E8DD] sm:p-8 md:p-9 ${
                testimonial.featured
                  ? 'md:col-span-2 lg:min-h-[240px]'
                  : 'min-h-[220px] sm:min-h-[250px]'
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="font-body text-xs font-semibold tracking-wider text-[#7A6340]">
                  0{index + 1}
                </span>
              </div>

              <div className={`my-6 sm:my-8 ${testimonial.featured ? 'max-w-4xl' : ''}`}>
                <blockquote className="font-body text-sm font-normal leading-7 text-[#302B27] sm:text-base sm:leading-8">
                  {testimonial.quote}
                </blockquote>
              </div>

              <div className="flex items-center justify-between pt-4">
                <div>
                  <p className="font-body text-base font-normal text-[#000000]">
                    {testimonial.name}
                  </p>
                  <span className="mt-1 block font-body text-xs font-normal uppercase tracking-[0.16em] text-[#635B53]">
                    TLL Learner
                  </span>
                </div>
              </div>
            </article>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center pt-10 text-center sm:mt-16 sm:pt-12">
          <span className="mb-4 font-body text-xs font-normal uppercase tracking-[0.2em] text-[#635B53]">
            Your story could be next
          </span>

          <h3 className="font-heading text-3xl font-semibold text-[#000000] md:text-4xl">
            Begin your language journey.
          </h3>

          <Link
            href="/programs#all-programs"
            className="mt-7 inline-flex min-h-11 items-center gap-3 rounded-sm bg-[#000000] px-7 py-3.5 font-body text-sm font-semibold text-white transition-all duration-300 hover:bg-[#B32625]"
          >
            Explore Our Programs
          </Link>
        </div>

      </div>
    </section>
  )
}
