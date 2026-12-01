/**
 * Service content.
 * All copy here is editable placeholder material written in the brand voice.
 * It is not a confirmed curriculum. Replace freely as final content arrives.
 */

export type IconName =
	| "sparkles"
	| "message"
	| "compass"
	| "leaf"
	| "gem"
	| "users"
	| "heart"
	| "flower"
	| "mic"
	| "crown"
	| "map"
	| "map-pin";

export type ServiceTopic = {
  title: string;
  description: string;
};

export type ServiceStep = {
  title: string;
  description: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: IconName;
  eyebrow: string;
  tagline: string;
  intro: string;
  overview: string;
  topics: ServiceTopic[];
  audience: string[];
  benefits: ServiceTopic[];
  process: ServiceStep[];
  faqs: Faq[];
  relatedProgrammes: string[];
};

export const services: Service[] = [
  {
    slug: "soft-skills",
    title: "Soft Skills Development",
    shortTitle: "Soft Skills",
    icon: "sparkles",
    eyebrow: "Presence and poise",
    tagline: "The quiet skills that decide how far your talent travels.",
    intro:
      "Technical ability opens a door. The way you carry yourself in the room is what keeps it open. This work refines the human skills that shape every relationship, negotiation and first impression.",
    overview:
      "Soft skills are the difference between being competent and being unforgettable. Over a series of guided sessions we look closely at how you listen, how you respond under pressure, and how you build trust quickly. The goal is a composed, warm and deliberate presence that feels entirely your own.",
    topics: [
      {
        title: "Emotional intelligence",
        description:
          "Read a room with accuracy, manage your own reactions, and respond with intention rather than impulse.",
      },
      {
        title: "Interpersonal relationships",
        description:
          "Build rapport that lasts, set healthy boundaries, and handle difficult people with grace.",
      },
      {
        title: "Teamwork and collaboration",
        description:
          "Contribute in a way that lifts the whole group and makes others want to work beside you.",
      },
      {
        title: "Professional etiquette",
        description:
          "Move through any setting, from a boardroom to a private dinner, with ease and confidence.",
      },
      {
        title: "Personal effectiveness",
        description:
          "Protect your energy, prioritise what matters, and follow through without burning out.",
      },
      {
        title: "Adaptability",
        description:
          "Stay steady when plans change and treat every shift as a chance to show your range.",
      },
    ],
    audience: [
      "Professionals stepping into more visible roles",
      "Entrepreneurs who want their presence to match their ambition",
      "Women returning to work who want to rebuild confidence",
      "Anyone who feels capable but wants to feel polished",
    ],
    benefits: [
      {
        title: "A calmer presence",
        description: "You walk into rooms grounded, warm and fully yourself.",
      },
      {
        title: "Stronger relationships",
        description: "People trust you faster and stay in your corner longer.",
      },
      {
        title: "Fewer avoidable missteps",
        description: "You handle tension and awkward moments with quiet skill.",
      },
      {
        title: "A reputation that travels",
        description: "The way you make people feel becomes the thing they remember.",
      },
    ],
    process: [
      {
        title: "Discovery",
        description:
          "We begin with a private conversation to understand where you are and where you want to be.",
      },
      {
        title: "Focused sessions",
        description:
          "We work through the skills that matter most to you, with real scenarios and honest feedback.",
      },
      {
        title: "Practice and refinement",
        description:
          "You apply each skill in your own life and we refine your approach together.",
      },
      {
        title: "Integration",
        description:
          "The new habits settle in so your growth holds long after the sessions end.",
      },
    ],
    faqs: [
      {
        question: "Is this for beginners or experienced professionals?",
        answer:
          "Both. The work meets you where you are and stretches you from there. Sessions are tailored to your level and your goals.",
      },
      {
        question: "Can soft skills really be taught?",
        answer:
          "Yes. They are learned behaviours, not fixed traits. With the right attention and practice they become second nature.",
      },
      {
        question: "Do you work one to one or in groups?",
        answer:
          "Both formats are available. One to one offers depth and privacy, while small groups add the energy of shared learning.",
      },
    ],
    relatedProgrammes: ["Creative and Social Bonding", "Networking and Growth"],
  },
  {
    slug: "communication-skills",
    title: "Communication Skills",
    shortTitle: "Communication",
    icon: "message",
    eyebrow: "Voice and influence",
    tagline: "Say what you mean and be heard the way you intended.",
    intro:
      "Your ideas deserve a clear voice. This work helps you speak with confidence, listen with intention, and communicate in a way that moves people toward you rather than past you.",
    overview:
      "Great communication is not about speaking more. It is about being understood and remembered. We look at how you structure your thoughts, how you hold attention, and how you adjust your message for the person in front of you. The result is a voice that feels natural, assured and persuasive.",
    topics: [
      {
        title: "Effective communication",
        description:
          "Make your point with clarity so your message lands the first time, every time.",
      },
      {
        title: "Public speaking",
        description:
          "Stand in front of any audience with steadiness, warmth and command.",
      },
      {
        title: "Active listening",
        description:
          "Hear what is really being said and respond in a way that builds genuine connection.",
      },
      {
        title: "Confidence in communication",
        description:
          "Replace hesitation with calm conviction, even in high pressure conversations.",
      },
      {
        title: "Presentation skills",
        description:
          "Shape a story that holds attention from the first line to the last.",
      },
      {
        title: "Professional communication",
        description:
          "Write and speak with a polish that reflects the quality of your work.",
      },
    ],
    audience: [
      "Women who dislike speaking in front of a room",
      "Leaders who want their message to carry further",
      "Founders pitching ideas, products and themselves",
      "Anyone who feels their ideas get lost in the delivery",
    ],
    benefits: [
      {
        title: "Clear, confident delivery",
        description: "You speak without second guessing every word.",
      },
      {
        title: "Attention that holds",
        description: "People lean in when you begin to speak.",
      },
      {
        title: "Persuasion with integrity",
        description: "You move people by being clear and sincere, not loud.",
      },
      {
        title: "Presence on any stage",
        description: "From a quiet meeting to a full auditorium, you feel ready.",
      },
    ],
    process: [
      {
        title: "Assessment",
        description:
          "We look at how you communicate now and name the specific habits worth changing.",
      },
      {
        title: "Skill building",
        description:
          "We practise structure, voice and delivery until clarity becomes your default.",
      },
      {
        title: "Live rehearsal",
        description:
          "You rehearse real talks, pitches or conversations with close feedback.",
      },
      {
        title: "Mastery",
        description:
          "You step into the moment that matters knowing exactly how to hold it.",
      },
    ],
    faqs: [
      {
        question: "I get very nervous speaking. Can this help?",
        answer:
          "Yes. Nerves are normal and workable. We build your confidence gradually so speaking starts to feel steady rather than frightening.",
      },
      {
        question: "Can we prepare for a specific event?",
        answer:
          "Absolutely. If you have a talk, pitch or interview coming up, we can shape the sessions entirely around it.",
      },
      {
        question: "Is this only about public speaking?",
        answer:
          "No. It covers everyday conversations, written communication and listening, which is where most influence is actually built.",
      },
    ],
    relatedProgrammes: ["Networking and Growth", "Lifestyle and Leisure"],
  },
  {
    slug: "leadership",
    title: "Leadership Development",
    shortTitle: "Leadership",
    icon: "compass",
    eyebrow: "Vision and command",
    tagline: "Lead from who you are, not from who you think you should be.",
    intro:
      "Leadership is not a title. It is the ability to carry a vision and bring people with you. This work develops the clarity, confidence and judgement that let you lead in a way that is unmistakably yours.",
    overview:
      "The strongest leaders are not the loudest. They are the clearest. We work on how you make decisions, how you hold a team, and how you stay grounded when the stakes rise. You leave with a leadership style that feels authentic and a quiet authority that others respond to.",
    topics: [
      {
        title: "Leadership foundations",
        description:
          "Understand what leadership asks of you and how to meet it on your own terms.",
      },
      {
        title: "Decision making",
        description:
          "Make sound choices with confidence, even when the picture is incomplete.",
      },
      {
        title: "Strategic thinking",
        description:
          "See the longer game and position yourself and your work for it.",
      },
      {
        title: "Team leadership",
        description:
          "Bring out the best in people and build a group that trusts your direction.",
      },
      {
        title: "Influence and confidence",
        description:
          "Earn genuine buy in without needing to raise your voice.",
      },
      {
        title: "Personal leadership",
        description:
          "Lead yourself first, with the discipline and self respect that everything else rests on.",
      },
    ],
    audience: [
      "Women moving into leadership for the first time",
      "Managers who want to lead with more confidence",
      "Founders building and guiding a team",
      "Established leaders who want to lead more intentionally",
    ],
    benefits: [
      {
        title: "Clear direction",
        description: "You know where you are going and can take people with you.",
      },
      {
        title: "Decisive judgement",
        description: "You decide with confidence instead of circling the same questions.",
      },
      {
        title: "A team that trusts you",
        description: "People follow your lead because they believe in it.",
      },
      {
        title: "Grace under pressure",
        description: "You stay steady and clear when the stakes are highest.",
      },
    ],
    process: [
      {
        title: "Leadership profile",
        description:
          "We map your strengths, your style and the situations that challenge you most.",
      },
      {
        title: "Capability building",
        description:
          "We strengthen decision making, strategy and the way you hold a room.",
      },
      {
        title: "Real world application",
        description:
          "You lead through live situations with support and honest reflection.",
      },
      {
        title: "Lasting change",
        description:
          "Your new leadership habits become the way you naturally operate.",
      },
    ],
    faqs: [
      {
        question: "Do I need to already be in a leadership role?",
        answer:
          "No. This work suits women preparing for leadership as much as those already in it. We start from where you stand.",
      },
      {
        question: "Will this change who I am as a leader?",
        answer:
          "It will sharpen who you already are. The aim is an authentic leadership style, never a borrowed one.",
      },
      {
        question: "How is progress measured?",
        answer:
          "Through the real situations you face. We set clear goals early and track how your confidence and results shift over time.",
      },
    ],
    relatedProgrammes: ["Networking and Growth", "Travel and Retreats"],
  },
  {
    slug: "wellness-coaching",
    title: "Wellness Coaching",
    shortTitle: "Wellness",
    icon: "leaf",
    eyebrow: "Rest and renewal",
    tagline: "Success means little without the wellbeing to enjoy it.",
    intro:
      "Ambition and wellbeing are not opposites. The most capable women protect their energy as carefully as their calendar. This work helps you recharge mentally and emotionally and build a life that feels as good as it looks.",
    overview:
      "Wellness coaching creates a safe, confidential space to step back and breathe. We look at how you rest, how you set boundaries, and how you design a life that is intentional rather than reactive. The aim is simple. You feel grounded, restored and fully present in your own life.",
    topics: [
      {
        title: "Personal wellbeing",
        description:
          "Tend to your mental and emotional health with the same care you give your goals.",
      },
      {
        title: "Self awareness",
        description:
          "Understand your patterns, your needs and what truly restores you.",
      },
      {
        title: "Work life balance",
        description:
          "Build a rhythm that lets you achieve without running yourself down.",
      },
      {
        title: "Intentional living",
        description:
          "Make deliberate choices about your time, your space and your energy.",
      },
      {
        title: "Personal growth",
        description:
          "Keep evolving in a way that feels nourishing rather than exhausting.",
      },
      {
        title: "Wellness practices",
        description:
          "Create simple, sustainable rituals that keep you steady through busy seasons.",
      },
    ],
    audience: [
      "High achieving women carrying a heavy load",
      "Founders and executives running close to empty",
      "Women navigating a demanding season of life",
      "Anyone who wants to feel well, not just look well",
    ],
    benefits: [
      {
        title: "Restored energy",
        description: "You move through your days with more calm and more capacity.",
      },
      {
        title: "Clearer boundaries",
        description: "You protect your time and your peace without guilt.",
      },
      {
        title: "A life by design",
        description: "Your days reflect your values rather than everyone else's demands.",
      },
      {
        title: "Lasting steadiness",
        description: "You build habits that hold you up through the busiest seasons.",
      },
    ],
    process: [
      {
        title: "Private check in",
        description:
          "We begin with an honest, confidential conversation about how you really are.",
      },
      {
        title: "Gentle assessment",
        description:
          "We notice where your energy leaks and what genuinely restores you.",
      },
      {
        title: "Practice and rhythm",
        description:
          "You build simple practices that fit your life and actually last.",
      },
      {
        title: "Sustained wellbeing",
        description:
          "Rest and renewal become part of how you live, not an afterthought.",
      },
    ],
    faqs: [
      {
        question: "Is this therapy?",
        answer:
          "No. Wellness coaching is forward looking and practical. It focuses on your wellbeing, habits and lifestyle rather than clinical treatment.",
      },
      {
        question: "Everything feels confidential. Is it?",
        answer:
          "Completely. Privacy and discretion are at the heart of this work. What is shared stays between us, always.",
      },
      {
        question: "I have no time. How can I add wellness?",
        answer:
          "This is exactly the right place to start. We build small, realistic practices that fit the life you already have.",
      },
    ],
    relatedProgrammes: ["Wellness and Reset", "Travel and Retreats"],
  },
  {
    slug: "womens-empowerment",
    title: "Women's Empowerment",
    shortTitle: "Empowerment",
    icon: "gem",
    eyebrow: "Belonging and growth",
    tagline: "You were never meant to rise alone.",
    intro:
      "Growth is faster and far warmer in good company. This work connects personal development with genuine community, so you grow surrounded by women who want to see you win.",
    overview:
      "Empowerment is more than motivation. It is self discovery, confidence and belonging woven together. We help you reconnect with who you are, find your footing, and step into rooms full of women who share your ambition and your values. You leave more sure of yourself and far less alone.",
    topics: [
      {
        title: "Personal development",
        description:
          "Grow with intention and build a foundation that supports everything you want next.",
      },
      {
        title: "Confidence building",
        description:
          "Trade self doubt for a quiet, durable belief in your own worth.",
      },
      {
        title: "Self discovery",
        description:
          "Reconnect with your values, your voice and what you truly want.",
      },
      {
        title: "Community engagement",
        description:
          "Find your people and build relationships rooted in trust and respect.",
      },
      {
        title: "Personal growth",
        description:
          "Keep becoming a fuller version of yourself, season after season.",
      },
      {
        title: "Empowerment experiences",
        description:
          "Share curated spaces where women recharge, connect and rise together.",
      },
    ],
    audience: [
      "Women ready to invest in their own growth",
      "Those seeking genuine community over surface connections",
      "Women rebuilding confidence after a hard season",
      "Anyone who wants to grow among women who truly get it",
    ],
    benefits: [
      {
        title: "Renewed confidence",
        description: "You back yourself again, fully and without apology.",
      },
      {
        title: "Real belonging",
        description: "You gain a circle of women who celebrate your progress.",
      },
      {
        title: "A clearer sense of self",
        description: "You reconnect with what you want and who you are.",
      },
      {
        title: "Momentum that lasts",
        description: "You keep growing long after the first spark.",
      },
    ],
    process: [
      {
        title: "Warm welcome",
        description:
          "We start with a conversation about where you are and what you are hoping for.",
      },
      {
        title: "Inner work",
        description:
          "We rebuild confidence and clarity from the inside out.",
      },
      {
        title: "Connection",
        description:
          "You step into curated spaces and relationships with other women.",
      },
      {
        title: "Ongoing growth",
        description:
          "You keep rising, held by a community that has your back.",
      },
    ],
    faqs: [
      {
        question: "What makes this different from a typical group?",
        answer:
          "This is a curated, confidential space built on trust. It is depth over surface, with zero tolerance for gossip or competition.",
      },
      {
        question: "Do I have to share personal things?",
        answer:
          "Only what you choose to. You set your own pace. The space is safe, but it is never demanding.",
      },
      {
        question: "Is this coaching or community?",
        answer:
          "Both. It blends personal development with genuine connection, because the two grow far stronger together.",
      },
    ],
    relatedProgrammes: ["Creative and Social Bonding", "Wellness and Reset"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
