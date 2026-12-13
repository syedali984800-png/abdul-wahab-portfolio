import { useEffect, useRef } from "react";
import { projects, SHOT_HEIGHT, SHOT_WIDTH } from "@/lib/projects";

/**
 * Three website pictures floating in 3D: one in the middle, and one half off each side of the
 * screen. As the page is scrolled down they drift up, the side ones faster than the middle one.
 */
export function ProjectShowcase() {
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

  const [middle, left, right] = projects;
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
            className={`absolute block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep sm:rounded-2xl ${place}`}
          >
            <img
              src={project.image}
              alt={`${project.name} website`}
              width={SHOT_WIDTH}
              height={SHOT_HEIGHT}
              loading="lazy"
              className="shot-float h-auto w-full rounded-lg sm:rounded-2xl"
            />
          </a>
        ) : null,
      )}
    </div>
  );
}
