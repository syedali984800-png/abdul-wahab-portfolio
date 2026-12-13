import { useEffect, useRef } from "react";
import logo from "@/assets/wahab-logo.png.asset.json";
import { profile } from "@/lib/profile";
import { GithubIcon, GmailIcon, GoogleCloudIcon, LinkedinIcon, MicrosoftIcon, WhatsappIcon } from "@/components/social-icons";

/**
 * Every badge rides the same ring at the same speed, evenly spaced, so badges
 * never meet each other and never reach the logo. Lengths are in % of the stage width (cqw).
 */
const RING_RADIUS = 37;
const RING_PERIOD = 28;

const badges: { label: string; href?: string; shape: string; phase: number; Icon: () => React.JSX.Element }[] = [
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    shape: "rounded-full",
    phase: 200,
    Icon: () => <GmailIcon className="size-full" />,
  },
  {
    label: "WhatsApp",
    href: profile.whatsapp,
    shape: "rounded-[38%]",
    phase: 260,
    Icon: () => <WhatsappIcon className="size-full text-[var(--brand-whatsapp)]" />,
  },
  {
    label: "LinkedIn",
    href: profile.linkedin,
    shape: "rounded-[30%]",
    phase: 140,
    Icon: () => <LinkedinIcon className="size-full text-[var(--brand-linkedin)]" />,
  },
  {
    // Shown only; not a link until the owner sends his GitHub address.
    label: "GitHub",
    shape: "rounded-[26%]",
    phase: 20,
    Icon: () => <GithubIcon className="size-full text-foreground" />,
  },
  {
    // Shown only, like GitHub: the owner has no Microsoft address to link yet.
    label: "Microsoft",
    shape: "rounded-[26%]",
    phase: 80,
    Icon: () => <MicrosoftIcon className="size-full" />,
  },
  {
    // Shown only, like GitHub: the owner has no Google Cloud address to link yet.
    label: "Google Cloud",
    shape: "rounded-[26%]",
    phase: 320,
    Icon: () => <GoogleCloudIcon className="size-full" />,
  },
];

const rad = (deg: number) => (deg * Math.PI) / 180;

/** Where a badge sits `seconds` into its lap of the shared ring: same size all the way round. */
function place(phase: number, seconds: number) {
  const angle = rad(phase) + (seconds / RING_PERIOD) * Math.PI * 2;
  const x = RING_RADIUS * Math.cos(angle);
  const y = RING_RADIUS * Math.sin(angle);
  return { transform: `translate(-50%, -50%) translate(${x.toFixed(2)}cqw, ${y.toFixed(2)}cqw)` };
}

/** The logo stands still while the contact badges circle it on one ring, clear of the logo and of each other. */
export function LogoOrbit({ className = "w-72 sm:w-96 lg:w-[30rem]" }: { className?: string }) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const paused = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = performance.now();
    let seconds = 0;
    const tick = (now: number) => {
      if (!paused.current) seconds += Math.min(now - last, 100) / 1000;
      last = now;
      badges.forEach((badge, i) => {
        const el = refs.current[i];
        if (!el) return;
        el.style.transform = place(badge.phase, seconds).transform;
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className={`@container relative mx-auto aspect-square ${className}`}
      // Keyboard focus only: a clicked badge keeps focus after its link opens, which would leave the ring frozen.
      onFocus={(e) => {
        paused.current = e.target.matches(":focus-visible");
      }}
      onBlur={() => {
        paused.current = false;
      }}
    >
      <div aria-hidden="true" className="animate-orbit-glow absolute inset-[18%]">
        <div className="absolute left-0 top-[8%] size-[58%] rounded-full bg-primary-glow/60 blur-2xl sm:blur-3xl" />
        <div className="absolute bottom-[8%] right-0 size-[58%] rounded-full bg-[var(--brand-warm-glow)] blur-2xl sm:blur-3xl" />
      </div>
      <div className="orbit-disc absolute left-1/2 top-1/2 z-20 grid size-[36%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-card">
        <img
          src={logo.url}
          alt="Syed Abdul Wahab logo"
          width={640}
          height={640}
          loading="lazy"
          className="size-[66%] rounded-full object-cover"
        />
      </div>
      {badges.map(({ label, href, shape, phase, Icon }, i) => {
        const shared = {
          ref: (el: HTMLElement | null) => {
            refs.current[i] = el;
          },
          className: `contact-badge-shadow absolute left-1/2 top-1/2 z-30 grid size-[19%] place-items-center bg-card p-[4.5%] will-change-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${shape}`,
          style: place(phase, 0),
        };
        return href ? (
          <a
            key={label}
            {...shared}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={label}
          >
            <Icon />
          </a>
        ) : (
          <span key={label} {...shared} role="img" aria-label={label}>
            <Icon />
          </span>
        );
      })}
    </div>
  );
}
