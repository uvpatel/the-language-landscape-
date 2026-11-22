# The Language Landscapes — Website Content Directory (`content.md`)

This document provides a comprehensive, section-by-section inventory of all text content, headlines, supporting copy, interactive elements, testimonials, team profiles, program details, FAQs, and legal policies across **The Language Landscapes** website.

---

## Table of Contents

1. [Global Elements](#global-elements)
   - [Navbar (Header)](#1-navbar-header)
   - [Footer](#2-footer)
2. [Home Page (`/`)](#home-page-)
   - [Section 01: Hero Section](#home-section-01-hero-section)
   - [Section 02: Introduction & Philosophy](#home-section-02-introduction--philosophy)
   - [Section 03: The Person Behind The Vision (Founder)](#home-section-03-the-person-behind-the-vision-founder)
   - [Section 04: The Way We Learn (Interactive Book)](#home-section-04-the-way-we-learn-interactive-book)
   - [Section 05: Frequently Asked Questions](#home-section-05-frequently-asked-questions)
   - [Section 06: Voices of TLL (Testimonials)](#home-section-06-voices-of-tll-testimonials)
   - [Section 07: Final CTA](#home-section-07-final-cta)
3. [About Page (`/about`)](#about-page-about)
   - [Section 01: Hero Section](#about-section-01-hero-section)
   - [Section 02: Our Story](#about-section-02-our-story)
   - [Section 03: Our Philosophy](#about-section-03-our-philosophy)
   - [Section 04: Our Approach](#about-section-04-our-approach)
   - [Section 05: Meet The Founder](#about-section-05-meet-the-founder)
   - [Section 06: The People Behind The Purpose (Team)](#about-section-06-the-people-behind-the-purpose-team)
   - [Section 07: Closing Statement](#about-section-07-closing-statement)
4. [Programs Page (`/programs`)](#programs-page-programs)
   - [Section 01: Hero Section](#programs-section-01-hero-section)
   - [Section 02: Program Introduction](#programs-section-02-program-introduction)
   - [Section 03: Comprehensive Program Offerings (6 Programs)](#programs-section-03-comprehensive-program-offerings)
   - [Section 04: Our Learning Methodology (5 Pillars)](#programs-section-04-our-learning-methodology)
   - [Section 05: Final CTA](#programs-section-05-final-cta)
5. [Say Bonjour / Contact Page (`/contact`)](#say-bonjour--contact-page-contact)
   - [Section 01: Hero Section](#contact-section-01-hero-section)
   - [Section 02: Contact Information Cards](#contact-section-02-contact-information-cards)
   - [Section 03: Detailed Inquiry Form](#contact-section-03-detailed-inquiry-form)
   - [Section 04: Categorized FAQ Accordion](#contact-section-04-categorized-faq-accordion)
   - [Section 05: Collaborations & Partnerships](#contact-section-05-collaborations--partnerships)
   - [Section 06: Closing CTA](#contact-section-06-closing-cta)
6. [Blog & Editorial (`/blog`)](#blog--editorial-blog)
   - [Section 01: Blog Hero](#blog-section-01-blog-hero)
   - [Section 02: Featured Article](#blog-section-02-featured-article)
   - [Section 03: Curated Streams (Categories)](#blog-section-03-curated-streams-categories)
   - [Section 04: Latest Articles Grid](#blog-section-04-latest-articles-grid)
   - [Section 05: Special Series — Tête-à-tête Feature](#blog-section-05-special-series--tête-à-tête-feature)
   - [Section 06: Join The Conversation CTA](#blog-section-06-join-the-conversation-cta)
   - [Article Detail Page Template (`/blog/[slug]`)](#article-detail-page-template-blogslug)
7. [Legal & Policies Page (`/legal`)](#legal--policies-page-legal)
   - [Section 01: Legal Hero](#legal-section-01-legal-hero)
   - [Section 02: Interactive Digital Legal Book](#legal-section-02-interactive-digital-legal-book)
     - [Chapter 01: Terms & Conditions (12 Clauses)](#chapter-01-terms--conditions)
     - [Chapter 02: Privacy Policy (12 Provisions)](#chapter-02-privacy-policy)
   - [Section 03: Legal Support CTA](#legal-section-03-legal-support-cta)

---

## Global Elements

### 1. Navbar (Header)
- **Component File**: `src/components/layout/Navbar.tsx`
- **Branding**:
  - Logo: `/logo.png`
  - Brand Name: `The Language Landscapes`
- **Navigation Links**:
  1. `About` → `/about`
  2. `Programs` → `/programs`
  3. `Blog` → `/blog`
  4. `Say Bonjour` → `/contact`
  5. `Legal` → `/legal`
- **Call-to-Action (CTA)**:
  - Label: `Let's Talk` → `#contact` / `/contact`
- **Mobile Drawer Subtext**:
  - `LANGUAGE · CULTURE · CONNECTION`

---

### 2. Footer
- **Component File**: `src/components/layout/Footer.tsx`
- **Brand Column**:
  - Brand Name: `The Language LANDSCAPE`
  - Tagline: *"A space where languages, cultures and people come together. Discover the confidence to communicate with the world."*
  - Social Links: Instagram, Facebook, LinkedIn
- **Column 1 — Explore**:
  - `Home` (`/`)
  - `About` (`/about`)
  - `Our programs` (`/#programs`)
  - `Our approach` (`/#approach`)
  - `Contact` (`/#contact`)
- **Column 2 — Our programs**:
  - `French Language`
  - `TEF & TCF Preparation`
  - `DELF Preparation`
  - `Kids Programs`
  - `Corporate Training`
  - `Teacher Training`
- **Column 3 — Get in touch**:
  - Email: `connect@thelanguagefoundation.com` (Label: *Write to us*)
  - Phone / WhatsApp: `+91 6353 145 434`
  - Address / Location: *Visit The Language Landscape — Contact us for our location.*
- **Bottom Bar**:
  - Copyright: `© [Year] The Language Landscape. All rights reserved.`
  - Links: `Privacy Policy` (`/legal#privacy-policy`), `Terms & Conditions` (`/legal#terms-and-conditions`)
  - Brand Philosophy: `A world beyond words.`

---

## Home Page (`/`)

### Home Section 01: Hero Section
- **Component File**: `src/components/Home/Hero-Section.tsx`
- **Eyebrow**: `The Language Landscapes`
- **Main Heading**:
  - *"We speak in many expressions, but our message is one:*
  - *Unity through language."*
- **Supporting Paragraph**:
  - *"Discover the world through languages, cultures and human expression. Begin your journey with The Language Landscapes, where every language opens a new way of seeing, thinking and connecting."*
- **CTAs**:
  - Primary: `Explore Our Programs` → `#programs`
  - Secondary: `Discover Our Story` → `#about`
- **Interactive Language Wheel**:
  - **Outer Ring (Languages)**: French, English, German, Hindi, Spanish, More
  - **Inner Ring (Pillars)**: Listening, Speaking, Reading, Writing, Grammar
  - **Cycling Center Greeting**:
    1. *"Bonjour."* — French
    2. *"Hello."* — English
    3. *"नमस्ते"* — Hindi
    4. *"Hola."* — Spanish
    5. *"Hallo."* — German
    6. *"Ciao."* — Italian
- **Footer Bar**:
  - Tagline: *"Step in curious. Step out multilingual."*
  - Indicator: *"Explore the language landscape"*

---

### Home Section 02: Introduction & Philosophy
- **Component File**: `src/components/Home/introduction-section.tsx`
- **Section Label**: `02 — The TLL philosophy`
- **Main Heading**:
  - *"Language is not just what we speak.*
  - *It is everything we express."*
- **Pull Quote / Supporting Statement**:
  - *"Language, in all its forms — spoken and unspoken — is a bridge to understanding ourselves and the world around us."*
- **Body Text**:
  - *"Born in India, a land of extraordinary linguistic diversity, The Language Landscapes celebrates the richness of human expression and the connections that language makes possible. Whether you are a curious beginner or a professional seeking fluency, TLL is a space where your voice matters."*
- **CTA**: `Discover what we offer` → `#programs`
- **Four Expressions Cards**:
  1. `01 Spoken`: *"Words, conversations and voices that bring ideas to life."*
  2. `02 Unspoken`: *"Gestures, expressions and the language of silence."*
  3. `03 Artistic`: *"Music, dance, film and theatre as forms of expression."*
  4. `04 Cultural`: *"Traditions, identity and the stories that connect us."*

---

### Home Section 03: The Person Behind The Vision (Founder)
- **Component File**: `src/components/Home/founder-section.tsx`
- **Section Label**: `04 — The person behind the vision`
- **Sub-eyebrow**: `The story begins with a belief`
- **Headline**:
  - *"A journey shaped by language, learning and inclusion."*
- **Founder Details**:
  - Name: `Dr. Bansari Thakkar`
  - Title: `Founder, The Language Landscapes · Ph.D. in French`
  - Image: `/founder.png`
  - Floating Card Badge: *"The vision behind TLL."*
- **Narrative Content**:
  - Paragraph 1: *"The Language Landscapes is rooted in the belief that language is more than a subject to be studied — it is a way to understand people, discover cultures and create meaningful connections."*
  - Paragraph 2: *"With a Ph.D. in French, Dr. Bansari Thakkar brings an academic perspective and a deep commitment to foreign-language education. Her work has also focused on making foreign-language education more accessible to visually impaired students in India."*
  - Paragraph 3: *"This commitment to accessibility and inclusive learning reflects a broader vision — one where opportunities to learn, communicate and participate are not limited by barriers."*
  - Paragraph 4: *"That vision forms the foundation of The Language Landscapes: a space that celebrates languages in their many forms and encourages learners to explore the world through communication."*
- **CTA**: `Explore our learning philosophy` → `#approach`

---

### Home Section 04: The Way We Learn (Interactive Book)
- **Component File**: `src/components/Home/learningapproch2.tsx`
- **Section Label**: `05 — The way we learn`
- **Headline**: *"A language is learned by living it."*
- **Introductory Text**:
  - *"Meaningful language learning happens when understanding meets expression. Our approach brings together five essential skills, helping learners move beyond textbooks and develop the ability to use language in real-life situations."*
- **Left Book Cover**:
  - Eyebrow: `A JOURNEY THROUGH LANGUAGE`
  - Title: *"Five skills. One language."*
  - Copy: *"Every language is a world waiting to be discovered. Turn each page and explore the skills that bring that world to life."*
  - Index: `01 — 05`
- **Interactive 3D Book Pages (The 5 Learning Pillars)**:
  1. **Chapter 01 — Listening**:
     - Description: *"Develop an ear for pronunciation, accents and natural conversations."*
     - Detail / Tagline: *"Understand the world around you."*
  2. **Chapter 02 — Speaking**:
     - Description: *"Build confidence through communication, interaction and expression."*
     - Detail / Tagline: *"Find the confidence to express."*
  3. **Chapter 03 — Reading**:
     - Description: *"Understand written language, context and different forms of communication."*
     - Detail / Tagline: *"Discover meaning in every word."*
  4. **Chapter 04 — Writing**:
     - Description: *"Express thoughts, ideas and information with clarity and accuracy."*
     - Detail / Tagline: *"Give your thoughts a voice."*
  5. **Chapter 05 — Grammar**:
     - Description: *"Understand the structures and patterns that make communication meaningful."*
     - Detail / Tagline: *"Build a strong language foundation."*
- **Closing Philosophy Banner**:
  - Subtitle: `Five skills. One journey.`
  - Heading: *"Understand. Express. Connect."*
  - Copy: *"We don't just teach you to learn a language. We help you find your voice in it."*
  - CTA: `Find your learning path` → `#programs`

---

### Home Section 05: Frequently Asked Questions
- **Component File**: `src/components/Home/FAQVarient.tsx`
- **Section Label**: `11 — Frequently asked questions`
- **Headline**:
  - *"A little clarity goes a long way."*
- **Subheading**:
  - *"Everything you need to know before beginning your language learning journey with TLL."*
- **Accordion Items**:
  1. **How can I enroll in a TLL program?**
     - *Answer*: You can get started by contacting The Language Landscapes through our enquiry form or WhatsApp. Share your learning goals and our team will guide you through the enrollment process.
  2. **Which language programs does TLL offer?**
     - *Answer*: TLL offers French Studies, TEF and TCF preparation, Kids Programs, Corporate Training, Teachers Training and opportunities to explore more languages.
  3. **Are classes conducted online?**
     - *Answer*: TLL presents an online learning experience. Contact our team to confirm the current class format, available batches and schedules for your chosen program.
  4. **Does TLL provide preparation for language exams?**
     - *Answer*: Yes. TLL offers preparation for TEF, TCF and DELF examinations. Get in touch with our team to learn about available levels, course structure and upcoming batches.
  5. **What are the course fees and payment options?**
     - *Answer*: Course fees vary depending on the selected program. Contact The Language Landscapes to receive the latest fee details and information about available payment methods.

---

### Home Section 06: Voices of TLL (Testimonials)
- **Component File**: `src/components/Home/testimonial.tsx`
- **Eyebrow**: `Voices of TLL`
- **Headline**:
  - *"Stories of learning.*
  - *Journeys of growth."*
- **Subheading**:
  - *"Every learner has a story. Discover how language learning has helped our students build confidence, achieve their goals and see the world differently."*
- **Testimonial Cards**:
  1. **Priya Patel** *(Featured Card)*:
     - *“I was nervous about the TCF exam, but the personalized attention and clear feedback at TLL made all the difference. The sessions were structured, yet flexible to my pace. Highly recommend!”*
  2. **Samiksha Gandhi**:
     - *“What I loved most was the balance of grammar drills and real-life practice. The toolkit and resources were so well-organized, and the faculty was always available to guide me. I couldn't have done it without TLL!”*
  3. **Arjun Parikh**:
     - *“I wanted DELF to boost my career profile, and TLL helped me every step of the way. The classes were practical, the resources were excellent, and I cleared my exam with ease.”*
  4. **Ravi Kalmani**:
     - *“What stood out was the cultural immersion TLL added to the lessons. It wasn't just exam prep, it was learning to live the language. My DELF results were beyond what I expected!”*
- **Bottom Callout**:
  - Eyebrow: `Your story could be next`
  - Heading: *"Begin your language journey."*
  - CTA: `Explore Our Programs` → `/programs`

---

### Home Section 07: Final CTA
- **Component File**: `src/components/Home/final-cta-section.tsx`
- **Eyebrow**: `12 — Your next chapter begins here`
- **Floating Words**: `Bonjour.`, `Hello.`, `Hola.`, `Ciao.`
- **Headline**:
  - *"Every language opens a new world."*
- **Body Copy**:
  - *"Whether you are taking your first step, preparing for an examination or exploring a new culture, your language journey can begin here."*
- **CTAs**:
  - Primary: `Let's Talk` → `#contact`
  - Secondary: `Explore programs` → `#programs`
- **Bottom Highlight**:
  - Icon: World / Conversation
  - Message: *"One conversation can begin a new journey."*
  - Motto: *"Step in curious. Step out multilingual."*

---

## About Page (`/about`)

### About Section 01: Hero Section
- **Component File**: `src/components/About/AboutHero.tsx`
- **Section Label**: `About TLL`
- **Headline**:
  - *"Language is where the world begins to connect."*
- **Subheading**:
  - *"A journey into languages, cultures and the many ways we express what makes us human."*
- **Greeting Ticker**: `Bonjour.`, `Hello.`, `Hallo.`, `Hola.`, `Ciao.`, `Namaste.`
- **Anchor**: Scroll indicator to `#our-story`

---

### About Section 02: Our Story
- **Component File**: `src/components/About/OurStory.tsx`
- **Section Label**: `01 — Our story`
- **Headline**:
  - *"Rooted in diversity.*
  - *Connected through language."*
- **Pull Quote**:
  - *"What does it truly mean to speak, to be heard and to belong?"*
- **Narrative Content**:
  - *"The Language Landscapes, originating in India, a land of unparalleled linguistic diversity, was founded with the aim of understanding the profound connection between language and life."*
  - *"This question inspired an exploration of traditions, culture and human interaction, ultimately revealing that language is at the very root of human existence."*
  - *"For our founder, what began as a challenge became a source of empowerment through the study of foreign languages. Her lifelong passion for languages reshaped her identity, transforming what was once foreign into an integral part of her inner dialogue, almost a second mother tongue."*
  - *"At The Language Landscapes, we embrace the power of language in shaping thoughts, forming narratives and preserving heritage."*
- **Our Pursuit Callout Box**:
  - Description: *"To make language learning accessible, support linguistic preservation and encourage creative expression across cultures and communities."*
  - Promise: *"Whether you are a curious beginner or a professional seeking fluency, this is a space where your voice matters."*

---

### About Section 03: Our Philosophy
- **Component File**: `src/components/About/OurPhilosohpy.tsx`
- **Section Label**: `02 — Our philosophy`
- **Headline**:
  - *"Language goes beyond communication."*
- **Summary Text**:
  - *"Our programs embrace the full spectrum of language: spoken, written and audio-visual. We collaborate with educators, artists, researchers and communities to celebrate the richness of linguistic diversity."*
- **Three Pillar Cards (Book Format)**:
  1. `01 It holds our past`: *"Language carries heritage, stories and the memory of communities."*
  2. `02 It shapes our present`: *"It forms our thoughts, our narratives and the way we meet one another."*
  3. `03 It guides our future`: *"It is the thread that can stitch a smaller, more fragmented world back together."*
- **Closing Statement**:
  - *"In a world that is becoming both smaller and more fragmented, language is the thread that can stitch us back together."*
  - *"We don't just teach language. We honour it. We live it. We pass it on."*

---

### About Section 04: Our Approach
- **Component File**: `src/components/About/OurApproach.tsx`
- **Section Label**: `03 — Our approach`
- **Headline**:
  - *"Learning beyond words."*
- **Description**:
  - *"We believe that language is more than a collection of words, rules and expressions. It is an experience shaped by communication, culture and human connection."*
  - *"We encourage learners to listen, read, write, speak and explore language in its many forms."*
- **Interactive Pillar Badges**:
  - `Listen`, `Speak`, `Read`, `Write`, `Explore`
- **Three Layers of Learning**:
  1. **01 Structured education**: *"Clear frameworks and guided lessons that build real foundations."*
  2. **02 Practical application**: *"Conversation, role-play and everyday use of the language."*
  3. **03 Cultural understanding**: *"Context, stories and traditions that give words their meaning."*

---

### About Section 05: Meet The Founder
- **Component File**: `src/components/About/MeetFounder.tsx`
- **Section Label**: `04 — Meet the founder`
- **Sub-eyebrow**: `The mind behind the vision`
- **Headline**: `Bansari Thakkar`
- **Tagline**: `Linguist | Cultural Explorer | Eternal Go-Getter`
- **Badge**: *"The vision behind TLL — One language at a time."*
- **Image**: `/banasarithakkar.png`
- **Biography**:
  - *"Known for her intellectual depth and gentle presence, Bansari is an individual who has spent her life collecting languages and cultural experiences."*
  - *"Born with an insatiable curiosity and a deep love for the world's linguistic diversity, she has dedicated her life to exploring the magic of communication."*
  - *"Naturally, this passion led her to pursue a Ph.D. in French, focusing on aiding visually impaired students in foreign language education in India."*
  - *"Minimalist at heart, spiritual by nature and enterprising in spirit, she finds joy in building, creating and inspiring."*
- **Anchor Quote**:
  - *“At the core of it all, she is here to make a difference, one language, one idea and one meaningful connection at a time.”*

---

### About Section 06: The People Behind The Purpose (Team)
- **Component File**: `src/components/About/People.tsx`
- **Section Label**: `05 — The people behind the purpose`
- **Headline**:
  - *"A team built on curiosity and craft."*
- **Team Profiles**:
  1. **Janki Thakkar**:
     - Role: `Head of Operations | Writer | Curator`
     - Photo: `/banasarithakkar.png`
     - Narrative:
       - *"An avid reader, Janki's love affair with the written word started very early on."*
       - *"Writing became her way of making sense of fleeting thoughts, half-held memories and feelings that have no name. Words have always been her way of listening, of reaching out gently to the world and hoping it reaches back."*
       - *"At The Language Landscapes, she seeks to help shape voices that celebrate diversity, learning and connection."*
       - *"Her drive is to be part of something deeply meaningful: the celebration of human expression in all its forms."*
     - Personal Quote: *“All you need is a little delusion and audacity, and you can do anything in life.”*
  2. **Shailja Lekhadia**:
     - Role: `Design Strategist | Researcher`
     - Photo: `/banasarithakkar.png`
     - Narrative:
       - *"An interior architect who moves fluidly between the poetic and practical realms, Shailja continues to work in the space between research and imagination."*
       - *"A thinker as much as a maker, her canvas spans interior and graphic design, exhibition storytelling and educational spaces, all through the lens of design thinking."*
       - *"At The Language Landscapes, she is the creative force turning ideas into immersive experiences."*
       - *"Her vision is a global platform where language education transforms, aligning deeply with contemporary learning systems: experiential, intuitive and endlessly inspiring."*
     - Personal Quote: *“Design is not just a subject, but a living, breathing journey.”*

---

### About Section 07: Closing Statement
- **Component File**: `src/components/About/ClosingStatement.tsx`
- **Floating Greetings**: `Bonjour.`, `Hello.`, `Hola.`, `Ciao.`
- **Headline**:
  - *"Language connects what the world keeps apart."*
- **Supporting Paragraphs**:
  - *"Every language carries a story. Every culture offers a perspective. Every conversation creates an opportunity to understand one another."*
  - *"Join us in celebrating the richness of human expression."*
- **CTA**: `Say Bonjour` → `/contact`
- **Motto**: *"Step in curious. Step out multilingual."*

---

## Programs Page (`/programs`)

### Programs Section 01: Hero Section
- **Component File**: `src/components/Programs/ProgramHero.tsx`
- **Eyebrow**: `The Language Landscapes`
- **Headline**:
  - *"Find your path.*
  - *Discover a language."*
- **Subtitle**:
  - *"Every learner has a different reason to learn. Whether your goal is immigration, education, professional growth or personal exploration, discover a program that takes you closer to it."*
- **CTA**: `Find Your Program` → `#programs`

---

### Programs Section 02: Program Introduction
- **Component File**: `src/components/Programs/ProgramIntro.tsx`
- **Eyebrow**: `A world of possibilities`
- **Headline**: *"Learning journeys designed around you."*
- **Body Text**:
  - *"At The Language Landscapes, we believe language learning should be purposeful, practical and meaningful."*
  - *"Our programs are designed for different learning needs, age groups and aspirations, helping learners build language skills while developing confidence and cultural understanding."*
- **Pillar Motto**: `Learn · Connect · Discover`

---

### Programs Section 03: Comprehensive Program Offerings
- **Component / Data Files**: `src/components/Programs/ProgramSections.tsx`, `src/data/programs.ts`

#### Program 01: TEF & TCF Preparation
- **ID**: `tef-tcf`
- **Title**: `TEF & TCF Preparation`
- **Headline**: *"Prepare with purpose. Progress with confidence."*
- **Audience / Target**: French certification & Canada immigration / PR / citizenship
- **Description**:
  - *"French-language examinations like TEF and TCF can be important steps towards building a new life in French-speaking regions. Whether your goal is immigration or a new beginning abroad, our structured preparation helps you understand examination formats, overcome time constraints and approach each section with confidence."*
- **Features / Offerings**:
  - Listening comprehension
  - Reading comprehension
  - Written expression
  - Oral expression
- **Learner Journey**:
  - Assessment of your current language proficiency and goals.
  - Tailored lessons focusing on your weaker areas.
  - Mock examinations simulating real test conditions.
  - Mock speaking sessions to improve articulation.
  - Strategy sessions to improve time management and examination performance.
- **Outcomes**:
  - Greater confidence in test-taking.
  - Familiarity with TEF and TCF question formats.
  - Improved performance across all examination sections.
  - Structured preparation aligned with your French-language immigration goals.
- **Testimonials**:
  - *Priya Patel*: “I was nervous about the TCF exam, but the personalized attention and clear feedback at TLL made all the difference. The sessions were structured, yet flexible to my pace. Highly recommend!”
  - *Samiksha Gandhi*: “What I loved most was the balance of grammar drills and real-life practice. The toolkit and resources were so well-organized, and the faculty was always available to guide me. I couldn't have done it without TLL!”
- **CTA**: `Reserve your spot today` → `/contact`

#### Program 02: DELF Preparation
- **ID**: `delf`
- **Title**: `DELF Preparation`
- **Headline**: *"Build your proficiency. Earn your recognition."*
- **Audience / Target**: French certification (Diplôme d'Études en Langue Française, A1 to C2)
- **Description**:
  - *"A DELF qualification validates your French-language proficiency and can strengthen your academic and professional profile. It offers a structured way to develop practical French communication skills while preparing for an internationally recognised certification."*
- **Features / Offerings**:
  - Listening comprehension
  - Reading comprehension
  - Written expression
  - Oral expression
  - Vocabulary and grammar development
- **Learner Journey**:
  - Systematic learning following the DELF framework.
  - Practice using authentic exam-oriented content.
  - Regular evaluations to track progress.
  - Mock speaking sessions for better articulation.
  - Feedback sessions to improve unfinished linguistic areas and build confidence.
- **Outcomes**:
  - Readiness for DELF certification examinations.
  - Stronger command of French across all skills.
  - Confidence in real-world communication.
  - Opportunities in global academics and careers.
- **Testimonials**:
  - *Arjun Parikh*: “I wanted DELF to boost my career profile, and TLL helped me every step of the way. The classes were practical, the resources were excellent, and I cleared my exam with ease.”
  - *Ravi Kalmani*: “What stood out was the cultural immersion TLL added to the lessons. It wasn't just exam prep, it was learning to live the language. My DELF results were beyond what I expected!”
- **CTA**: `Reserve your spot today` → `/contact`

#### Program 03: Kids Program
- **ID**: `kids-program`
- **Title**: `Kids Program`
- **Headline**: *"Little learners. Bigger worlds."*
- **Audience / Target**: Young learners (creative early childhood bilingualism)
- **Description**:
  - *"Children naturally absorb sounds, words and patterns. Early exposure to another language can nurture communication, creativity, cognitive development and cultural openness. Our Kids Program goes beyond language learning. We focus on nurturing curiosity and confidence from the very beginning."*
- **Features / Offerings**:
  - Stories and storytelling
  - Games and activities
  - Songs and audio-visual learning
  - Role-plays and conversations
  - Progressive vocabulary and grammar
- **Learner Journey**:
  - Immersive sessions designed to make learning enjoyable.
  - Visual and audio tools to support memory and focus.
  - Progressive vocabulary and grammar learning in context.
  - Supportive activities that encourage curiosity and expression.
- **Outcomes**:
  - Early multilingual exposure.
  - Stronger memory, focus and problem-solving skills.
  - Confidence in expressing themselves in another language.
  - A lifelong interest in language learning.
- **Testimonials**:
  - *Radhika Majithia*: “I was amazed when my 7-year-old started greeting us in French at the breakfast table. TLL makes learning fun and interactive. My child looks forward to every class!”
  - *Kunal Rao*: “What impressed me most was how quickly my son started forming simple sentences. The program balances fun with real learning, and it shows!”
- **CTA**: `Reserve your child's spot` → `/contact`

#### Program 04: Corporate Training Program
- **ID**: `corporate-training`
- **Title**: `Corporate Training Program`
- **Headline**: *"Where language meets leadership."*
- **Audience / Target**: Enterprises, corporate executives, global teams
- **Description**:
  - *"French connects professionals with more than 300 million speakers across continents, from Paris to Montreal to Dakar. It is a language of diplomacy, design and international business. Whether you are working with international clients, expanding into French-speaking markets or managing overseas projects, learning French can help your team communicate and collaborate more confidently."*
- **Features / Offerings**:
  - Business communication and professional writing
  - Industry-focused vocabulary for finance, IT, hospitality and healthcare
  - Presentations and negotiation skills
  - Cross-cultural communication
  - French workplace etiquette
  - Flexible training formats
- **Learner Journey**:
  - Understand team proficiency and business objectives.
  - Design tailored training modules around your industry.
  - Develop professional communication skills.
  - Explore cultural intelligence and workplace etiquette.
  - Apply learning through practical business scenarios.
- **Outcomes**:
  - Confident communication in workplace settings.
  - Understanding of French business etiquette and culture.
  - Greater cross-cultural awareness.
  - Effective networking with international professionals.
  - Stronger leadership and collaboration.
- **Testimonials**:
  - *Anirudh Mehta*: “As a senior consultant, I often had to sit in on meetings with our French partners. After the course, I could lead presentations confidently and handle negotiations in French. It's a skill that's opened doors across our European offices.”
  - *Nandita Rao*: “Beyond language, this program taught us how to think cross-culturally. Our communication with partners in Canada and Europe feels more natural and respectful now. It's transformed our global outlook.”
- **CTA**: `Discuss corporate training` → `/contact`

#### Program 05: Teachers Training Program
- **ID**: `teachers-training`
- **Title**: `Teachers Training Program`
- **Headline**: *"Inspire learners. Shape language journeys."*
- **Audience / Target**: Aspiring and practicing language educators
- **Description**:
  - *"Teaching a language requires more than knowing it. It requires passion, pedagogy and practice. Our program equips aspiring and practising educators with the skills and resources needed to become confident and impactful language instructors. It is designed for those who want to refine their teaching methods, gain professional recognition and explore opportunities in language education."*
- **Features / Offerings**:
  - Language teaching methodologies
  - Classroom management
  - Digital tools for education
  - Lesson planning and curriculum development
  - Student engagement strategies
  - Practical teaching assignments
- **Learner Journey**:
  - Training modules designed by experienced educators.
  - Practical teaching assignments.
  - Peer reviews and constructive feedback.
  - Tools for lesson planning and student engagement.
  - Guidance on building a career in language teaching.
- **Outcomes**:
  - Pedagogical and methodological expertise.
  - Confidence in teaching across age groups.
  - Practical teaching skills.
  - Professional development as a language instructor.
  - A foundation for a teaching career.
- **CTA**: `Enquire about teacher training` → `/contact`

#### Program 06: Explore More Languages
- **ID**: `explore-languages`
- **Title**: `Explore More Languages`
- **Headline**: *"One world. Many languages. Endless possibilities."*
- **Audience / Target**: Curious minds and lifelong learners
- **Description**:
  - *"Every language offers a new way to understand people, cultures and the world. At The Language Landscapes, we believe multilingualism connects cultures and creates opportunities. Explore languages beyond your mother tongue and discover new possibilities for personal growth, travel, education and professional development."*
- **Features / Offerings**:
  - Beginner-friendly introductions to grammar and vocabulary
  - Culturally immersive sessions
  - Real-life communication practice
  - Learning roadmaps customised to your interests
  - Access to diverse learning resources and expert instructors
- **Learner Journey**:
  - Discover languages that interest you.
  - Build foundations in vocabulary and grammar.
  - Explore cultural contexts.
  - Practise everyday communication.
  - Follow a learning roadmap suited to your goals.
- **Outcomes**:
  - A multilingual advantage in academics and careers.
  - Broader cultural awareness.
  - Strong communication skills across borders.
  - A lifelong habit of global learning.
- **CTA**: `Discover more languages` → `/contact`

---

### Programs Section 04: Our Learning Methodology
- **Component File**: `src/components/Programs/OurLearning.tsx`
- **Eyebrow**: `Our learning methodology`
- **Headline**: *"Every language journey begins with a foundation."*
- **Description**:
  - *"Our learning approach focuses on developing practical language abilities through structured lessons, guided practice and meaningful interaction."*
- **The 5 Pillars**:
  1. `01 Listening`: *"Understand spoken language, accents and everyday conversations."*
  2. `02 Speaking`: *"Express your thoughts and communicate with confidence."*
  3. `03 Reading`: *"Develop comprehension through texts, stories and real-world content."*
  4. `04 Writing`: *"Build clarity and accuracy through structured written expression."*
  5. `05 Grammar`: *"Understand language structures and develop a strong foundation."*
- **Methodology Subtext**: `Listen · Speak · Read · Write · Understand`

---

### Programs Section 05: Final CTA
- **Component File**: `src/components/Programs/FinalCTA.tsx`
- **Eyebrow**: `Your next chapter starts here`
- **Headline**: *"Your goals. Your language. Your journey."*
- **Description**:
  - *"Find the right learning program and take your next step towards a world of opportunities."*
- **CTA**: `Say Bonjour` → `/contact`

---

## Say Bonjour / Contact Page (`/contact`)

### Contact Section 01: Hero Section
- **Component File**: `src/components/Saybonjur/say-bonjour-hero.tsx`
- **Section Label**: `Say Bonjour · Get in touch`
- **Headline**:
  - *"Every meaningful connection begins with a hello."*
- **Introductory Text**:
  - *"Have a question about our programs? Looking to collaborate? Or simply curious about where a new language could take you? We'd love to hear from you."*
- **CTAs**:
  - Primary: `Start a Conversation` → `#inquiry`
  - Secondary: `Explore contact details` → `#contact-details`
- **Bottom Callout**: *"A conversation can open a new world."*

---

### Contact Section 02: Contact Information Cards
- **Component File**: `src/components/Saybonjur/contact-information.tsx`
- **Section Label**: `We're listening`
- **Headline**: *"Let's start a conversation."*
- **Description**:
  - *"Whether it's a question, an idea or the beginning of a new learning journey, we're just a message away."*
- **Availability**: *"We look forward to hearing from you."*
- **Channels**:
  1. **WhatsApp · India**:
     - Number: `+91 6353 145 434`
     - Link: `https://wa.me/916353145434`
     - Description: *"Connect with us directly on WhatsApp."*
  2. **International Contact**:
     - Number: `+367-380-0601`
     - Link: `tel:+3673800601`
     - Description: *"Reach out from outside India."*
  3. **Write to us**:
     - Email: `connect@thelanguagefoundation.com`
     - Link: `mailto:connect@thelanguagefoundation.com`
     - Description: *"For questions, ideas and collaborations."*

---

### Contact Section 03: Detailed Inquiry Form
- **Component / Data Files**: `src/components/Saybonjur/inquiry-section.tsx`, `src/components/Saybonjur/inquiry-form.tsx`, `src/data/say-bonjur/data.ts`
- **Section Label**: `Your journey starts here`
- **Headline**: *"Tell us what you're looking for."*
- **Introductory Text**:
  - *"Share a little about yourself and your learning goals. Our team will help you find the right way forward."*
- **Inspirational Quote**: *"Every great journey begins with a first step."*
- **Form Fields & Options**:
  1. **Full Name** (`name`): Text input, required
  2. **Email Address** (`email`): Email input, required
  3. **Phone Number** (`phone`): Tel input, required
  4. **Program of Interest** (`program`): Dropdown select, required
     - *TEF & TCF Preparation*: Targeted training for Canada immigration, PR & citizenship exams
     - *DELF Preparation*: Internationally recognized French diplomas (A1 to C2 certification)
     - *Kids Program*: Immersive, engaging French learning designed for young minds
     - *Corporate Training*: Customized business French programs for teams and enterprises
     - *Teachers Training*: Advanced pedagogy, teaching methodology & classroom skills
     - *Explore More Languages*: Spanish, German, and multilingual tracks with expert mentors
     - *General Enquiry*: Schedules, fee structure, personalized consultations & questions
     - *Collaboration*: Institutional partnerships, cultural events & workshops
  5. **Current Language Proficiency** (`proficiency`): Dropdown select, optional
     - *Complete Beginner*: No prior background; starting your French journey from scratch
     - *Beginner (A1)*: Can understand and use simple everyday phrases and introductions
     - *Elementary (A2)*: Can communicate in routine tasks and discuss personal background
     - *Intermediate (B1)*: Can express opinions, narrate experiences, and handle travel needs
     - *Upper Intermediate (B2)*: Can converse fluently and spontaneously with native speakers
     - *Advanced (C1/C2)*: Near-native fluency, complex texts, and professional nuance
     - *Not Sure*: We will evaluate your level together during an initial assessment
  6. **Your Message** (`message`): Textarea, required
- **Form Submission CTA**: `Send Your Enquiry`
- **Privacy Notice**: *"Your information will only be used to respond to your enquiry."*
- **Post-Submission Confirmation**:
  - Heading: *"Thank you for reaching out."*
  - Message: *"We've received your enquiry and look forward to connecting with you."*
  - Reset CTA: `Send another enquiry`

---

### Contact Section 04: Categorized FAQ Accordion
- **Component / Data Files**: `src/components/Saybonjur/faq-section.tsx`, `src/data/say-bonjur/data.ts`
- **Section Label**: `Questions & Answers`
- **Headline**: *"Everything you might want to know."*
- **Categories & Questions**:

#### Category 1: Getting Started
1. **Who can enrol in your courses?**
   - *Answer*: Anyone with a curiosity for languages. Whether you're a student, working professional or complete beginner, our programs are designed to meet you at your current level.
2. **Do I need prior knowledge of French to start?**
   - *Answer*: Not at all. We offer beginner to advanced levels, so you can start from scratch or join a level that matches your current proficiency.
3. **How do I know which level is right for me?**
   - *Answer*: We conduct an initial assessment or consultation to help identify the right level for your learning journey.

#### Category 2: Classes & Learning
1. **How are the classes conducted?**
   - *Answer*: Our sessions are interactive and practical, conducted online through group or one-on-one classes. Expect real conversations, activities and guided practice, not just theory.
2. **Are the courses suitable for working professionals?**
   - *Answer*: Absolutely. Our flexible schedules and practical approach are designed to fit into busy routines.
3. **Can I switch batches or timings?**
   - *Answer*: We try our best to accommodate scheduling changes, depending on availability.
4. **What if I miss a class?**
   - *Answer*: We provide support through recordings or catch-up sessions wherever possible, so you don't fall behind.
5. **How long does it take to become fluent in French?**
   - *Answer*: Fluency depends on consistency and practice. With regular effort and guided learning, you'll gradually develop confidence in communicating.
6. **What kind of support will I receive during the course?**
   - *Answer*: You'll receive continuous guidance from mentors, regular feedback and a supportive learning environment.

#### Category 3: Examinations & Career
1. **Do you prepare students for TEF, TCF and DELF?**
   - *Answer*: Yes. We offer structured preparation for TEF Canada, TCF and DELF examinations, with focused training, mock tests and expert guidance.
2. **Is this course useful for studying or working abroad?**
   - *Answer*: Yes. Our programs support academic goals, career growth and international opportunities, including immigration-related language requirements.
3. **Do you offer corporate or group training?**
   - *Answer*: Yes. We provide customised Corporate French Training programs tailored to your industry, team size and business goals.

#### Category 4: Enrolment & Payments
1. **How do I enrol?**
   - *Answer*: Simply reach out to us via email or complete the enquiry form on our website. We'll guide you through the next steps.
2. **Do you offer trial classes?**
   - *Answer*: We may offer trial or demonstration sessions so you can experience our teaching approach before enrolling.
3. **What payment options are available?**
   - *Answer*: Payment details will be shared during the enrolment process.
4. **Are course materials provided?**
   - *Answer*: Yes. We provide curated in-house learning resources, study materials and reference documents throughout the course at appropriate stages of your learning journey.

#### Category 5: Other Languages
1. **Can I learn languages other than French at TLL?**
   - *Answer*: French is our core offering, and we are working towards expanding into other languages through expert-led programs.

---

### Contact Section 05: Collaborations & Partnerships
- **Component File**: `src/components/Saybonjur/collaboration-section.tsx`
- **Section Label**: `Beyond the classroom`
- **Headline**: *"Ideas, conversations and collaborations."*
- **Description**:
  - *"We believe language brings people together. If you are an educator, researcher, artist or organisation interested in collaborating with us, we'd love to hear from you."*
- **CTA**: `Let's Collaborate` → `#inquiry`
- **Greeting Card Animation**:
  - French/English pairs: `Bonjour.` / *Hello*, `Bienvenue.` / *Welcome*, `Ensemble.` / *Together*, `Merci.` / *Thank you*, `Langue.` / *Language*, `Amitié.` / *Friendship*, `Partage.` / *Share*, `À bientôt.` / *See you soon*
  - Floating Multilingual Chips: `Voix` / `Voices`, `Idées` / `Ideas`, `Conversation`, `Connexion`
  - Motto: *"Many voices. One connection."*

---

### Contact Section 06: Closing CTA
- **Component File**: `src/components/Saybonjur/closing-cta.tsx`
- **Section Label**: `One hello can change everything`
- **Headline**:
  - *"Or simply say bonjour.*
  - *We'll take it from there."*
- **CTA**: `Start a Conversation` → `#inquiry`
- **Motto**: *"Step in curious. Step out multilingual."*

---

## Blog & Editorial (`/blog`)

### Blog Section 01: Blog Hero
- **Component File**: `src/components/blog/blog-hero.tsx`
- **Eyebrow**: `The Language Landscapes Journal`
- **Floating Linguistic Expressions**:
  - *Parole* (Italian), *Écrire* (French), *Kintsugi* (Japanese), *Fernweh* (German)
- **Headline**: *"Words, ideas and perspectives."*
- **Description**:
  - *"Explore the world of language, linguistics and culture through conversations, insights and stories that inspire curiosity and understanding."*
- **CTA**: `Explore Articles` → `#latest-articles`

---

### Blog Section 02: Featured Article
- **Component File**: `src/components/blog/featured-article.tsx`
- **Eyebrow**: `Curated Perspective`
- **Data Attributes**:
  - Title, Category, Reading Time, Publication Date, Excerpt, Author name and avatar, Cover image
- **Action**: Links to `/blog/[slug]`

---

### Blog Section 03: Curated Streams (Categories)
- **Component / Data Files**: `src/components/blog/blog-categories.tsx`, `src/lib/blog/categories.ts`
- **Section Eyebrow**: `Curated Streams`
- **Heading**: *"Explore by interest."*
- **Description**:
  - *"Delve into focused explorations across our core linguistic domains, practical French learning, cultural traditions, and reflective conversations."*
- **Stream Categories**:
  1. **Learn French** (`learn-french`):
     - Subtitle: *Grammar, Vocabulary & Fluency*
     - Description: *"Discover French grammar, vocabulary, pronunciation and practical language-learning tips."*
  2. **Language & Linguistics** (`language-linguistics`):
     - Subtitle: *Science, Structure & Meaning*
     - Description: *"Explore language science, linguistic awareness and the fascinating structures behind human communication."*
  3. **Culture & Expression** (`culture-expression`):
     - Subtitle: *Traditions, Identity & Art*
     - Description: *"Discover traditions, cultural diversity and the many ways people express themselves."*
  4. **Tête-à-tête** (`tete-a-tete`):
     - Subtitle: *Conversations & Perspectives*
     - Description: *"Expert-led discussions, perspectives and conversations around language, identity and cultural understanding."*
  5. **Learning Journeys** (`learning-journeys`):
     - Subtitle: *Stories, Growth & Discoveries*
     - Description: *"Explore learning experiences, educational insights and stories of personal growth through languages."*

---

### Blog Section 04: Latest Articles Grid
- **Component File**: `src/components/blog/latest-articles.tsx`
- **Section Eyebrow**: `The Archive`
- **Heading**: *"Latest perspectives."*
- **Content**: Displays live cards of all published articles filtered by search or category. Each card features cover image, reading time, publication date, title, excerpt, and author.

---

### Blog Section 05: Special Series — Tête-à-tête Feature
- **Component File**: `src/components/blog/tete-a-tete-feature.tsx`
- **Section Eyebrow**: `Special Series · Tête-à-tête`
- **Headline**: *"Conversations that go beyond words."*
- **Editorial Copy**:
  - *"Tête-à-tête is dedicated to expert-led discussions on linguistic awareness, language science and cultural diversity."*
  - *"Beyond language education, our goal is to spark wider awareness and appreciation for the richness of languages and cultures."*
  - *"Through thoughtful conversations and shared perspectives, we invite you to look at language from new angles."*
- **CTA**: `Discover Tête-à-tête` → `/blog/category/tete-a-tete`
- **Editorial Pull Quote**:
  - *“To understand someone’s language is to step into their shoes; to understand their nuances is to walk with them.”*
- **Feature Badge**:
  - `Linguistic Dialogue`: *"Curated conversations with linguists, educators & speakers"*

---

### Blog Section 06: Join The Conversation CTA
- **Component File**: `src/components/blog/blog-cta.tsx`
- **Eyebrow**: `Join The Conversation`
- **Headline**: *"Stay curious. Keep discovering."*
- **Supporting Text**:
  - *"The world of language is constantly evolving. Join us as we explore new ideas, perspectives and possibilities."*
- **CTAs**:
  - Primary: `Say Bonjour` → `/contact`
  - Secondary: `Explore Programs` → `/programs`

---

### Article Detail Page Template (`/blog/[slug]`)
- **Components Directory**: `src/components/blog/`
  - `article-breadcrumbs.tsx`: Home → Blog → [Category] → [Title]
  - `article-header.tsx`: Category, Date, Read Time, Article Title, Excerpt, Author
  - `article-image.tsx`: Responsive featured banner image
  - `article-toc.tsx`: Sticky Table of Contents navigation
  - `article-content.tsx`: Rich Markdown/MDX prose typography
  - `article-author.tsx`: Detailed author bio and role
  - `article-share.tsx`: Social sharing shortcuts (LinkedIn, Twitter/X, Copy link)
  - `article-programs-cta.tsx`: In-article promo box for relevant TLL programs
  - `related-articles.tsx`: 3 recommended companion reads

---

## Legal & Policies Page (`/legal`)

### Legal Section 01: Legal Hero
- **Component File**: `src/components/legal/legal-hero.tsx`
- **Eyebrow**: `THE LANGUAGE LANDSCAPES · LEGAL DOCUMENTATION / 2026`
- **Headline**: *"Legal & Policies"*
- **Description**:
  - *"Terms, privacy and the principles that guide our relationship with you. Experience our official legal repository as an interactive digital book."*
- **Quick Chapter Navigation Cards**:
  1. **Chapter 01 / Terms of Service**:
     - Title: `Terms & Conditions`
     - Summary: *"12 binding clauses governing course enrolment, fees, intellectual property, and international jurisdiction."*
  2. **Chapter 02 / Data & Privacy**:
     - Title: `Privacy Policy`
     - Summary: *"12 transparent provisions detailing academic data collection, security, PIPEDA & DPDPA compliance, and user rights."*

---

### Legal Section 02: Interactive Digital Legal Book
- **Component / Data Files**: `src/components/legal/legal-book.tsx`, `src/lib/legal/data.ts`
- **Presentation**: Digital dual-page interactive book with realistic page turns, chapters, and table of contents.

#### Chapter 01: Terms & Conditions
1. **About Us**:
   - The Language Landscapes Inc. (TLL) provides premier language education, cultural immersion courses, examination preparation (including TEF, TCF, and DELF), and corporate linguistic training programs. Our services are accessible through digital platforms and interactive learning environments connecting learners internationally.
2. **Use of Website**:
   - You may access and use our website and learning resources solely for lawful personal, educational, and professional developmental purposes. You agree not to copy, reverse-engineer, distribute, or disrupt any content, software, or digital infrastructure associated with our domain or academy.
3. **Course Enrolment & Access**:
   - Enrolment is subject to availability, eligibility verification, and completion of the onboarding process. Course access credentials, batch timings, digital learning materials, and session recordings are strictly personal to the registered learner and may not be shared, transferred, or sub-licensed to any third party.
4. **Fees & Payment**:
   - All course fees must be paid in full prior to course commencement unless an approved structured instalment schedule is agreed in writing. Payments must be processed through authorized financial channels. All listed fees are exclusive of any applicable local transaction taxes or bank conversion charges unless specified otherwise.
5. **Cancellation & Refund Policy**:
   - Course cancellations requested prior to the start of the first instructional session may be eligible for a refund minus administrative processing charges. Once course sessions have commenced or customized curriculum materials have been issued, fees are strictly non-refundable. Under exceptional, documented circumstances, batch transfers or credit deferrals may be granted at the sole discretion of TLL management.
6. **Code of Conduct**:
   - We foster a collaborative, inclusive, respectful, and academically rigorous learning environment. Harassment, discrimination, abusive behavior, unauthorized recording of sessions, or disruption of virtual classrooms will result in immediate termination of enrolment without entitlement to a refund.
7. **Intellectual Property**:
   - All educational curricula, pedagogical frameworks, proprietary exercise materials, audio/video assets, logos, and website copy remain the exclusive intellectual property of The Language Landscapes Inc. No material may be published, repurposed, recorded, or commercially exploited without our prior written consent.
8. **Limitation of Liability**:
   - While we strive for pedagogical excellence and test-taking success, TLL does not guarantee specific exam score outcomes, immigration approvals, or career opportunities. To the fullest extent permitted by law, TLL and its educators shall not be liable for any indirect, incidental, consequential, or punitive damages arising from the use of our educational services.
9. **Privacy**:
   - Your personal and academic data is collected, handled, and protected in accordance with our Privacy Policy. By agreeing to these Terms, you consent to data practices outlined therein.
10. **Changes to Terms**:
    - We reserve the right to review, update, and modify these Terms & Conditions periodically to reflect evolving pedagogical standards, operational updates, or legal compliance. Continued engagement with our services following updates constitutes acceptance of the amended terms.
11. **Governing Law**:
    - These Terms & Conditions shall be governed by and construed in accordance with the applicable laws of the jurisdictions in which The Language Landscapes operates (including India and Canada), without regard to conflict of law principles. Any legal disputes arising hereunder shall be subject to the exclusive jurisdiction of the competent courts of the governing operational entity.
12. **Contact Us**:
    - For questions regarding these Terms & Conditions, contact us at `connect@thelanguagefoundation.com`.

#### Chapter 02: Privacy Policy
*(Effective Date: 1 January 2026)*

1. **Information We Collect**:
   - *Personal identification*: full name, email address, phone number, residential country, and language proficiency level.
   - *Academic records*: diagnostic placement scores, assignment submissions, course progression metrics, and attendance logs.
   - *Financial transactions*: payment confirmations and invoice receipts (processed securely via certified third-party payment gateways; we do not store full payment card details).
   - *Technical usage data*: IP address, browser type, operating system, and analytical cookies that assist in improving site performance.
2. **How We Use Your Information**:
   - Coordinating course registrations, placement assessments, and classroom scheduling.
   - Delivering live interactive instruction, individualized mentor evaluations, and study guidance.
   - Issuing formal certificates of completion, course transcripts, and academic recommendations.
   - Communicating essential schedule changes, service updates, and responding to inquiries.
   - Ensuring compliance with applicable legal, accounting, and regulatory standards.
3. **Data Sharing & Disclosure**:
   - Assigned educators and academic coordinators strictly to facilitate your learning curriculum.
   - Vetted third-party service providers (such as secure video conferencing, cloud storage, and payment processors) under strict confidentiality agreements.
   - Legal and regulatory authorities when strictly mandated by applicable statutory obligations or judicial orders.
4. **Data Protection & Security**:
   - We implement industry-standard technical, organizational, and physical security measures to safeguard your personal data from unauthorized access, accidental loss, misuse, or alteration. All electronic communications and data transmissions are encrypted using standard TLS protocols.
5. **International Users (India & Canada)**:
   - The Language Landscapes serves international learners primarily across India and Canada, as well as globally. Your personal information may be processed and stored in secure data facilities located in India, Canada, or globally distributed cloud networks. We ensure cross-border data handling complies with relevant statutory standards, including Canada's Personal Information Protection and Electronic Documents Act (PIPEDA) and India's Digital Personal Data Protection Act (DPDPA).
6. **Learning Resources**:
   - Curriculum materials, workbooks, practice portals, and recorded classroom interactions provided during courses are hosted on secure academic repositories. Access is monitored to ensure copyright compliance and to safeguard the privacy of participating learners and educators.
7. **Attendance for Referred Students**:
   - Where a learner has been enrolled or sponsored through an authorized partner, institutional affiliate, academic referral program, or corporate sponsor, attendance records, progress milestones, and evaluation summaries may be shared with the referring institution or sponsor in accordance with their contractual sponsorship agreement.
8. **Your Rights**:
   - The right to request access to the personal data we hold about you.
   - The right to request correction of inaccurate, incomplete, or outdated records.
   - The right to request deletion of your data, subject to statutory recordkeeping requirements.
   - The right to withdraw consent for non-essential communications or marketing updates.
9. **Cookies & Tracking**:
   - Our website utilizes essential and performance cookies to maintain site security, remember your preferences, and analyze visitor traffic. You can modify your browser settings to decline non-essential cookies, though certain interactive features may experience reduced functionality.
10. **Third-Party Links**:
    - Our website and materials may contain links to external examination bodies (such as France Éducation international or CCIP) or partner platforms. We do not control and are not responsible for the privacy policies, content, or practices of third-party domains.
11. **Updates to This Policy**:
    - We may update this Privacy Policy periodically to reflect pedagogical developments, system enhancements, or statutory changes. Any updates will take effect upon publication with a revised effective date. We encourage regular review of this policy.
12. **Contact Us**:
    - For questions regarding this Privacy Policy, or to exercise your privacy rights, contact us at `connect@thelanguagefoundation.com`.

---

### Legal Section 03: Legal Support CTA
- **Component File**: `src/components/legal/legal-cta.tsx`
- **Eyebrow**: `Need Clarification?`
- **Headline**: *"Questions about our policies?"*
- **Supporting Text**:
  - *"We're here to help. If you have questions about our terms or how we handle your personal information, get in touch with our team."*
- **Contact Details**:
  - Direct Email: `connect@thelanguagefoundation.com`
  - CTA Button: `Contact Us` → `/contact`
