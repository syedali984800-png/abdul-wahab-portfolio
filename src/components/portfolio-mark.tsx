/** The "My Portfolio" wordmark: signature badge plus underlined word. Sizes follow the font-size of the parent. */
export function PortfolioMark() {
  return (
    <span className="flex items-center gap-[0.3em] font-display font-extrabold leading-none tracking-tight">
      <span className="animate-rise" style={{ animationDelay: "0.1s" }}>
        <span className="shine bg-sky-gradient shadow-soft inline-block -rotate-6 rounded-[0.3em] px-[0.4em] pb-[0.1em] pt-[0.22em] font-signature text-[0.95em] font-normal leading-[0.8] tracking-normal text-primary-foreground">
          My
        </span>
      </span>
      <span className="animate-blur-in relative pb-[0.14em]" style={{ animationDelay: "0.3s" }}>
        <span className="text-ink-gradient">Portfolio</span>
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
      </span>
    </span>
  );
}
