import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, GraduationCap, Lightbulb, Target } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/lib/profile";

const title = "About me — Abdul Wahab";
const description =
  "Why Syed Abdul Wahab chose software development, his learning journey so far and the kind of developer he aims to become.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const story = [
  {
    Icon: Lightbulb,
    label: "The spark",
    title: "Why software development",
    text: "I have always been curious about how websites and apps work behind the screen. Writing a few lines of code and watching them become something real that people can use is what pulled me in, and that excitement has only grown with every project.",
  },
  {
    Icon: GraduationCap,
    label: "The path",
    title: "My learning journey",
    text: "I started with the basics of HTML and CSS, then moved on to JavaScript, React and TypeScript. I learn best by building: each project teaches me something new, from planning a layout to fixing bugs and making pages fast and easy to use on any device.",
  },
  {
    Icon: Target,
    label: "The goal",
    title: "The developer I aim to be",
    text: "I want to become a dependable full-stack developer who writes clean, well-organised code and builds products that solve real problems. I aim to work well in a team, keep learning every day and take ownership of the work I deliver.",
  },
];

const skills = [
  "HTML & CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Tailwind CSS",
  "Node.js",
  "Responsive design",
  "UI animation",
];

function About() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-background text-foreground">
      <div aria-hidden="true" className="bg-page-wash pointer-events-none fixed inset-0 -z-10" />
      <SiteHeader />

      <main className="px-5">
        {/* Opening */}
        <section className="mx-auto flex max-w-5xl flex-col items-center pb-16 pt-32 text-center sm:pb-24 sm:pt-40">
          <Link
            to="/"
            viewTransition
            className="animate-rise group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground transition-colors duration-300 hover:text-primary-deep"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to home
          </Link>
          <p className="animate-rise mt-10 flex items-center gap-4 sm:gap-5" style={{ animationDelay: "0.15s" }}>
            <span aria-hidden="true" className="bg-sky-gradient h-px w-10 sm:w-16" />
            <span className="font-signature text-6xl leading-none text-primary sm:text-7xl">About me</span>
            <span aria-hidden="true" className="bg-sky-gradient h-px w-10 sm:w-16" />
          </p>
          <h1
            className="animate-blur-in mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
            style={{ animationDelay: "0.3s" }}
          >
            <span className="text-ink-gradient">Curious by nature,</span>{" "}
            <span className="relative inline-block pb-[0.12em]">
              <span className="text-sky-gradient">developer</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 300 14"
                preserveAspectRatio="none"
                fill="none"
                className="animate-draw absolute inset-x-0 bottom-0 h-[0.13em] w-full origin-left text-primary"
                style={{ animationDelay: "1s" }}
              >
                <path d="M3 9C70 2 190 1 297 7" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>{" "}
            <span className="text-ink-gradient">by choice.</span>
          </h1>
          <p
            className="animate-rise mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed"
            style={{ animationDelay: "0.6s" }}
          >
            I'm{" "}
            <span className="font-semibold text-foreground">
              {profile.signature} {profile.firstName} {profile.lastName}
            </span>
            , a {profile.role.toLowerCase()} who enjoys turning ideas into websites people love to
            use. This is what drives me, how I got here and where I'm heading.
          </p>
        </section>

        {/* Story */}
        <section aria-label="My story" className="mx-auto max-w-5xl">
          <ol>
            {story.map(({ Icon, label, title: name, text }, i) => (
              <li key={name} className="border-t border-border py-14 sm:py-20">
                <Reveal className="group grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
                  <div className="flex items-start gap-5 md:flex-col md:gap-6">
                    <span
                      aria-hidden="true"
                      className="text-sky-gradient font-display text-7xl font-extrabold leading-[0.85] tracking-tighter transition-transform duration-500 group-hover:-translate-y-1 sm:text-8xl md:text-9xl"
                    >
                      0{i + 1}
                    </span>
                    <p className="flex items-center gap-3 pt-2 text-xs font-semibold uppercase tracking-[0.3em] text-primary-deep md:pt-0">
                      <Icon aria-hidden="true" className="size-5 text-primary" />
                      {label}
                    </p>
                  </div>
                  <div>
                    <h2 className="text-ink-gradient font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                      {name}
                    </h2>
                    <span
                      aria-hidden="true"
                      className="bg-sky-gradient mt-6 block h-0.5 w-14 origin-left rounded-full transition-transform duration-500 group-hover:scale-x-[2.5]"
                    />
                    <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">
                      {text}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills */}
        <section className="mx-auto max-w-5xl border-t border-border py-14 text-center sm:py-20">
          <Reveal>
            <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-deep">
              What I work with
            </h2>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 font-display text-2xl font-bold tracking-tight sm:gap-x-7 sm:text-4xl">
              {skills.map((skill, i) => (
                <li key={skill} className="flex items-center gap-5 sm:gap-7">
                  <span className="text-ink-gradient transition-transform duration-300 hover:-translate-y-1">
                    {skill}
                  </span>
                  {i < skills.length - 1 && (
                    <span aria-hidden="true" className="bg-sky-gradient size-1.5 rounded-full sm:size-2" />
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Closing */}
        <section className="mx-auto max-w-5xl border-t border-border pb-10 pt-14 text-center sm:pt-20">
          <Reveal className="flex flex-col items-center">
            <p className="font-signature text-5xl leading-none text-primary-deep sm:text-6xl">
              Let's build something
            </p>
            <h2 className="text-ink-gradient mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
              Open to job opportunities.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              I'm looking for a role where I can contribute to a team, keep learning and grow as a
              developer.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/"
                hash="contact"
                className="shine bg-sky-gradient shadow-sky inline-flex h-14 items-center gap-2 rounded-full px-8 font-display font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-1"
              >
                Contact me <ArrowUpRight className="size-4" />
              </Link>
              <Link
                to="/"
                viewTransition
                className="inline-flex h-14 items-center gap-2 rounded-full border border-border bg-background px-8 font-display font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary-deep"
              >
                <ArrowLeft className="size-4" /> Back to home
              </Link>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
