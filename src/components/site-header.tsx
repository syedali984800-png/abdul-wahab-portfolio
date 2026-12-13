import { Link } from "@tanstack/react-router";
import { Send } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="site-header-pin fixed inset-x-0 top-0 z-50">
      <div aria-hidden="true" className="nav-veil pointer-events-none absolute inset-x-0 top-0 -z-10" />
      <nav
        aria-label="Main"
        className="animate-blur-in flex w-full items-center justify-center px-4 pb-4 pt-7 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4 md:px-10 md:pb-5 md:pt-8"
      >
        <span aria-hidden="true" className="hidden md:block" />

        <Link
          to="/"
          aria-label="My Portfolio, home"
          className="group inline-flex items-center gap-2.5 rounded-full px-3 py-2 font-display text-[0.7rem] font-semibold uppercase leading-none tracking-[0.32em] text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:text-xs"
        >
          <span aria-hidden="true" className="bg-sky-gradient block h-px w-5 rounded-full transition-all duration-300 group-hover:w-7" />
          <span>My Portfolio</span>
          <span aria-hidden="true" className="bg-sky-gradient block h-px w-5 rounded-full transition-all duration-300 group-hover:w-7" />
        </Link>

        <Link
          to="/"
          hash="contact"
          aria-label="Contact me"
          className="shine bg-sky-gradient shadow-soft group hidden h-11 shrink-0 items-center gap-2 justify-self-end rounded-full px-6 text-[0.95rem] md:inline-flex font-semibold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span>
            Contact me
          </span>
          <Send className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </nav>
    </header>
  );
}
