import { Link } from "@tanstack/react-router";
import type { IconKey } from "../data/portfolio";
import { InlineIcon } from "./InlineIcons";

interface BaseLeaderProps {
  title: string;
  meta: string;
  icon?: IconKey;
}

type LeaderRowProps =
  | (BaseLeaderProps & { kind: "project"; slug: string })
  | (BaseLeaderProps & { kind: "route"; to: "/resume" | "/stack" })
  | (BaseLeaderProps & { kind: "external"; href: string })
  | (BaseLeaderProps & { kind: "static" });

const baseRowClass =
  "group flex flex-col gap-0 py-[7px] text-[0.875rem] leading-[1.71] text-ink no-underline rounded-[2px] transition-colors duration-150 ease-[var(--ease-ui)] sm:flex-row sm:items-baseline sm:gap-3 sm:py-[5px]";

const interactiveRowClass = `${baseRowClass} [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink-strong`;

function RowInner({ title, meta, icon }: BaseLeaderProps) {
  return (
    <>
      <span className="inline-flex shrink-0 items-center gap-[7px]">
        {icon ? <InlineIcon name={icon} size={14} /> : null}
        <span>{title}</span>
      </span>
      <span
        className="hidden min-w-6 flex-1 -translate-y-1 border-b border-dotted border-line transition-colors duration-150 ease-[var(--ease-ui)] sm:block [@media(hover:hover)_and_(pointer:fine)]:group-hover:border-line-hover"
        aria-hidden="true"
      />
      <span className="shrink-0 tabular-nums text-ink-soft transition-colors duration-150 ease-[var(--ease-ui)] sm:whitespace-nowrap [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-ink">
        {meta}
      </span>
    </>
  );
}

export function LeaderRow(props: LeaderRowProps) {
  if (props.kind === "project") {
    return (
      <Link to="/projects/$slug" params={{ slug: props.slug }} className={interactiveRowClass}>
        <RowInner title={props.title} meta={props.meta} icon={props.icon} />
      </Link>
    );
  }
  if (props.kind === "route") {
    return (
      <Link to={props.to} className={interactiveRowClass}>
        <RowInner title={props.title} meta={props.meta} icon={props.icon} />
      </Link>
    );
  }
  if (props.kind === "external") {
    return (
      <a
        href={props.href}
        target="_blank"
        rel="noopener noreferrer"
        className={interactiveRowClass}
      >
        <RowInner title={props.title} meta={props.meta} icon={props.icon} />
      </a>
    );
  }
  return (
    <div className={baseRowClass}>
      <RowInner title={props.title} meta={props.meta} icon={props.icon} />
    </div>
  );
}
