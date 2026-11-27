/**
 * My Journey, in true date order.
 * Each chapter has one kind of media; images live in public/journey/.
 */
/** A photo in public/journey/, with its pixel size so the page does not jump while it loads. */
export interface JourneyImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type ChapterMedia =
  | { kind: "diagram" }
  | { kind: "photo"; image: JourneyImage }
  | { kind: "photos"; images: JourneyImage[] }
  | { kind: "badge"; src: string; label: string; url: string }
  | { kind: "metrics"; items: { value: string; label: string }[] }
  | { kind: "film"; url: string; poster: { src: string; alt: string }; still: { src: string; alt: string }; credit: string; length: string }
  | { kind: "repo"; name: string; url: string; version: string; license: string; text: string };

export interface Chapter {
  id: string;
  /** Shown in the year index, for example "2024 - 2025" or "Today" */
  year: string;
  title: string;
  paragraphs: string[];
  media?: ChapterMedia;
  caption?: string;
}

export const journeyIntro = {
  title: "From control systems to cloud systems.",
  lede: "An engineer from Nairobi who moved from power grids to the cloud. The whole story on one page.",
};

export const chapters: Chapter[] = [
  {
    id: "control-engineering",
    year: "2019",
    title: "Learning how systems behave",
    paragraphs: [
      "In 2019 I started a BSc in Control Engineering at Multimedia University of Kenya. I learned to measure a system, compare it with where it should be and correct it automatically.",
      "It is the same loop I build in the cloud today: monitor, alert, fix, repeat. I graduated in 2023 with Second Class Honours, Upper Division.",
    ],
    media: { kind: "diagram" },
    caption: "A feedback control loop, the idea behind every alarm and scaling policy I build.",
  },
  {
    id: "kenya-power",
    year: "2023",
    title: "Hard hats at Kenya Power",
    paragraphs: [
      "My first engineering role was an internship at Kenya Power's E-plant Depot. I maintained and troubleshot electrical equipment, tested and repaired transformers and supported upgrades and new installations.",
      "Working on real infrastructure taught me that reliability and safety are designed in, not added later.",
    ],
    media: {
      kind: "photo",
      image: { src: "/journey/kenya-power.jpg", alt: "Jeff on site at Kenya Power in a hard hat, 2023", width: 443, height: 911 },
    },
    caption: "On site at Kenya Power, 2023.",
  },
  {
    id: "aws-restart",
    year: "2024",
    title: "Switching to the cloud",
    paragraphs: [
      "In January 2024 I joined AWS re/Start at Azubi Africa: Linux, networking, Python and core AWS services, full time.",
      "In April I passed AWS Certified Cloud Practitioner, my first certification, and in May I graduated from re/Start.",
    ],
    media: {
      kind: "badge",
      src: "/badges/aws-cloud-practitioner.png",
      label: "AWS Certified Cloud Practitioner",
      url: "https://www.credly.com/badges/46eedd72-460e-492b-9b89-747703c82749",
    },
  },
  {
    id: "freelance",
    year: "2024",
    title: "First clients, real systems",
    paragraphs: [
      "I started freelancing as a cloud engineer. I migrated Andy's Car Auction to AWS and built an ML-powered OCR pipeline for AcadeML on SageMaker and Lambda.",
      "I led projects in the CloudmyTribe community, running workshops for new cloud engineers, and in November I published my first article on Medium.",
    ],
    media: {
      kind: "metrics",
      items: [
        { value: "30%", label: "more customer reach for Andy's Car Auction" },
        { value: "24/7", label: "online auctions after the AWS migration" },
        { value: "25%", label: "faster document processing for AcadeML" },
        { value: "35%", label: "better stock tracking accuracy" },
      ],
    },
  },
  {
    id: "em-technology-house",
    year: "2024 - 2025",
    title: "Engineering for enterprise clients",
    paragraphs: [
      "From December 2024 to February 2025 I was a DevOps and cloud engineer at E&M Technology House, provisioning AWS with Terraform and cutting clients' total cost of ownership by 40%, with zero-downtime cutovers for retail and healthcare clients.",
    ],
    media: {
      kind: "photo",
      image: { src: "/journey/em-team.jpg", alt: "Jeff with the team at E&M Technology House", width: 683, height: 911 },
    },
    caption: "At E&M Technology House as a cloud engineer.",
  },
  {
    id: "going-deeper",
    year: "2025",
    title: "Going deeper, and in the room with AWS",
    paragraphs: [
      "In 2025 I went deeper: AWS Well-Architected Proficient in March, Kubernetes and Cloud Native Associate in May and AWS Machine Learning Foundations in June.",
      "That June I attended the AWS Data & AI Day in Nairobi, where the AWS CTO's keynote showed how companies are putting generative AI to work. In July I completed the McKinsey.org Forward Program, and I joined AWS Community Day at Zetech University with AWS Cloud Clubs.",
    ],
    media: {
      kind: "photos",
      images: [
        { src: "/journey/aws-keynote.jpg", alt: "The AWS CTO's keynote at AWS Data and AI Day, Nairobi", width: 1100, height: 619 },
        { src: "/journey/community-day.jpg", alt: "Jeff at AWS Community Day at Zetech University", width: 825, height: 1100 },
      ],
    },
    caption: "AWS Data & AI Day, Nairobi, June 2025, and AWS Community Day at Zetech University with AWS Cloud Clubs, 2025.",
  },
  {
    id: "cci-global",
    year: "2025 - 2026",
    title: "Data by day, cloud by night",
    paragraphs: [
      "In December 2025 I joined CCI Global HQ as a Data Analyst, working on commercial intelligence, data validation and bid analysis.",
      "In February 2026 I earned AWS Certified Solutions Architect - Professional. In July came the Google Cybersecurity Professional Certificate, and in September our mentorship pairing engine, Braid, received an Honorable Mention at Mentor Me Collective x Grow with Google.",
    ],
    media: {
      kind: "badge",
      src: "/badges/aws-solutions-architect-professional.png",
      label: "AWS Certified Solutions Architect - Professional",
      url: "https://www.credly.com/badges/9950608e-2a47-4fd5-a48e-c9188ab43a3b",
    },
  },
  {
    id: "people-going-places",
    year: "2026",
    title: "People Going Places",
    paragraphs: ["A one-minute film by Global Careers Africa about starting my career, and the support that made the difference."],
    media: {
      kind: "film",
      url: "https://www.globalcareers.africa/stories?video=professional-readiness-jeff-mbita",
      poster: { src: "/journey/film-banner.jpg", alt: "Jeff beside a Meet the Future of Work banner featuring his portrait" },
      still: { src: "/journey/film-still.jpg", alt: "Jeff speaking in the film" },
      credit: "Global Careers Africa · 2026",
      length: "1:00",
    },
    caption: "Plays on globalcareers.africa",
  },
  {
    id: "today",
    year: "Today",
    title: "Still building",
    paragraphs: [
      "In September 2026 I completed BeSA's Agentic AI: POC to Production on AWS.",
      "In November I released claude-code-governance-kit, open-source guardrails for teams adopting AI coding agents.",
      "Different systems, same instinct: measure, secure, improve. And I'm still learning.",
    ],
    media: {
      kind: "repo",
      name: "claude-code-governance-kit",
      url: "https://github.com/Mbitajeff/claude-code-governance-kit",
      version: "v0.1.1",
      license: "MIT",
      text: "Guardrails for AI coding agents",
    },
  },
];
