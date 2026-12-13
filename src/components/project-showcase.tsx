import { useEffect, useRef } from "react";
import { type Project, projects, SHOT_HEIGHT, SHOT_WIDTH } from "@/lib/projects";

/**
 * Three website pictures floating in 3D: one in the middle, and one half off each side of the
 * screen. As the page is scrolled down they drift up, the side ones faster than the middle one.
 * `items` are shown left, middle, right; without it the first three websites are shown with the
 * first in the middle. `priority` is for a stage on the first screen: its pictures load at once.
 */
export function ProjectShowcase({ items, priority = false }: { items?: Project[]; priority?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const height = window.innerHeight;
      // -1 as the stage comes in from the bottom, 0 in the middle of the screen, 1 as it leaves at the top.
      const progress = (height / 2 - (box.top + box.height / 2)) / height;
      el.style.setProperty("--scroll", Math.max(-1, Math.min(1, progress)).toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const [first, second, third] = projects;
  const [left, middle, right] = items ?? [second, first, third];
  const shots = [
    { project: left, place: "showcase-left" },
    { project: middle, place: "showcase-center z-10" },
    { project: right, place: "showcase-right" },
  ];

  return (
    <div ref={stage} data-testid="project-showcase" className="showcase-stage relative w-full">
      {shots.map(({ project, place }) =>
        project ? (
          <a
            key={project.name}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.name} live website`}
            className={`group absolute block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep sm:rounded-2xl ${place}`}
          >
            <img
              src={project.image}
              alt={`${project.name} website`}
              width={SHOT_WIDTH}
              height={SHOT_HEIGHT}
              loading={priority ? "eager" : "lazy"}
              {...(priority && place.includes("center") ? { fetchPriority: "high" as const } : {})}
              className="shot-float shot-lift h-auto w-full rounded-lg sm:rounded-2xl"
            />
          </a>
        ) : null,
      )}
    </div>
  );
}
