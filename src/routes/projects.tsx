import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { projects, SHOT_HEIGHT, SHOT_WIDTH, siteHost } from "@/lib/projects";
import { cn } from "@/lib/utils";

const title = "My projects — Abdul Wahab";
const description =
  "Six live websites designed and built by Syed Abdul Wahab, each with its name, logo and a link to the live site.";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/projects" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: Projects,
});

function Projects() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-background text-foreground">
      <div aria-hidden="true" className="bg-page-wash pointer-events-none fixed inset-0 -z-10" />
      <SiteHeader />

      <main className="px-5">
        {/* Opening */}
        <section className="mx-auto flex max-w-5xl flex-col items-center pb-14 pt-32 text-center sm:pb-20 sm:pt-40">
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
            <span className="font-signature text-6xl leading-none text-primary sm:text-7xl">My Projects</span>
            <span aria-hidden="true" className="bg-sky-gradient h-px w-10 sm:w-16" />
          </p>
          <h1
            className="animate-blur-in mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-7xl"
            style={{ animationDelay: "0.3s" }}
          >
            <span className="text-ink-gradient">Websites</span>{" "}
            <span className="text-sky-gradient">made by me.</span>
          </h1>
          <p
            className="animate-rise mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl sm:leading-relaxed"
            style={{ animationDelay: "0.6s" }}
          >
            {projects.length} live websites, designed and built by me. Open any of them to see the
            real site.
          </p>
        </section>

        {/* All websites */}
        <section aria-label="All websites" className="mx-auto max-w-6xl">
          <ol>
            {projects.map((project, i) => {
              const flipped = i % 2 === 1;
              return (
                <li key={project.url} className="border-t border-border py-14 sm:py-24">
                  <Reveal className="grid items-center gap-10 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-16">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.name} live website`}
                      className={cn(
                        "tilt-stage block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary-deep",
                        flipped && "md:order-2",
                      )}
                    >
                      <img
                        src={project.image}
                        alt={`${project.name} website`}
                        width={SHOT_WIDTH}
                        height={SHOT_HEIGHT}
                        {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
                        className={cn(
                          "shot-float h-auto w-full rounded-lg sm:rounded-2xl",
                          flipped ? "tilt-right" : "tilt-left",
                        )}
                      />
                    </a>

                    <div className="flex min-w-0 flex-col items-center text-center md:items-start md:text-left">
                      <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] text-primary-deep">
                        <span aria-hidden="true" className="text-sky-gradient font-display text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">
                          0{i + 1}
                        </span>
                        {project.kind}
                      </p>
                      {project.logo && (
                        <img
                          src={project.logo.src}
                          alt={`${project.name} logo`}
                          width={project.logo.width}
                          height={project.logo.height}
                          loading="lazy"
                          className="mt-7 h-12 w-auto max-w-[13rem] rounded-md object-contain sm:h-14"
                        />
                      )}
                      <h2 className="text-ink-gradient mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                        {project.name}
                      </h2>
                      <span aria-hidden="true" className="bg-sky-gradient mt-5 block h-0.5 w-14 rounded-full" />
                      <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
                        {project.text}
                      </p>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-quiet group mt-8 inline-flex h-12 max-w-full items-center gap-3 rounded-full pl-5 pr-1.5 text-sm font-semibold text-foreground transition duration-300 hover:-translate-y-0.5 hover:text-primary-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep"
                      >
                        <span aria-hidden="true" className="animate-ring size-2 shrink-0 rounded-full bg-primary" />
                        <span className="shrink-0">Live website</span>
                        <span className="hidden min-w-0 truncate font-normal text-muted-foreground min-[440px]:inline">
                          {siteHost(project.url)}
                        </span>
                        <span className="bg-sky-gradient grid size-9 shrink-0 place-items-center rounded-full text-primary-foreground">
                          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                        </span>
                      </a>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Closing */}
        <section className="mx-auto flex max-w-5xl justify-center border-t border-border pb-10 pt-14 sm:pt-20">
          <Reveal>
            <Link
              to="/"
              viewTransition
              className="btn-quiet group inline-flex h-12 items-center gap-2.5 rounded-full px-6 font-display text-sm font-semibold text-foreground transition duration-300 hover:-translate-y-0.5 hover:text-primary-deep"
            >
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" />
              Back to home
            </Link>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
