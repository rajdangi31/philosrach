import Image from "next/image";
import angel from "@/about/aboutBG.jpg";
import portrait from "@/assets/profile.jpg";
import { Chapter, Grain } from "@/components/Chapter";
import { Correspondence } from "@/components/Correspondence";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Plate } from "@/components/Plate";
import { Reveal } from "@/components/Reveal";
import { Works } from "@/components/Works";
import { essays, experience, finished, iris, reading } from "@/lib/content";

const d = (n: number) => ({ "--d": n }) as React.CSSProperties;
const hairline = "border-ink/[0.13]";
const coverShadow =
  "shadow-[0_0_0_1px_oklch(0.2_0.018_50/0.1),0_22px_40px_-22px_oklch(0.2_0.018_50/0.55)]";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="content">
        <Hero />

        <Chapter id="preface" numeral="I" title="About" dark>
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(0,1fr)_30%]">
            <div className="max-w-measure space-y-6 text-[1.14rem] leading-[1.75]">
              <h2 className="fade-up text-[clamp(2.3rem,4vw,3.6rem)] leading-tight">Hi, I’m Raj.</h2>
              <p className="fade-up" style={d(1)}>
                I study computer science at the University of Toledo and expect to graduate in 2027.
                At my internship with Toledo Athletics, I build reporting tools for the marketing team.
              </p>
              <p className="fade-up" style={d(2)}>
                I wanted to know what happens between typing a sentence into a language model and
                getting an answer back. So I built{" "}
                <a className="link underline underline-offset-4" href="#gpt-2">a small version of GPT-2</a>{" "}
                that learns to predict one character at a time.
              </p>
              <p className="fade-up" style={d(3)}>
                Now I’m curious about what makes an answer useful. When I talk through an idea
                with a friend, I want them to tell me if I’ve missed something. How do you teach
                a model when to push back?
              </p>
              <p className="fade-up" style={d(4)}>
                Outside of code, I like movies, music and games. I also{" "}
                <a className="link underline underline-offset-4" href="#writing">write essays</a>,
                lately about consciousness and what we can explain.
              </p>
            </div>
            <Plate
              src={portrait}
              alt="Black and white portrait of Raj Dangi."
              aspect="aspect-[4/5]"
              position="56% 30%"
              sizes="(max-width: 768px) 80vw, 18rem"
              className="max-w-[20rem] xl:mt-2"
              dark
            />
          </div>
        </Chapter>

        <Chapter id="experience" numeral="II" title="Experience" lede="Work and research">
          <ol className={`border-b ${hairline}`}>
            {experience.map((item) => (
              <li
                key={item.role}
                className={`fade-up grid grid-cols-1 gap-3 border-t ${hairline} py-10 sm:grid-cols-[9rem_1fr] sm:gap-10`}
              >
                <div className="pt-2">
                  <p className="lining font-display text-[1.15rem] text-ink-3">{item.period}</p>
                  {item.current ? (
                    <p className="caps mt-2 flex items-center gap-2 text-[0.75rem] text-rubric">
                      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-rubric" />
                      Current
                    </p>
                  ) : null}
                </div>
                <div>
                  <h3 className="text-[clamp(1.65rem,2.8vw,2.2rem)] leading-[1.1]">{item.role}</h3>
                  <p className="mt-1.5 font-display text-[1.2rem] italic text-rubric">{item.org}</p>
                  <p className="mt-4 max-w-measure text-[1.1rem] leading-[1.72]">{item.text}</p>
                  <p className="caps mt-5 text-[0.78rem] text-ink-3">
                    {item.tags.map((t, j) => (
                      <span key={t}>
                        {j > 0 ? <span aria-hidden className="mx-2.5 text-rubric/60">·</span> : null}
                        {t}
                      </span>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Chapter>

        <Chapter id="iris" numeral="III" title="Iris" lede="How far behind is the backup?" dark>
          <div className="max-w-measure space-y-6 text-[1.15rem] leading-[1.72]">
            <p className="fade-up initial">
              In 2025, two classmates and I built Iris. We ran a site on an Arch Linux machine and kept
              a second copy on an Ubuntu virtual machine. We connected them over Tailscale and
              used HAProxy to send visitors to the backup if the main site stopped responding.
            </p>
            <p className="fade-up">
              We timed the switch in both directions. Once the main site recovered, it took
              about two seconds longer to switch back.
            </p>
          </div>
          <figure className={`fade-up my-12 border-y ${hairline} py-8`}>
            <figcaption className="caps mb-7 text-[0.88rem] text-rubric">Iris · Approximate switching times</figcaption>
            {iris.timings.map(({ label, seconds }) => (
              <div key={label} className="mt-5 grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 sm:grid-cols-[10rem_1fr_5rem]">
                <span>{label}</span>
                <span aria-hidden className="col-span-2 row-start-2 h-1 bg-white/10 sm:col-span-1 sm:col-start-2 sm:row-start-1">
                  <span className="block h-full bg-rubric" style={{ width: `${seconds / 5 * 100}%` }} />
                </span>
                <span className="lining text-right text-white">{seconds} sec</span>
              </div>
            ))}
          </figure>
          <div className="fade-up max-w-measure space-y-6 text-[1.15rem] leading-[1.72]">
            <p>
              Three seconds sounds quick. But imagine you save a change a minute before the
              main site goes down. Would you see it on the backup?
            </p>
            <p>
              Only if the next copy finished before the failure. We copied files every five minutes and the
              MariaDB database every ten. The backup could respond in seconds
              and still show you an earlier version of it.
            </p>
            <a href={iris.href} className="link inline-block border-b border-rubric pb-1">
              Read the paper and code on GitHub <span aria-hidden>↗</span>
            </a>
          </div>
        </Chapter>

        <Works />

        <Chapter
          id="writing"
          numeral="V"
          title="Writing"
          lede="Essays"
          dark
          backdrop={
            <div aria-hidden className="absolute inset-0 -z-10">
              <Grain glow="20% 70%" />
            </div>
          }
        >
          <ul className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2">
            {essays.map((e, i) => (
              <li key={e.title} className="fade-up" style={d(i)}>
                <a href={e.href} target="_blank" rel="noopener noreferrer" className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-black shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)]">
                    <Image
                      src={e.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 90vw, 30rem"
                      placeholder="blur"
                      className="object-cover opacity-80 grayscale-[0.7] transition duration-[1200ms] ease-out group-hover:scale-[1.04] group-hover:opacity-100 group-hover:grayscale-0"
                    />
                  </div>
                  <p className="caps lining mt-7 text-[0.8rem] text-white/45">{e.date} · Medium</p>
                  <h3 className="mt-3 text-[clamp(1.7rem,2.6vw,2.2rem)] leading-[1.12] !text-white/90 transition-colors duration-300 group-hover:!text-white">
                    {e.title}
                    <span
                      aria-hidden
                      className="ml-2.5 inline-block align-middle text-[0.5em] text-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-0.5 group-hover:text-[oklch(0.78_0.12_38)]"
                    >
                      ↗
                    </span>
                  </h3>
                  <span aria-hidden className="mt-4 block h-px w-full origin-left scale-x-[0.14] bg-rubric transition-transform duration-700 ease-out group-hover:scale-x-100" />
                  <p className="mt-4 max-w-[34rem] text-[1.06rem] leading-[1.7] text-white/60">{e.text}</p>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="https://medium.com/@rach.dev0731"
            target="_blank"
            rel="noopener noreferrer"
            className="caps fade-up mt-16 inline-flex items-center gap-2 border-b border-white/20 pb-1 text-[0.85rem] text-white/70 transition-colors hover:border-white/60 hover:text-white"
          >
            More essays on Medium <span aria-hidden>↗</span>
          </a>
        </Chapter>

        <Chapter
          id="reading"
          numeral="VI"
          title="Reading"
          lede="On my bookshelf"
        >
          <p className="caps fade-up text-[0.8rem] text-rubric">Reading now</p>
          {reading.map((b) => (
            <div key={b.title} className="fade-up group mt-6 flex items-end gap-6 sm:gap-10" style={d(1)}>
              <div
                className={`w-[42%] max-w-[15rem] shrink-0 overflow-hidden bg-paper-2 ${coverShadow} transition-transform duration-700 ease-out group-hover:-translate-y-1.5`}
              >
                <Image src={b.cover} alt={`Cover of ${b.title}`} sizes="(max-width: 640px) 42vw, 15rem" className="h-auto w-full" />
              </div>
              <div className="pb-2">
                <p className="font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.1] text-ink">{b.title}</p>
                <p className="mt-1.5 font-display text-[1.15rem] italic text-ink-3">{b.author}</p>
              </div>
            </div>
          ))}

          <div className={`mt-20 border-t ${hairline} pt-6`}>
            <p className="caps fade-up text-[0.8rem] text-rubric">Finished</p>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-x-10">
              {finished.map((b, i) => (
                <li key={b.title} className="fade-up group" style={d(i)}>
                  <div
                    className={`relative aspect-[2/3] overflow-hidden bg-paper-2 ${coverShadow} transition-transform duration-700 ease-out group-hover:-translate-y-1`}
                  >
                    <Image
                      src={b.cover}
                      alt={`Cover of ${b.title}`}
                      fill
                      sizes="(max-width: 640px) 44vw, (max-width: 1024px) 30vw, 18rem"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 font-display text-[1.05rem] leading-tight text-ink sm:text-[1.12rem]">{b.title}</p>
                  <p className="mt-0.5 font-display text-[0.95rem] italic text-ink-3">{b.author}</p>
                </li>
              ))}
            </ul>
          </div>
        </Chapter>

        <Chapter
          id="correspondence"
          numeral="VII"
          title="Contact"
          lede="Get in touch"
          dark
          backdrop={
            <div aria-hidden className="absolute inset-0 -z-10">
              <Image
                src={angel}
                alt=""
                fill
                sizes="100vw"
                placeholder="blur"
                className="animate-[drift_40s_ease-in-out_infinite_alternate] object-cover object-[60%_30%] opacity-50 grayscale motion-reduce:animate-none"
              />
              <Grain />
              <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.15_0_0)] via-[oklch(0.15_0_0/0.7)] to-[oklch(0.15_0_0/0.15)]" />
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[oklch(0.15_0_0)] to-transparent" />
            </div>
          }
        >
          <p className="fade-up mb-8 max-w-measure">
            Email me about a project, a research question or something I wrote.
            If you’ve read a book you think I’d like, send me the title.
          </p>
          <Correspondence />
        </Chapter>
      </main>
      <Footer dark />
      <Reveal />
    </>
  );
}
