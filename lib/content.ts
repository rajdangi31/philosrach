import type { StaticImageData } from "next/image";
import athenaPreview from "@/assets/Athena.png";
import caesarCover from "@/assets/Caesar Life of a Colossus.jpg";
import gebCover from "@/assets/Gödel, Escher, Bach an Eternal Golden Braid.jpg";
import gpt2Preview from "@/assets/GPT-2.png";
import lacanCover from "@/assets/The Lacanian Subject Between Language and Jouissance.jpg";
import nyxisPreview from "@/assets/nyxis-architecture.png";
import takeAPeekPreview from "@/assets/takeApeek.png";
import rocketRidePreview from "@/assets/Rocket-ride-club.png";
import siddharthaCover from "@/assets/Hermann Hesse Siddharta.jpg";
import ethicsCover from "@/assets/Nicomachean Ethics.jpg";
import republicCover from "@/assets/The Republic.jpg";
import gitaCover from "@/assets/The Bhagavad Gītā.jpg";
import mindWindowImage from "@/assets/What if mind is a window not a source.png";
import knowItWorksImage from "@/assets/We know it works. We do not know how.png";

export const site = {
  name: "Raj Dangi",
  url: "https://philosrach.com",
  description:
    "Raj Dangi studies computer science at the University of Toledo. Projects in web reliability and machine learning, essays on consciousness, and a reading list.",
  email: "rach.dev0731@gmail.com",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/rajdangi31" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rajdangi01/" },
  { label: "X", href: "https://x.com/philosrach" },
  { label: "Medium", href: "https://medium.com/@rach.dev0731" },
  { label: "Instagram", href: "https://www.instagram.com/not._raj_/" },
] as const;

export const chapters = [
  { id: "preface", numeral: "I", title: "About" },
  { id: "experience", numeral: "II", title: "Experience" },
  { id: "iris", numeral: "III", title: "Iris case study" },
  { id: "works", numeral: "IV", title: "More projects" },
  { id: "writing", numeral: "V", title: "Writing" },
  { id: "reading", numeral: "VI", title: "Reading" },
  { id: "correspondence", numeral: "VII", title: "Contact" },
] as const;

export type Experience = {
  period: string;
  role: string;
  org: string;
  text: string;
  tags: string[];
  current?: boolean;
};

export const experience: Experience[] = [
  {
    period: "2026",
    role: "Sports Analytics & Data Science Intern",
    org: "University of Toledo Athletics",
    current: true,
    text: "I work with the Athletics marketing team to turn recurring questions into reports. I also maintain the process that keeps the underlying data up to date.",
    tags: ["Analytics", "Data engineering", "Reporting"],
  },
  {
    period: "2025 – 2026",
    role: "First Author, Systems Research",
    org: "University of Toledo · ISDFS 2026",
    text: "Two classmates and I built Iris to test how quickly a backup server could take over. I was first author on our paper, which ISDFS 2026 accepted for oral presentation.",
    tags: ["Linux", "HAProxy", "Networking"],
  },
  {
    period: "2025 – April 2026",
    role: "Software Developer",
    org: "Batting Cleanup · civic tech",
    text: "I replaced manual cleanup logs with a QR code volunteers could scan to file a report in under five seconds. I used PostHog to find where people got stuck.",
    tags: ["TypeScript", "Product", "Analytics"],
  },
  {
    period: "2025",
    role: "AWS DeepRacer Competitor",
    org: "University of Toledo",
    text: "I wrote reward functions to teach a simulated car to race. I finished in the top five out of more than 60 competitors.",
    tags: ["Reinforcement learning"],
  },
];

export type Work = {
  id?: string;
  title: string;
  year: string;
  medium: string;
  text: string;
  href: string;
  image?: StaticImageData;
};

export const iris = {
  href: "https://github.com/rajdangi31/iris-lamp",
  timings: [
    { label: "Switch to backup", seconds: 3 },
    { label: "Return to primary", seconds: 5 },
  ],
};

export const works: Work[] = [
  {
    id: "gpt-2",
    title: "GPT-2 from Scratch",
    year: "2025",
    medium: "Machine learning · PyTorch",
    text: "I wrote a character tokenizer, the attention mechanism and the training loop for a small language model in PyTorch.",
    href: "https://github.com/rajdangi31/GPT-2",
    image: gpt2Preview,
  },
  {
    title: "NYXIS",
    year: "2026",
    medium: "Product · React Native, Supabase",
    text: "Set a goal and the app generates quests. You can submit proof of each quest and see how completing or missing it changes your stats.",
    href: "https://github.com/rajdangi31/NYXIS",
    image: nyxisPreview,
  },
  {
    title: "Rocket Ride Club",
    year: "2026",
    medium: "Product · TypeScript, Mapbox",
    text: "A ride-sharing app for students. You request a ride and follow the route until pickup. Still in progress.",
    href: "https://github.com/rajdangi31/rocket-ride-club",
    image: rocketRidePreview,
  },
  {
    title: "TakeApeek",
    year: "2025",
    medium: "Product · React, Supabase",
    text: "A social feed where friends can share photos, reply in threads and see new comments as they come in.",
    href: "https://github.com/rajdangi31/takeApeek",
    image: takeAPeekPreview,
  },
  {
    title: "Athena",
    year: "2026",
    medium: "Machine learning · Flask, OpenRouter",
    text: "A journal in the form of a conversation with a chatbot.",
    href: "https://github.com/rajdangi31/Athena",
    image: athenaPreview,
  },
  {
    title: "EvolutionLab",
    year: "2026",
    medium: "Machine learning · Python",
    text: "Two groups of agents search for food in a simulation. One evolves over generations and the other learns through Q-learning.",
    href: "https://github.com/rajdangi31/EvolutionLab",
  },
];

export const essays = [
  {
    date: "April 2026",
    title: "What If Mind Is a Window, Not a Source?",
    text: "What would change about the way we understand perception if the brain received consciousness the way a radio picks up a signal?",
    href: "https://medium.com/@rach.dev0731/what-if-mind-is-a-window-not-a-source-a4e72b95df88",
    image: mindWindowImage,
  },
  {
    date: "April 2026",
    title: "We Know It Works. We Don’t Know Why.",
    text: "How much do we need to understand a tool before we’re willing to rely on it?",
    href: "https://medium.com/@rach.dev0731/we-know-it-works-we-dont-know-why-27ea3f4fbcae",
    image: knowItWorksImage,
  },
];

export const reading = [{ title: "Gödel, Escher, Bach", author: "Douglas Hofstadter", cover: gebCover }];

export const finished = [
  { title: "Caesar: Life of a Colossus", author: "Adrian Goldsworthy", cover: caesarCover },
  { title: "The Lacanian Subject", author: "Bruce Fink", cover: lacanCover },
  { title: "Siddhartha", author: "Hermann Hesse", cover: siddharthaCover },
  { title: "Nicomachean Ethics", author: "Aristotle", cover: ethicsCover },
  { title: "The Republic", author: "Plato", cover: republicCover },
  { title: "The Bhagavad Gītā", author: "Vyāsa", cover: gitaCover },
];

export const skills = [
  { label: "Languages", items: "Python, TypeScript, JavaScript, C, C++, Java, SQL" },
  { label: "Systems", items: "Linux, Docker, networking, high-availability and failover design, Git" },
  { label: "Data", items: "PostgreSQL, Supabase, data pipelines, validation, reporting and dashboards" },
  { label: "AI / ML", items: "PyTorch, transformers, retrieval-augmented generation, LLM evaluation, reinforcement learning" },
];
