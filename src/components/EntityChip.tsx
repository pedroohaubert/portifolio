import type { IconKey } from "../data/portfolio";
import { InlineIcon } from "./InlineIcons";

const entityLinkClass =
  "whitespace-nowrap font-medium text-ink-strong underline decoration-underline decoration-1 underline-offset-4 transition-[color,text-decoration-color] duration-150 ease-[var(--ease-ui)] hover:decoration-ink-strong";

const plainLinkClass =
  "font-medium text-ink-strong underline decoration-underline decoration-1 underline-offset-4 transition-[color,text-decoration-color] duration-150 ease-[var(--ease-ui)] hover:decoration-ink-strong";

/**
 * Uses native `inline` layout (not `inline-flex`) so every word inside shares
 * the exact same typographic baseline as surrounding prose (0px vertical drift).
 */
export function TechChip({ icon, label }: { icon: IconKey; label: string }) {
  return (
    <span className="whitespace-nowrap text-ink">
      <InlineIcon name={icon} className="mr-[4px] align-[-0.17em]" />
      {label}
    </span>
  );
}

export function EntityLink({
  icon,
  label,
  href,
  onClick,
}: {
  icon: IconKey;
  label: string;
  href?: string;
  onClick?: () => void;
}) {
  if (onClick) {
    return (
      <span className="whitespace-nowrap">
        <InlineIcon name={icon} className="mr-[4px] align-[-0.17em]" />
        <button
          type="button"
          onClick={onClick}
          className={`cursor-pointer border-0 bg-transparent p-0 ${entityLinkClass}`}
        >
          {label}
        </button>
      </span>
    );
  }
  return (
    <span className="whitespace-nowrap">
      <InlineIcon name={icon} className="mr-[4px] align-[-0.17em]" />
      <a
        href={href}
        target={href?.startsWith("http") ? "_blank" : undefined}
        rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
        className={entityLinkClass}
      >
        {label}
      </a>
    </span>
  );
}

export function ProseLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={plainLinkClass}
    >
      {label}
    </a>
  );
}
