import { Link } from "@tanstack/react-router";
import { Send } from "lucide-react";
import { BrandName } from "@/components/brand-name";
import { profile } from "@/lib/profile";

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
          aria-label={`${profile.signature} ${profile.firstName} ${profile.lastName}, home`}
          className="rounded-full px-2 py-2 text-[1.35rem] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:text-[1.6rem]"
        >
          <BrandName />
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
