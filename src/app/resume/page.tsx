import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PrintButton } from "@/components/PrintButton";
import styles from "./resume.module.css";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Raj Dangi’s education, software development and data science experience, systems research, and projects.",
};

type Entry = {
  title: string;
  detail: string;
  dates: string;
  repo?: string;
  bullets: string[];
};

const experience: Entry[] = [
  {
    title: "Sports Analytics & Data Science Intern",
    detail: "University of Toledo Athletics",
    dates: "2026 – Present",
    bullets: [
      "Build Looker Studio reports and a web dashboard so marketing staff can compare ticket sales, email engagement, and ad spending across campaigns.",
      "Maintain data exports and check how reporting filters affect ticket sales totals before staff use the figures.",
    ],
  },
  {
    title: "Software Developer",
    detail: "Batting Cleanup",
    dates: "Aug 2025 – Apr 2026",
    bullets: [
      "Replaced manual cleanup logs with a TypeScript app that lets volunteers scan a QR code and submit a report in under 5 seconds.",
      "Tracked reporting steps in PostHog to identify where volunteers slowed down or got stuck.",
    ],
  },
];

const projects: Entry[] = [
  {
    title: "Iris High-Availability Web Stack",
    detail: "Linux, HAProxy, Tailscale, MySQL",
    dates: "2025 – 2026",
    repo: "iris-lamp",
    bullets: [
      "Worked with two classmates to build a two-server web stack. Used HAProxy for automatic failover, rsync for files, and mysqldump for database backups.",
      "Measured about 3 seconds to switch to the backup and 5 seconds to return to the primary server.",
      "First author of a paper on failover performance accepted for oral presentation at ISDFS 2026.",
    ],
  },
  {
    title: "NYXIS Goal Tracker",
    detail: "React Native, TypeScript, Supabase, PostgreSQL",
    dates: "2026",
    repo: "NYXIS",
    bullets: [
      "Used Supabase Edge Functions to turn personal goals into AI-generated tasks. Built a mobile workflow for users to submit proof of completion and track progress.",
    ],
  },
  {
    title: "Language Model Based on GPT-2",
    detail: "Python, PyTorch",
    dates: "2025",
    repo: "GPT-2",
    bullets: [
      "Implemented a character tokenizer, causal self-attention, and a training loop from scratch to train a transformer to predict the next character in a sequence.",
    ],
  },
  {
    title: "TakeAPeek Social Network",
    detail: "React, TypeScript, Supabase",
    dates: "2025",
    repo: "takeApeek",
    bullets: [
      "Built a real-time feed with photo uploads and threaded comments. Used Supabase Auth and PostgreSQL row-level security to control access to user data.",
    ],
  },
];

function Item({ entry }: { entry: Entry }) {
  return (
    <article className="avoid-break">
      <div className={styles.row}>
        <h3>
          {entry.repo ? <a href={`https://github.com/rajdangi31/${entry.repo}`}>{entry.title}</a> : entry.title}
          <span> | {entry.detail}</span>
        </h3>
        <span>{entry.dates}</span>
      </div>
      <ul>
        {entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
      </ul>
    </article>
  );
}

export default function ResumePage() {
  return (
    <>
      <Header home={false} />
      <main id="content" className="mx-auto max-w-[58rem] px-3 pb-20 pt-28 sm:px-8 print:max-w-none print:p-0">
        <div className="no-print mb-4 flex items-center justify-end gap-6">
          <PrintButton />
          <a className="rounded bg-ink px-4 py-2 font-sans text-sm text-paper" href="/Resume.pdf" download="Raj-Dangi-Resume.pdf">
            Download PDF
          </a>
        </div>
        <div className={styles.resume}>
          <header>
            <h1>Raj Dangi</h1>
            <div className={styles.contact}>
              <a href="mailto:raj.dangi@rockets.utoledo.edu">raj.dangi@rockets.utoledo.edu</a>
              <a href="https://philosrach.com">philosrach.com</a>
              <a href="https://www.linkedin.com/in/rajdangi01/">linkedin.com/in/rajdangi01</a>
              <a href="https://github.com/rajdangi31">github.com/rajdangi31</a>
            </div>
          </header>
          <section>
            <h2>Education</h2>
            <div className={styles.row}>
              <h3>University of Toledo <span>| Toledo, OH</span></h3>
              <span>Expected May 2027</span>
            </div>
            <p>Bachelor of Science in Computer Science</p>
            <p className="text-balance">Completed coursework: Data Structures, Algorithms, <span className="whitespace-nowrap">Operating Systems</span>, Computer Architecture, Computer Networks, Network Security</p>
          </section>
          <section>
            <h2>Experience</h2>
            {experience.map((entry) => <Item key={entry.title} entry={entry} />)}
          </section>
          <section>
            <h2>Projects</h2>
            {projects.map((entry) => <Item key={entry.title} entry={entry} />)}
          </section>
          <section>
            <h2>Technical Skills</h2>
            <p><strong>Languages:</strong> Python, TypeScript, JavaScript, SQL, C, C++, Java</p>
            <p><strong>Web and data:</strong> React, React Native, PostgreSQL, MySQL, Supabase, Looker Studio, PostHog</p>
            <p><strong>Systems and machine learning:</strong> Linux, Git, Docker, HAProxy, Tailscale, PyTorch, AWS DeepRacer</p>
          </section>
          <section>
            <h2>Competitions</h2>
            <div className={styles.row}>
              <h3>AWS DeepRacer <span>| University of Toledo</span></h3>
              <span>Jan 2025</span>
            </div>
            <p>Placed in the top 5 of 60+ competitors by writing reward functions to train a simulated race car.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
