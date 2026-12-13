import { BrandName } from "@/components/brand-name";
import { FooterContactLinks } from "@/components/social-icons";
import { cn } from "@/lib/utils";

/** Page footer shared by every page: name, contact badges and copyright. */
export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer className={cn("relative isolate px-5 pb-8 pt-10 sm:pt-12", className)}>
      <div aria-hidden="true" className="foot-veil pointer-events-none absolute inset-x-0 bottom-0 -z-10" />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-3 text-center">
        <BrandName className="text-2xl sm:text-3xl" />
        <FooterContactLinks />
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Abdul Wahab. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
