import type { IconKey } from "../data/portfolio";
import { InlineIcon } from "./InlineIcons";

interface BaseLeaderProps {
  title: string;
  meta: string;
  icon?: IconKey;
}

type LeaderRowProps =
  | (BaseLeaderProps & { kind: "action"; onClick: () => void })
  | (BaseLeaderProps & { kind: "download"; href: string; download: string })
  | (BaseLeaderProps & { kind: "external"; href: string })
  | (BaseLeaderProps & { kind: "static" });

const baseRowClass =
  "group flex w-full flex-col gap-0 py-[7px] text-left text-[0.875rem] leading-[1.71] text-ink no-underline rounded-[2px] transition-colors duration-150 ease-[var(--ease-ui)] sm:flex-row sm:items-baseline sm:gap-3 sm:py-[6px]";

const interactiveRowClass = `${baseRowClass} cursor-pointer border-0 bg-transparent px-0 [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink-strong`;

function RowInner({ title, meta, icon }: BaseLeaderProps) {
  return (
    <>
      <span className="inline-flex shrink-0 items-center gap-[7px]">
        {icon ? <InlineIcon name={icon} size={14} /> : null}
        <span>{title}</span>
      </span>
      <span
        className="hidden h-px min-w-6 flex-1 -translate-y-[3px] bg-line/65 transition-colors duration-150 ease-[var(--ease-ui)] sm:block [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-line-hover"
        aria-hidden="true"
      />
      <span className="shrink-0 tabular-nums text-ink-soft transition-colors duration-150 ease-[var(--ease-ui)] sm:whitespace-nowrap [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-ink">
        {meta}
      </span>
    </>
  );
}

export function LeaderRow(props: LeaderRowProps) {
  if (props.kind === "action") {
    return (
      <button type="button" onClick={props.onClick} className={interactiveRowClass}>
        <RowInner title={props.title} meta={props.meta} icon={props.icon} />
      </button>
    );
  }
  if (props.kind === "download") {
    return (
      <a href={props.href} download={props.download} className={interactiveRowClass}>
        <RowInner title={props.title} meta={props.meta} icon={props.icon} />
      </a>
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
