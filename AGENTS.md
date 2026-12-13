<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->
## Project rules
- Orbiting, contact-section and footer contact badges share logo SVGs from the social-icons module; this keeps their brand artwork identical. The header shows no contact icons (owner removed them).
- Contact badges circle the stationary logo on one shared ring in `LogoOrbit` (`place()`): same radius and speed, evenly spaced, at one constant size. Why: the owner wants badges that never grow or shrink, never overlap each other and never touch the logo. The ring pauses only while a badge has keyboard focus, never on pointer hover: the owner read the hover pause as the badges being stuck.
- Personal details (name, role, contact links) live in `src/lib/profile.ts`; components read from it. Why: one place to update when the owner sends real details.
- The two-tone name with signature is `BrandName` (`src/components/brand-name.tsx`), sized by the parent's font-size; it is the footer logo. The header shows the "My Portfolio" wordmark (`PortfolioMark`) at a small size, linking home, and the same wordmark heads `LogoOrbit` (owner's choice after trying the name there). The home h1 is the owner's name in the `BrandName` colours and lettering, with the signature written above the name rather than across it. That h1 signature uses the `font-script` token with `silver-ink` (owner asked for a different, silver-white signature there); `BrandName` keeps `font-signature`. The signature keeps its original soft white ink (`signature-ink`) in `BrandName`: the owner rejected a heavier, dark-edged version because it hid the name.
- Home page section h2s use the serif token `font-serif`; the name h1, buttons and other pages keep `font-display`. Why: the owner asked for a more professional lettering style on the home page, then asked for the name to match the logo.
- Colors, gradients, shadows and animations are tokens/utilities in `src/styles.css`; no hard-coded color classes in components.
- Any video or large media is a CDN asset (`*.asset.json` pointer); the binary never goes in the repo. Why: large binaries block commits.
- The intro section is centred text (the name h1 only, sitting close above the pictures: the owner removed the greeting, the badge, the role line and the paragraph) on the flat page background with no backdrop, glow, card, buttons or status pill, followed by `ProjectShowcase` showing the last three entries of `projects` (left, middle, right); About follows it directly (the owner removed the "How I work", sliding-words and "What I do" sections). Motion there is one soft rise on load plus the showcase scroll drift and hover lift, nothing looping. `LogoOrbit` lives under the `PortfolioMark` heading between Work and Contact (owner moved it down from the intro). Why: the owner wants one plain background colour and few, smooth animations.
- Links between the home and About pages carry `viewTransition`; the page fade is the `::view-transition-*(root)` rules in `src/styles.css`, with the header pinned by `site-header-pin`. Why: the owner wants About to open with a transition; hash links stay plain so same-page jumps do not flash.
- The header and `SiteFooter` are shared by every page; header/CTA links to home sections use `<Link to="/" hash="…">`, not `href="#…"`. Why: anchors must work from the About page too.
- The owner's websites live in `src/lib/projects.ts` (name, live URL, picture and logo asset pointers); the home `ProjectShowcase` shows the first three and `/projects` lists them all. Why: one list keeps both views in step.
- Website pictures are frameless (`shot-float`) and placed by the `showcase-*` / `tilt-*` utilities; each picture, on the home page and on `/projects`, is a link that opens its live site in a new tab (owner's request); `ProjectShowcase` only sets `--scroll` while scrolling, and sizes derive from `--shot-w` so phone and desktop share one arrangement. Why: the owner wants unboxed 3D pictures that look the same on every screen and rise on scroll.
- Links to and from `/projects` carry `viewTransition`, like About.

