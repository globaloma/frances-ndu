/**
 * Service content for Frances Ndu Consults.
 * Content is based on the services and activities confirmed so far.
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
		slug: "soft-skills-training",
		title: "Soft Skills Training",
		shortTitle: "Soft Skills",
		icon: "sparkles",
		eyebrow: "Skills for personal and professional growth",
		tagline:
			"Build the confidence and people skills that help you work and relate better with others.",
		intro:
			"Technical knowledge is important, but how you communicate, work with people and handle everyday challenges matters too. Frances Ndu Consults provides soft skills training to help individuals develop these important abilities.",
		overview:
			"Our soft skills training focuses on practical skills that support personal effectiveness and professional growth. Topics include communication, leadership, public speaking, teamwork and emotional intelligence. Training can be relevant to individuals as well as organisations looking to support the development of their people.",
		topics: [
			{
				title: "Communication Skills",
				description:
					"Develop clearer ways to express your ideas, listen to others and communicate effectively.",
			},
			{
				title: "Leadership Development",
				description:
					"Understand the qualities of effective leadership and develop the confidence to take responsibility and guide others.",
			},
			{
				title: "Public Speaking",
				description:
					"Build confidence when speaking to an audience, sharing ideas or making presentations.",
			},
			{
				title: "Emotional Intelligence",
				description:
					"Improve your understanding of emotions and how they influence your decisions and relationships.",
			},
			{
				title: "Teamwork and Collaboration",
				description:
					"Learn how to work constructively with others, contribute to shared goals and build better working relationships.",
			},
			{
				title: "Professional Development",
				description:
					"Strengthen the personal conduct, confidence and interpersonal skills that support professional growth.",
			},
		],
		audience: [
			"Women looking to develop their personal and professional skills",
			"Professionals seeking to improve their communication and leadership abilities",
			"Entrepreneurs and business owners",
			"Organisations interested in staff development and training",
		],
		benefits: [
			{
				title: "Improved communication",
				description:
					"Express your thoughts and ideas more clearly and confidently.",
			},
			{
				title: "Greater self-confidence",
				description:
					"Become more comfortable contributing ideas, speaking up and taking responsibility.",
			},
			{
				title: "Stronger working relationships",
				description:
					"Develop skills that support better teamwork and interactions with others.",
			},
			{
				title: "Personal and professional growth",
				description:
					"Build abilities that can support your development at work and in everyday life.",
			},
		],
		process: [
			{
				title: "Make an enquiry",
				description:
					"Get in touch to discuss the training you are interested in.",
			},
			{
				title: "Discuss your needs",
				description:
					"We identify the skills or areas of development relevant to you or your organisation.",
			},
			{
				title: "Explore the training",
				description:
					"We discuss suitable training topics and the next steps based on your needs.",
			},
		],
		faqs: [
			{
				question: "What areas do your soft skills training cover?",
				answer:
					"Training areas include communication, leadership, public speaking, emotional intelligence, teamwork and professional development.",
			},
			{
				question: "Do you provide training for organisations?",
				answer:
					"Yes. Organisations can enquire about training to support the communication, leadership and professional development of their staff.",
			},
			{
				question: "Can an individual enquire about training?",
				answer:
					"Yes. Individuals can get in touch to discuss the skills they want to develop.",
			},
		],
		relatedProgrammes: [],
	},

	{
		slug: "personal-development-financial-empowerment",
		title: "Personal Development & Financial Empowerment",
		shortTitle: "Personal & Financial Growth",
		icon: "gem",
		eyebrow: "Personal growth and financial awareness",
		tagline:
			"Develop yourself, understand your opportunities and take informed steps towards your financial goals.",
		intro:
			"Personal growth includes understanding your abilities, building confidence and making informed decisions about your future. Frances Ndu Consults supports women through personal development and financial empowerment, including education and exposure to real estate investment opportunities.",
		overview:
			"This service brings together personal development and financial empowerment. It supports women who want to grow in confidence, understand their goals and become more informed about opportunities for building wealth. Real estate investment is one area explored as a potential path towards financial growth. Frances shares knowledge and guidance, and professional real estate consultants may also be invited to provide specialist insight where appropriate.",
		topics: [
			{
				title: "Personal Development",
				description:
					"Build self-awareness, recognise your strengths and identify areas where you want to grow.",
			},
			{
				title: "Confidence and Self-Belief",
				description:
					"Develop a stronger sense of your abilities and become more confident in pursuing your goals.",
			},
			{
				title: "Goal Setting and Personal Growth",
				description:
					"Clarify what you want to achieve and consider practical steps towards your personal goals.",
			},
			{
				title: "Financial Awareness",
				description:
					"Develop a better understanding of financial opportunities and the importance of informed financial decisions.",
			},
			{
				title: "Wealth Creation Education",
				description:
					"Explore different ideas and opportunities related to building and managing wealth.",
			},
			{
				title: "Real Estate Investment Education",
				description:
					"Learn about real estate as a potential investment opportunity, with access to specialist knowledge from professional real estate consultants where appropriate.",
			},
		],
		audience: [
			"Women interested in personal development and self-improvement",
			"Women who want to build confidence and become more intentional about their goals",
			"Women interested in learning about wealth creation opportunities",
			"Women who want to understand real estate investment opportunities",
		],
		benefits: [
			{
				title: "Greater self-awareness",
				description:
					"Develop a clearer understanding of your strengths, goals and areas for growth.",
			},
			{
				title: "Increased confidence",
				description:
					"Become more confident in your abilities and the decisions you make about your future.",
			},
			{
				title: "Better financial awareness",
				description:
					"Gain exposure to financial opportunities and information that can help you make more informed decisions.",
			},
			{
				title: "Knowledge of real estate opportunities",
				description:
					"Develop a better understanding of real estate investment as one possible avenue for wealth creation.",
			},
		],
		process: [
			{
				title: "Make an enquiry",
				description:
					"Get in touch and share the areas of personal development or financial empowerment that interest you.",
			},
			{
				title: "Discuss your interests",
				description:
					"We discuss your goals and the areas you would like to understand better.",
			},
			{
				title: "Explore relevant guidance",
				description:
					"Depending on the subject, learning and guidance may be provided by Frances or through invited professionals with relevant expertise.",
			},
		],
		faqs: [
			{
				question: "What does personal and financial empowerment cover?",
				answer:
					"It covers personal development, confidence, goal setting, financial awareness and learning about opportunities for wealth creation, including real estate investment.",
			},
			{
				question: "Does Frances provide real estate investment education?",
				answer:
					"Yes. Frances shares knowledge and empowerment guidance in this area. Professional real estate consultants may also be invited to provide specialist information and guidance.",
			},
			{
				question: "Do I need experience in real estate to enquire?",
				answer:
					"You can enquire even if you are new to the subject. The aim is to help you learn more about real estate investment and understand the opportunities and considerations involved.",
			},
			{
				question: "Does the service guarantee investment returns?",
				answer:
					"No. Real estate investment involves risks, and returns are not guaranteed. The focus is on education, awareness and helping women make informed decisions.",
			},
		],
		relatedProgrammes: [],
	},

	{
		slug: "womens-wellness",
		title: "Women's Wellness",
		shortTitle: "Women's Wellness",
		icon: "leaf",
		eyebrow: "Wellbeing, connection and experience",
		tagline:
			"Make room for activities, experiences and connections that support your wellbeing.",
		intro:
			"Wellbeing is an important part of personal growth. Frances Ndu Consults encourages women to make time for activities and experiences that support an active, connected and fulfilling life.",
		overview:
			"Women's Wellness brings women together through activities and social experiences. These include golf, exercise and social gatherings. The aim is to create opportunities for women to enjoy new experiences, connect with others and give attention to their wellbeing.",
		topics: [
			{
				title: "Golf",
				description:
					"Take part in golf-related activities and enjoy opportunities to learn, participate and connect with other women.",
			},
			{
				title: "Exercise and Physical Activity",
				description:
					"Make time for physical activities that encourage movement and an active lifestyle.",
			},
			{
				title: "Social Gatherings",
				description:
					"Connect with other women through social activities and shared experiences.",
			},
			{
				title: "Wellbeing and Connection",
				description:
					"Create space for activities that encourage personal wellbeing and meaningful social interaction.",
			},
		],
		audience: [
			"Women interested in wellbeing and an active lifestyle",
			"Women who enjoy social activities and shared experiences",
			"Women interested in trying activities such as golf",
			"Women looking for opportunities to connect with others",
		],
		benefits: [
			{
				title: "Opportunities to stay active",
				description:
					"Make room for physical activities and experiences that encourage movement.",
			},
			{
				title: "New experiences",
				description:
					"Explore activities and interests that you may not have tried before.",
			},
			{
				title: "Social connection",
				description:
					"Meet and interact with other women through shared activities.",
			},
			{
				title: "Time for wellbeing",
				description:
					"Give yourself opportunities to step away from daily demands and take part in enjoyable activities.",
			},
		],
		process: [
			{
				title: "Make an enquiry",
				description:
					"Get in touch to learn more about the women's wellness activities.",
			},
			{
				title: "Find out what's planned",
				description:
					"Ask about available activities, gatherings and upcoming experiences.",
			},
			{
				title: "Take part",
				description:
					"Choose the activities that interest you and follow the participation details provided.",
			},
		],
		faqs: [
			{
				question: "What activities are part of Women's Wellness?",
				answer:
					"Activities include golf, exercise and social gatherings. You can enquire to learn more about what is available.",
			},
			{
				question: "Do I need to know how to play golf?",
				answer:
					"You can enquire about the golf activities and ask about the participation requirements for each activity.",
			},
			{
				question: "How can I find out about upcoming activities?",
				answer:
					"Contact Frances Ndu Consults to ask about planned activities and how to participate.",
			},
		],
		relatedProgrammes: [],
	},
];

export function getService(slug: string): Service | undefined {
	return services.find((service) => service.slug === slug);
}
