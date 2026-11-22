
export interface ProgramTestimonial {
  quote: string;
  name?: string;
  author?: string;
  approved?: boolean;
}

export interface Program {
  id: string;
  number: string;
  title: string;
  headline: string;
  description: string;
  whyStepIn?: string;
  whatOffers?: string;
  features: string[];
  journey: string[];
  outcomes: string[];
  testimonials: ProgramTestimonial[];
  cta: string;
}

export const programs: Program[] = [
  {
    id: "tef-tcf",
    number: "01",
    title: "Immigration Based Examinations – TEF & TCF",
    headline: "Prepare with purpose. Progress with confidence.",
    description:
      "Get expert training with targeted practice and tips for TEF and TCF exams, required for immigration to French-speaking regions.",
    whyStepIn:
      "Immigration exams like TEF and TCF are more than just language tests, they are gateways to building a new life in French-speaking regions. Scoring well is essential not only for visa eligibility but also for proving your ability to adapt, integrate, and thrive in a new environment. Many learners struggle with time limits, tricky formats, and test anxiety, which is why guided preparation becomes invaluable. This program is for anyone who dreams of new beginnings abroad and needs structured, reliable support to get there.",
    whatOffers:
      "We provide targeted training that focuses on the exact skills needed to succeed: listening, reading, speaking, and writing. With exam-specific strategies, practice drills, and personalised feedback, we ensure you are prepared for every section.",
    features: [
      "Listening comprehension",
      "Reading comprehension",
      "Written expression",
      "Oral expression",
    ],
    journey: [
      "We assess your current level and set clear goals.",
      "Sessions focus on individual learning needs and areas of improvement.",
      "Mock exams simulate real test conditions to build confidence.",
      "Mock Speaking Sessions for better articulation.",
      "Strategy sessions share tips to maximize scores and manage time.",
    ],
    outcomes: [
      "Gain confidence in test-taking.",
      "Mastery of TEF/TCF question formats.",
      "High performance across all sections.",
    ],
    testimonials: [
      {
        quote:
          "I was nervous about the TCF exam, but the personalized attention and clear feedback at TLL made all the difference. The sessions were structured, yet flexible to my pace. Highly recommend!",
        author: "Priya Patel",
        name: "Priya Patel",
        approved: true,
      },
      {
        quote:
          "What I loved most was the balance of grammar drills and real-life practice. The toolkit and resources were so well-organized, and the faculty was always available to guide me. I couldn't have done it without TLL!",
        author: "Samiksha Gandhi",
        name: "Samiksha Gandhi",
        approved: true,
      },
    ],
    cta: "Reserve your spot today",
  },
  {
    id: "delf",
    number: "02",
    title: "DELF (French Studies)",
    headline: "Build your proficiency. Earn your recognition.",
    description:
      "Enroll in our DELF preparation courses to certify your French skills for academics or jobs. Our structured lessons and mock tests are designed to help you succeed.",
    whyStepIn:
      "The DELF certification opens doors to international academic, professional, and personal opportunities. It validates French proficiency, strengthens a résumé, and gives learners a competitive edge. More importantly, preparing for DELF goes beyond learning grammar and vocabulary - it builds the confidence to use French in real-life situations. Ready to take your French beyond the classroom? This course is the place to begin!",
    whatOffers:
      "We provide structured lessons aligned with DELF A1–B2 levels, paired with vocabulary boosters and intensive practice for listening, reading, writing, and speaking.",
    features: [
      "Listening comprehension",
      "Reading comprehension",
      "Written expression",
      "Oral expression",
      "Vocabulary and grammar development",
    ],
    journey: [
      "Systematic learning following the DELF framework.",
      "Practice with authentic exam-oriented content.",
      "Regular evaluations for progress tracking.",
      "Mock Speaking Sessions for better articulation.",
      "Guided feedback sessions help strengthen skills and address areas that need improvement.",
    ],
    outcomes: [
      "DELF certification readiness.",
      "Stronger command of French across all skills.",
      "Confidence in real-world communication.",
      "Opportunities in global academics and careers.",
    ],
    testimonials: [
      {
        quote:
          "I wanted DELF to boost my career profile, and TLL helped me every step of the way. The classes were practical, the resources were excellent, and I cleared my exam with ease.",
        author: "Arjun Parikh",
        name: "Arjun Parikh",
        approved: true,
      },
      {
        quote:
          "What stood out was the cultural immersion TLL added to the lessons. It wasn't just exam prep, it was learning to live the language. My DELF results were beyond what I expected!",
        author: "Ravi Kalmani",
        name: "Ravi Kalmani",
        approved: true,
      },
    ],
    cta: "Reserve your spot today",
  },
  {
    id: "kids-program",
    number: "03",
    title: "Kids Program",
    headline: "Little learners. Bigger worlds.",
    description:
      "Learning languages energizes the brain: strengthening memory, focus, and problem-solving while building lasting resilience.",
    whyStepIn:
      "Children are natural language learners - their minds soak up sounds, words, and patterns effortlessly. Early exposure builds not only fluency but also cognitive skills, creativity, and cultural openness. Our Kids Program goes beyond language learning; we focus on nurturing curiosity and confidence from the very start of their journey. In childhood, the mind soaks up words and patterns with natural ease, whereas in adulthood, the journey takes more effort, yet stronger reasoning and motivation often lead to mastery and deeper cultural understanding.",
    whatOffers:
      "Our Kids’ program uses playful, interactive methods - stories, games, songs, and role-plays - to make language learning fun and effective.",
    features: [
      "Stories and storytelling",
      "Games and activities",
      "Songs and audio-visual learning",
      "Role-plays and conversations",
      "Progressive vocabulary and grammar",
    ],
    journey: [
      "Immersive sessions designed to make learning seem fun.",
      "Visual and audio tools to support memory and focus.",
      "Progressive vocabulary and grammar learning in context.",
      "Supportive environment that encourages curiosity.",
    ],
    outcomes: [
      "Early multilingual ability.",
      "Stronger memory, focus, and problem-solving skills.",
      "Confidence in expressing themselves in another language.",
      "A lifelong love for language learning.",
    ],
    testimonials: [
      {
        quote:
          "I was amazed when my 7-year-old started greeting us in French at the breakfast table. TLL makes learning fun and interactive. My child looks forward to every class!",
        author: "Radhika Majithia",
        name: "Radhika Majithia",
        approved: true,
      },
      {
        quote:
          "What impressed me most was how quickly my son started forming simple sentences. The program balances fun with real learning, and it shows!",
        author: "Kunal Rao",
        name: "Kunal Rao",
        approved: true,
      },
    ],
    cta: "Reserve your child's spot",
  },
  {
    id: "corporate-training",
    number: "04",
    title: "Corporate Training Program",
    headline: "Where language meets leadership.",
    description:
      "Where language meets leadership - learn to think, work, and connect in French. Transform everyday communication into opportunities across borders.",
    whyStepIn:
      "French connects you to over 300 million speakers across continents, from Paris to Montreal to Dakar. It’s the language of diplomacy, design, and deal-making. Learning means being ready: for that new client, that overseas project, or that global boardroom where ideas flow in more than one language.",
    whatOffers:
      "In today’s fast-moving world, language isn’t just about communicating; it’s about connecting, collaborating, and creating impact. This programme is designed to help professionals step confidently into the global arena to open doors and build trust. Whether you’re expanding into francophone markets, working with international clients, or simply looking to strengthen your team’s edge, this course is focused on making French a part of your professional DNA.",
    features: [
      "Business communication and professional writing",
      "Industry-focused vocabulary for finance, IT, hospitality and healthcare",
      "Presentations and negotiation skills",
      "Cross-cultural communication",
      "French workplace etiquette",
      "Flexible training formats",
    ],
    journey: [
      "Business Communication: Write sharper emails, give persuasive presentations, and negotiate with nuance.",
      "Industry-Focused Modules: Learn the words that matter in your world, whether it’s finance, IT, hospitality, or healthcare.",
      "Cultural Intelligence: Go beyond grammar. Understand etiquette, tone, and the unspoken cues of the francophone workplace.",
      "Flexible Learning: Choose your format, we adapt to your team’s rhythm.",
    ],
    outcomes: [
      "Communicate confidently in real workplace settings.",
      "Understand French business etiquette and culture.",
      "Build cross-cultural awareness and global sensitivity.",
      "Network effectively with international professionals.",
      "Develop leadership and collaboration through language.",
    ],
    testimonials: [
      {
        quote:
          "As a senior consultant, I often had to sit in on meetings with our French partners. After the course, I could lead presentations confidently and handle negotiations in French. It's a skill that's opened doors across our European offices.",
        author: "Anirudh Mehta",
        name: "Anirudh Mehta",
        approved: true,
      },
      {
        quote:
          "Beyond language, this program taught us how to think cross-culturally. Our communication with partners in Canada and Europe feels more natural and respectful now. It's transformed our global outlook.",
        author: "Nandita Rao",
        name: "Nandita Rao",
        approved: true,
      },
    ],
    cta: "Discuss corporate training",
  },
  {
    id: "teachers-training",
    number: "05",
    title: "Teachers Training Program",
    headline: "Inspire learners. Shape language journeys.",
    description:
      "Interested in teaching languages? Our program equips you with the skills and resources to become a confident instructor.",
    whyStepIn:
      "Teaching a language requires more than knowing it. It requires passion, pedagogy and practice. Our program equips aspiring and practising educators with the skills and resources needed to become confident and impactful language instructors. It is designed for those who want to refine their teaching methods, gain professional recognition and explore opportunities in language education.",
    whatOffers:
      "Interested in teaching languages? Our program equips you with the skills and resources to become a confident instructor.",
    features: [
      "Language teaching methodologies",
      "Classroom management",
      "Digital tools for education",
      "Lesson planning and curriculum development",
      "Student engagement strategies",
      "Practical teaching assignments",
    ],
    journey: [
      "Training modules designed by experienced educators.",
      "Practical teaching assignments and peer reviews.",
      "Tools for lesson planning and student engagement.",
      "Digital tools for language education.",
      "Guidance on building a career in language teaching.",
    ],
    outcomes: [
      "Pedagogical and methodological expertise.",
      "Confidence in teaching across diverse age groups.",
      "Practical classroom management and lesson-planning skills.",
      "Professional credibility as a modern language instructor.",
    ],
    testimonials: [],
    cta: "Enquire about teacher training",
  },
  {
    id: "explore-languages",
    number: "06",
    title: "Explore more languages with us",
    headline: "One world. Many languages. Endless possibilities.",
    description:
      "Begin your journey into multilingual learning. Along with French, we offer other languages too.",
    whyStepIn:
      "At TLL, we believe multilingualism connects cultures and creates opportunities. Beyond French, we offer a spectrum of global languages that broaden cultural awareness, strengthen cognitive skills, and enhance professional opportunities. Our program invites learners to explore new languages, embrace diverse cultures, and open doors to personal, academic, and career growth.",
    whatOffers:
      "Explore additional languages tailored to your interests and goals — whether it’s a hobby, for travel, academics, or career advancement.",
    features: [
      "Beginner-friendly introductions to grammar and vocabulary",
      "Culturally immersive sessions",
      "Real-life communication practice",
      "Learning roadmaps customised to your interests",
      "Access to diverse learning resources and expert instructors",
    ],
    journey: [
      "Beginner-friendly introductions to grammar and vocabulary.",
      "Culturally immersive sessions with real-life context.",
      "Learning roadmaps customised for each language.",
      "Access to diverse resources and expert instructors.",
    ],
    outcomes: [
      "A multilingual edge in academics and career.",
      "Broader cultural awareness.",
      "Strong communication skills across borders.",
      "A lifelong habit of global learning.",
    ],
    testimonials: [],
    cta: "Discover more languages",
  },
];
