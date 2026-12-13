import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Hand, Mail } from "lucide-react";
import { BrandName } from "@/components/brand-name";
import { LogoOrbit } from "@/components/logo-orbit";
import { ProjectShowcase } from "@/components/project-showcase";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LinkedinIcon, WhatsappIcon } from "@/components/social-icons";
import { profile } from "@/lib/profile";
import { projects } from "@/lib/projects";

const title = "Abdul Wahab — Portfolio";
const description =
  "Portfolio of Syed Abdul Wahab, a student and web developer building fast, clean and modern websites that look great on every screen.";

// The intro shows the three newest websites: left, middle, right.
const latest = projects.slice(-3);

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-background text-foreground">
      <div aria-hidden="true" className="bg-page-wash pointer-events-none fixed inset-0 -z-10" />
      <SiteHeader />

      <main>
        {/* Intro */}
        <section className="pb-16 pt-32 sm:pb-24 sm:pt-40">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 text-center">
            <p
              className="animate-rise inline-flex items-center gap-3 font-signature text-[2.9rem] leading-none text-primary sm:text-7xl"
              style={{ animationDelay: "0.2s" }}
            >
              <Hand aria-hidden="true" className="size-7 text-primary-deep sm:size-10" />
              Welcome, I'm
            </p>

            <h1
              className="animate-rise mt-2 font-display text-[clamp(2.5rem,12.4vw,4.5rem)] font-extrabold leading-[0.98] tracking-[-0.045em] sm:mt-3 sm:text-[5.25rem] lg:text-[6.5rem]"
              style={{ animationDelay: "0.32s" }}
            >
              <span className="text-ink-gradient block pb-[0.04em] lg:inline">{profile.signature}</span>{" "}
              <span className="inline-block whitespace-nowrap pb-[0.06em]">
                <span className="text-sky-gradient">{profile.firstName}</span>{" "}
                <span className="text-ink-gradient">{profile.lastName}</span>
              </span>
            </h1>

            <p
              className="animate-rise mt-6 inline-flex items-center gap-3 whitespace-nowrap text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-primary-deep min-[380px]:text-xs sm:mt-7 sm:gap-4 sm:text-sm sm:tracking-[0.32em]"
              style={{ animationDelay: "0.44s" }}
            >
              <span aria-hidden="true" className="bg-sky-gradient h-px w-8 max-[379px]:hidden sm:w-14" />
              {profile.role}
              <span aria-hidden="true" className="bg-sky-gradient h-px w-8 max-[379px]:hidden sm:w-14" />
            </p>

            <p
              className="animate-rise mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed"
              style={{ animationDelay: "0.56s" }}
            >
              I design and build fast, clean and modern websites that look great on every screen,
              with clear design and careful attention to detail.
            </p>
          </div>

          {/* The three newest websites: each picture opens its live site. */}
          <div className="animate-rise mt-12 sm:mt-16" style={{ animationDelay: "0.75s" }}>
            <ProjectShowcase items={latest} priority />
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-28 px-5 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <p className="flex items-center gap-4 sm:gap-5">
                <span aria-hidden="true" className="bg-sky-gradient h-px w-10 sm:w-16" />
                <span className="font-signature text-6xl leading-none text-primary sm:text-7xl">
                  About me
                </span>
                <span aria-hidden="true" className="bg-sky-gradient h-px w-10 sm:w-16" />
              </p>
              <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl">
                <span className="text-ink-gradient">Curious by nature,</span>{" "}
                <span className="relative inline-block pb-[0.12em] text-primary">
                  developer
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 300 14"
                    preserveAspectRatio="none"
                    fill="none"
                    className="absolute inset-x-0 bottom-0 h-[0.13em] w-full text-primary"
                  >
                    <path d="M3 9C70 2 190 1 297 7" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>{" "}
                <span className="text-ink-gradient">by choice.</span>
              </h2>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">
                I'm{" "}
                <span className="font-semibold text-foreground">
                  {profile.signature} {profile.firstName} {profile.lastName}
                </span>
                , a student and web developer who enjoys turning ideas into websites people love
                to use. Here is what drives me, how I got here and where I'm heading.
              </p>
              <Link
                to="/about"
                viewTransition
                className="group mt-10 inline-flex items-center gap-4 rounded-full font-display text-lg font-semibold tracking-wide text-foreground transition-colors duration-300 hover:text-primary-deep focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary-deep sm:text-xl"
              >
                <span className="relative pb-1.5">
                  View about me
                  <span
                    aria-hidden="true"
                    className="bg-sky-gradient absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-[0.35] rounded-full transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-6 text-primary transition-transform duration-500 ease-out group-hover:translate-x-2"
                />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-28 py-20 sm:py-28">
          <Reveal className="mx-auto flex max-w-3xl flex-col items-center px-5 text-center">
            <p className="flex items-center gap-4 sm:gap-5">
              <span aria-hidden="true" className="bg-sky-gradient h-px w-10 sm:w-16" />
              <span className="font-signature text-6xl leading-none text-primary sm:text-7xl">
                My Projects
              </span>
              <span aria-hidden="true" className="bg-sky-gradient h-px w-10 sm:w-16" />
            </p>
            <h2 className="mt-5 font-display text-5xl font-extrabold leading-none tracking-tight sm:text-7xl">
              <span className="relative inline-block pb-[0.14em]">
                <span className="text-ink-gradient">Websites</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 14"
                  preserveAspectRatio="none"
                  fill="none"
                  className="absolute inset-x-0 bottom-0 h-[0.13em] w-full text-primary"
                >
                  <path d="M3 9C70 2 190 1 297 7" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed">
              Six live websites, designed and built by me. Here are three of them.
            </p>
          </Reveal>

          <Reveal className="mt-12 sm:mt-16">
            <ProjectShowcase />
          </Reveal>

          <Reveal className="mt-12 flex justify-center px-5 sm:mt-16">
            <Link
              to="/projects"
              viewTransition
              className="btn-quiet group inline-flex h-14 items-center gap-4 whitespace-nowrap rounded-full pl-7 pr-2 font-display text-base font-semibold tracking-wide text-foreground transition duration-300 hover:-translate-y-1 hover:text-primary-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep sm:text-lg"
            >
              Enter all projects
              <span className="bg-sky-gradient grid size-10 place-items-center rounded-full text-primary-foreground">
                <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-500 ease-out group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </section>

        {/* Logo */}
        <section id="logo" className="scroll-mt-28 px-5 pb-20 sm:pb-28">
          <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <h2 aria-label={`${profile.signature} ${profile.firstName} ${profile.lastName}`}>
              <BrandName className="text-3xl sm:text-5xl" />
            </h2>
          </Reveal>
          <Reveal className="mt-8 sm:mt-10">
            <LogoOrbit className="w-60 sm:w-72 lg:w-80" />
          </Reveal>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-28 px-5 pb-20 sm:pb-28">
          <Reveal className="mx-auto max-w-6xl">
            <div className="shadow-soft relative overflow-hidden rounded-[2rem] border border-border bg-card px-6 py-16 text-center sm:px-12 sm:py-20">
              <div className="relative">
                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
                  Let's build something together.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-muted-foreground sm:text-lg">
                  Have a project in mind? Send me a message and I'll get back to you soon.
                </p>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shine bg-sky-gradient shadow-sky inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-1"
                  >
                    <WhatsappIcon className="size-5" /> WhatsApp
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background px-6 font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary-deep"
                  >
                    <LinkedinIcon className="size-5" /> LinkedIn
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-background px-6 font-semibold text-foreground transition duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary-deep"
                  >
                    <Mail className="size-5" /> Email
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

<SiteFooter className="-mt-20 sm:-mt-28" />
    </div>
  );
}
