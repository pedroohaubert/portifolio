import { PROFILE } from "../data/portfolio";

export function SiteFooter() {
  return (
    <footer className="no-print mt-20 pb-14 text-[0.875rem] leading-[1.71] text-ink-soft">
      © 2026 {PROFILE.name}
    </footer>
  );
}
