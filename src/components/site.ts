export const contact = {
  phone: "+961 81 528588",
  phoneHref: "tel:+96181528588",
  email: "hello@imarkagency.net",
  emailHref: "mailto:hello@imarkagency.net",
  instagram: "https://www.instagram.com/imark.agency/",
  facebook: "https://www.facebook.com/profile.php?id=61567542420923",
  linkedin: "https://www.linkedin.com",
  location: "Lebanon",
};

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Contact us", href: "/contact" },
];

export type Service = {
  num: string;
  slug: string;
  title: string;
  short: string;
  intro: string;
  includes: string[];
  seed: string;
  image?: string;
};

export const services: Service[] = [
  {
    num: "01",
    slug: "digital-marketing",
    title: "Digital Marketing",
    short:
      "We are professional marketers. We help you optimise your presence in the market and escalate your business.",
    intro:
      "From strategy to daily execution, we run marketing that is accountable and measurable. We find where your customers actually are, show up there with a clear message, and keep optimising until the numbers move.",
    includes: [
      "Market & competitor research",
      "Paid social campaigns",
      "SEO & content engine",
      "Social media management",
      "Performance reporting",
    ],
    seed: "imark-digital-marketing",
  },
  {
    num: "02",
    slug: "branding",
    title: "Branding / Brand Creation",
    short:
      "Whether you need to strengthen your brand presence or create a professional strong identity, we are your best option.",
    intro:
      "We build brands from the ground up or give existing ones a sharper edge. Strategy first, then a complete visual identity that works everywhere your brand appears, from logo to guidelines.",
    includes: [
      "Brand strategy & positioning",
      "Logo & visual identity",
      "Brand guidelines",
      "Identity creation from scratch",
      "Rebranding & refresh",
    ],
    seed: "imark-branding",
    image: "/imgs/service-2.jpg",
  },
  {
    num: "03",
    slug: "content-creation",
    title: "Content Creation & Coaching",
    short:
      "We create the right content and coach you on presenting it publicly over digital platforms.",
    intro:
      "Good content is produced and presented well. We create the visuals, videos and copy your platforms need, then coach your team to deliver it confidently in front of camera and audience.",
    includes: [
      "Photo & video production",
      "Copywriting & captions",
      "Reels & short-form content",
      "On-camera coaching",
      "Content calendars",
    ],
    seed: "imark-content-creation",
    image: "/imgs/service-3.jpg",
  },
  {
    num: "04",
    slug: "web-design",
    title: "Web Design",
    short:
      "We design the most professional, creative, responsive websites that follow design trends and are optimised for the search engines.",
    intro:
      "Websites that look sharp and work hard. We design and build responsive, fast sites that reflect your brand and are built to be found, with structure and SEO handled from the first wireframe.",
    includes: [
      "UI/UX design",
      "Responsive development",
      "SEO structure & optimisation",
      "CMS & easy editing",
      "Speed & performance",
    ],
    seed: "imark-web-design",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Elie Hobeika",
    role: "Architect, CEO & Founder",
    company: "Fractal Nine",
    avatar: "https://picsum.photos/seed/avatar-elie/96/96",
    quote:
      "The best marketing team I have ever worked with. They gave my brand the right direction and weight, and kept the follow-up.",
  },
  {
    name: "Sara Zougheib",
    role: "Dentist",
    company: "Sara Zougheib Dental Clinic",
    avatar: "https://picsum.photos/seed/avatar-sara/96/96",
    quote:
      "A very creative and professional agency. They worked hard and gave my brand a professional, unique identity.",
  },
  {
    name: "Baker Harake",
    role: "CEO & Social Consultant",
    company: "Escora",
    avatar: "https://picsum.photos/seed/avatar-baker/96/96",
    quote:
      "Professional branding experts with high standards. They built my whole brand from scratch and I was totally impressed.",
  },
];

export const clients = [
  "AITIC",
  "Fractal Nine",
  "Escora",
  "Coducators",
  "Flashup",
  "Zleaders",
  "Ala Boutique",
  "Ayache",
  "Donpresso",
  "CitySquare",
  "BB Clinic",
  "Sunrise",
  "Sogeco",
  "Waves",
];

export type CaseItem = {
  name: string;
  tags: string[];
  year: string;
  seed: string;
  featured?: boolean;
};

export const cases: CaseItem[] = [
  {
    name: "Escora",
    tags: ["Branding", "Identity Creation"],
    year: "2024",
    seed: "imark-case-escora",
    featured: true,
  },
  {
    name: "Fractal Nine",
    tags: ["Digital Marketing"],
    year: "2024",
    seed: "imark-case-fractalnine",
  },
  {
    name: "Sara Zougheib Dental Clinic",
    tags: ["Branding"],
    year: "2024",
    seed: "imark-case-sz",
  },
  {
    name: "Coducators",
    tags: ["Web Design", "Branding"],
    year: "2023",
    seed: "imark-case-coducators",
  },
  {
    name: "AITIC",
    tags: ["Branding"],
    year: "2023",
    seed: "imark-case-aitic",
  },
  {
    name: "Donpresso",
    tags: ["Digital Marketing", "Content"],
    year: "2025",
    seed: "imark-case-donpresso",
  },
  {
    name: "CitySquare",
    tags: ["Web Design"],
    year: "2025",
    seed: "imark-case-citysquare",
  },
  {
    name: "Ayache",
    tags: ["Content Creation"],
    year: "2024",
    seed: "imark-case-ayache",
  },
];
