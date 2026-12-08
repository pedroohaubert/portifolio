import { useEffect, useId, useRef, useState } from "react";
import { type ThemeChoice, usePreferences } from "../state/preferences";

interface ThemeOption {
  value: ThemeChoice;
  label: { en: string; pt: string };
}

const THEME_OPTIONS: ThemeOption[] = [
  { value: "system", label: { en: "system", pt: "sistema" } },
  { value: "light", label: { en: "light", pt: "claro" } },
  { value: "dark", label: { en: "dark", pt: "escuro" } },
];

export function ThemePicker({ triggerClassName }: { triggerClassName: string }) {
  const { locale, theme, systemTheme, setTheme } = usePreferences();
  const [open, setOpen] = useState(false);

  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const triggerId = `theme-trigger-${rawId}`;
  const menuId = `theme-menu-${rawId}`;

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);
  const enterOnOpenRef = useRef(false);
  const pointerDownRef = useRef(false);

  const supportsInvoker =
    typeof HTMLButtonElement !== "undefined" &&
    Object.hasOwn(HTMLButtonElement.prototype, "commandForElement");

  const activeLabel = THEME_OPTIONS.find((opt) => opt.value === theme)?.label[locale] ?? theme;
  const systemHint = locale === "pt" ? (systemTheme === "dark" ? "escuro" : "claro") : systemTheme;

  // Keyboard & focusgroup handling (installs arrow-key fallback only when native focusgroup is absent)
  useEffect(() => {
    const group = groupRef.current;
    const popover = popoverRef.current;
    const trigger = triggerRef.current;
    if (!group || !popover || !trigger) return;

    group.setAttribute("aria-labelledby", triggerId);
    const hasNativeFocusgroup = "focusGroup" in HTMLElement.prototype;
    if (!hasNativeFocusgroup) {
      group.setAttribute("role", "menu");
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        popover.hidePopover();
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        popover.hidePopover();
        trigger.focus({ preventScroll: true });
        return;
      }
      if (hasNativeFocusgroup) return;
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      const items = Array.from(group.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"));
      const current = items.indexOf(document.activeElement as HTMLButtonElement);
      if (current < 0) return;
      const next =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? items.length - 1
            : (current + (event.key === "ArrowUp" ? -1 : 1) + items.length) % items.length;
      event.preventDefault();
      event.stopImmediatePropagation();
      items[next]?.focus({ preventScroll: true });
    };
    group.addEventListener("keydown", onKeyDown, true);
    return () => group.removeEventListener("keydown", onKeyDown, true);
  }, [triggerId]);

  // Sync open state, anchor positioning fallback, focus movement, and outside-focus close
  useEffect(() => {
    const popover = popoverRef.current;
    const trigger = triggerRef.current;
    const group = groupRef.current;
    if (!popover || !trigger || !group) return;

    const positionFallback = () => {
      if (typeof CSS !== "undefined" && CSS.supports("position-area", "block-end")) return;
      const rect = trigger.getBoundingClientRect();
      const menuRect = popover.getBoundingClientRect();
      const gap = 8;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let left = rect.right - menuRect.width;
      left = Math.max(12, Math.min(left, vw - menuRect.width - 12));
      let top = rect.bottom + gap;
      if (top + menuRect.height > vh - 12 && rect.top - menuRect.height - gap >= 12) {
        top = rect.top - menuRect.height - gap;
      }
      popover.style.left = `${Math.round(left)}px`;
      popover.style.top = `${Math.round(top)}px`;
    };

    const onToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      const isNowOpen = toggleEvent.newState === "open";
      setOpen(isNowOpen);

      if (isNowOpen) {
        positionFallback();
        if (enterOnOpenRef.current) {
          enterOnOpenRef.current = false;
          const firstItem =
            group.querySelector<HTMLButtonElement>('button[aria-checked="true"]') ??
            group.querySelector<HTMLButtonElement>("button");
          firstItem?.focus({ preventScroll: true });
        } else if (pointerDownRef.current) {
          pointerDownRef.current = false;
        }
      } else {
        enterOnOpenRef.current = false;
      }
    };

    const onDocumentFocusIn = (event: FocusEvent) => {
      if (!popover.matches(":popover-open")) return;
      const target = event.target as Node | null;
      if (target && !popover.contains(target) && !trigger.contains(target)) {
        popover.hidePopover();
      }
    };

    popover.addEventListener("toggle", onToggle);
    document.addEventListener("focusin", onDocumentFocusIn);
    return () => {
      popover.removeEventListener("toggle", onToggle);
      document.removeEventListener("focusin", onDocumentFocusIn);
    };
  }, []);

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const popover = popoverRef.current;
    const group = groupRef.current;
    if (!popover || !group) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (popover.matches(":popover-open")) {
        const first = group.querySelector<HTMLButtonElement>("button");
        first?.focus({ preventScroll: true });
      } else {
        enterOnOpenRef.current = true;
        triggerRef.current?.click();
      }
    } else if (event.key === "Enter" || event.key === " ") {
      if (!popover.matches(":popover-open")) {
        enterOnOpenRef.current = true;
      }
    }
  };

  const triggerAttrs: Record<string, string> = supportsInvoker
    ? { commandfor: menuId, command: "toggle-popover" }
    : { popovertarget: menuId, popovertargetaction: "toggle" };

  return (
    <>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={
          locale === "pt"
            ? `Tema de cor (atual: ${activeLabel})`
            : `Color theme (current: ${activeLabel})`
        }
        onPointerDown={() => {
          pointerDownRef.current = true;
        }}
        onKeyDown={handleTriggerKeyDown}
        className={`${triggerClassName} ${open ? "text-ink-strong" : ""}`.trim()}
        {...triggerAttrs}
      >
        <span>{activeLabel}</span>
        <svg
          width="10"
          height="10"
          viewBox="0 0 12 12"
          aria-hidden="true"
          focusable="false"
          className={`inline-block shrink-0 transition-transform duration-150 ease-[var(--ease-ui)] ${
            open ? "rotate-180" : "rotate-0"
          }`}
        >
          <path
            d="M2.5 4.5 6 8l3.5-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Placed directly after its trigger so browsers add no implicit aria-details */}
      <div
        ref={popoverRef}
        id={menuId}
        {...({ popover: "auto" } as Record<string, string>)}
        className="theme-menu-popover m-0 min-w-[186px] rounded-xl border border-line/80 bg-surface p-1.5 text-ink shadow-[0_12px_32px_-8px_rgba(0,0,0,0.28)]"
      >
        <div ref={groupRef} {...({ focusgroup: "menu nomemory" } as Record<string, string>)}>
          <fieldset
            aria-label={locale === "pt" ? "Escolher tema" : "Choose theme"}
            className="m-0 flex flex-col gap-0.5 border-0 p-0"
          >
            {THEME_OPTIONS.map((opt) => {
              const checked = theme === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="menuitemradio"
                  aria-checked={checked}
                  onClick={() => setTheme(opt.value)}
                  onPointerMove={(e) => {
                    if (
                      document.elementFromPoint(e.clientX, e.clientY)?.closest("button") ===
                      e.currentTarget
                    ) {
                      e.currentTarget.focus({ preventScroll: true });
                    }
                  }}
                  className="theme-menu-item flex w-full cursor-pointer items-center gap-2.5 rounded-lg border-0 bg-transparent px-2.5 py-2 text-left text-[0.875rem] leading-[1.25] text-ink-strong transition-colors duration-100 hover:bg-ground/70 focus:outline-none focus-visible:bg-ground/70"
                >
                  <span>{opt.label[locale]}</span>
                  {opt.value === "system" ? (
                    <span
                      className="hint ml-auto text-[0.8125rem] text-ink-soft"
                      aria-hidden="true"
                    >
                      {systemHint}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </fieldset>
        </div>
      </div>
    </>
  );
}
