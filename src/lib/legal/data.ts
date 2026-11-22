export type LegalClause = {
  title: string;
  paragraphs: string[];
  list?: string[];
};

export const termsAndConditions: LegalClause[] = [
  {
    title: "About Us",
    paragraphs: [
      "The Language Landscapes Inc. is a language learning institute offering courses, training programs, and educational services across various languages and proficiency levels.",
    ],
  },
  {
    title: "Use of Website",
    paragraphs: [
      "By using this website, you agree to:",
    ],
    list: [
      "Use it only for lawful purposes.",
      "Not misuse, copy, or distribute content without permission.",
      "Provide accurate information when filling forms or registering.",
      "We reserve the right to restrict or terminate access if misuse is detected.",
    ],
  },
  {
    title: "Course Enrollment & Access",
    paragraphs: [
      "Enrollment is confirmed only upon successful payment. Access to course materials is limited to enrolled learners. Course schedules, formats, and trainers are subject to change if necessary.",
    ],
  },
  {
    title: "Fees & Payment",
    paragraphs: [
      "All fees must be paid in full or as per the agreed payment plan. Fees once paid are non-transferable unless explicitly stated. The Language Landscapes Inc. reserves the right to revise pricing at any time.",
    ],
  },
  {
    title: "Cancellation & Refund Policy",
    paragraphs: [
      "Fees are generally non-refundable once a course has commenced. Requests for cancellation must be made in writing. In exceptional cases, partial refunds or credits may be considered at The Language Landscapes Inc.’s discretion.",
    ],
  },
  {
    title: "Code of Conduct",
    paragraphs: [
      "We value a respectful and inclusive learning environment. Learners are expected to:",
    ],
    list: [
      "Be respectful to instructors and fellow learners.",
      "Avoid disruptive or inappropriate behavior.",
      "Participate sincerely in sessions.",
      "Violation may result in removal without refund.",
    ],
  },
  {
    title: "Intellectual Property",
    paragraphs: [
      "All course materials, content, and resources provided by The Language Landscapes Inc. are the intellectual property of the institute. You may not reproduce, share, or distribute them without written consent.",
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      "While we strive for excellence, The Language Landscapes Inc. is not liable for:",
    ],
    list: [
      "Technical disruptions during online sessions.",
      "Personal outcomes such as immigration success, or exam results.",
      "Any indirect or consequential damages.",
    ],
  },
  {
    title: "Privacy",
    paragraphs: [
      "Your personal information is handled in accordance with our Privacy Policy. We do not sell or misuse your data.",
    ],
  },
  {
    title: "Changes to Terms",
    paragraphs: [
      "The Language Landscapes Inc. reserves the right to update these Terms & Conditions at any time. Continued use of our services implies acceptance of the updated terms.",
    ],
  },
  {
    title: "Governing Law",
    paragraphs: [
      "These Terms shall be governed by and interpreted in accordance with the applicable laws of India and Canada, depending on the location of the user and the nature of the services provided. Any disputes arising shall be subject to the jurisdiction of India, unless otherwise required under applicable Canadian laws.",
    ],
  },
  {
    title: "Contact Us",
    paragraphs: [
      "For any questions regarding these Terms, please contact us at: connect@thelanguagefoundation.com.",
    ],
  },
];

export const privacyPolicy: LegalClause[] = [
  {
    title: "Information We Collect",
    paragraphs: [
      "When you engage with us, we may collect:",
    ],
    list: [
      "Personal Information: Name, email address, phone number, and location.",
      "Enrollment Details: Course preferences, learning history, and payment information.",
      "Technical Data: IP address, browser type, and website usage data.",
      "Communication Data: Messages, feedback, or inquiries shared with us.",
    ],
  },
  {
    title: "How We Use Your Information",
    paragraphs: [
      "We use your information to:",
    ],
    list: [
      "Provide and manage our courses and services.",
      "Communicate updates, schedules, and important information.",
      "Improve our website, programs, and user experience.",
      "Send relevant offers, newsletters, or learning resources (only if you opt in).",
      "Comply with legal and regulatory requirements.",
    ],
  },
  {
    title: "Data Sharing & Disclosure",
    paragraphs: [
      "We respect your privacy. Your data is:",
    ],
    list: [
      "Never sold to third parties.",
      "Shared only with trusted service providers (such as payment processors or learning platforms).",
      "Disclosed only when required by law or to protect our legal rights.",
    ],
  },
  {
    title: "Data Protection & Security",
    paragraphs: [
      "Your data is safeguarded using appropriate technical and organizational measures. While no system is completely foolproof, we take all reasonable steps to protect your information from unauthorized access, misuse, or loss.",
    ],
  },
  {
    title: "International Users (India & Canada)",
    paragraphs: [
      "As we serve learners globally, your data may be processed in India or Canada. We ensure that such processing complies with applicable data protection laws, including Indian data protection regulations and Canadian privacy laws, including PIPEDA (Personal Information Protection and Electronic Documents Act). By using our services, you consent to this transfer and processing of your data.",
    ],
  },
  {
    title: "Learning Resources",
    paragraphs: [
      "TLF provides carefully curated in-house learning resources, study materials, and reference documents throughout the duration of the course. These resources will be shared at the appropriate stages of your learning journey, based on the curriculum and course progression. In the meantime, learners are expected to maintain regular class notes and actively participate during sessions, as note-taking forms an essential part of the learning process.",
    ],
  },
  {
    title: "Attendance for Referred Students",
    paragraphs: [
      "Students who have enrolled through a referral program are expected to maintain regular attendance. If a referred student remains absent for four (4) to five (5) consecutive scheduled classes without prior communication or approval, the complimentary or discounted arrangement associated with the referral may be withdrawn. Any subsequent sessions attended thereafter will be chargeable as per the applicable fee structure.",
    ],
  },
  {
    title: "Your Rights",
    paragraphs: [
      "You have the right to:",
    ],
    list: [
      "Access and review your personal data.",
      "Request corrections or updates.",
      "Withdraw consent for communications at any time.",
      "Request deletion of your data (subject to legal or operational requirements). To exercise these rights, simply write to us.",
    ],
  },
  {
    title: "Cookies & Tracking",
    paragraphs: [
      "Our website may use cookies to enhance your browsing experience. These help us understand user behavior and improve functionality. You can choose to disable cookies through your browser settings.",
    ],
  },
  {
    title: "Third-Party Links",
    paragraphs: [
      "Our website may contain links to external platforms. We are not responsible for the privacy practices of these third-party websites.",
    ],
  },
  {
    title: "Updates to This Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time. Any changes will be reflected on this page, and continued use of our services implies acceptance of the updated policy.",
    ],
  },
  {
    title: "Contact Us",
    paragraphs: [
      "For questions, concerns, or requests related to your data, reach out to us at: connect@thelanguagefoundation.com.",
    ],
  },
];

export const privacyEffectiveDate = "1st January, 2026";
