import { useId } from "react";
import type { IconKey } from "../data/portfolio";

interface InlineIconProps {
  name: IconKey;
  size?: number;
  className?: string;
}

const RASTER_ICONS: Partial<Record<IconKey, { src: string; badgeClass: string }>> = {
  fourtrix: {
    src: "/icons/4trix.webp",
    badgeClass: "rounded-[3px] bg-white p-[1px]",
  },
  ufcspa: {
    src: "/icons/ufcspa.webp",
    badgeClass: "rounded-[3px] bg-white p-[1px]",
  },
  w2a: {
    src: "/icons/w2a.webp",
    badgeClass: "rounded-[3px]",
  },
  catboost: {
    src: "/icons/catboost.webp",
    badgeClass: "rounded-[2px]",
  },
  langchain: {
    src: "/icons/langchain.webp",
    badgeClass: "rounded-[3px]",
  },
  rex: {
    src: "/icons/rex.webp",
    badgeClass: "rounded-[3px]",
  },
  gui: {
    src: "/icons/gui.webp",
    badgeClass: "rounded-[3px]",
  },
  antigravity: {
    src: "/icons/antigravity.svg",
    badgeClass: "",
  },
  aside: {
    src: "/icons/aside.webp",
    badgeClass: "rounded-[3px]",
  },
  maestri: {
    src: "/icons/maestri.webp",
    badgeClass: "rounded-[3px]",
  },
  antinote: {
    src: "/icons/antinote.webp",
    badgeClass: "rounded-[3px]",
  },
};

function renderVectorPaths(name: IconKey, gradId: string) {
  switch (name) {
    case "cyrela":
      // Official Cyrela pitched-roof mark from cyrela.com.br/themes/cyrela/img/icons/logo.svg
      return (
        <g transform="translate(-0.7 -1.2) scale(0.32)">
          <path
            d="M26.1095 9.25806L8.91055 18.6044H43.4586C43.4586 18.6044 25.9998 9.32406 26.1095 9.25806ZM8.78247 22.5204V57.6251H43.8135V22.5204H8.78247ZM37.1315 49.7747C37.1306 50.0564 37.0184 50.3263 36.8196 50.5255C36.6208 50.7248 36.3515 50.8371 36.0703 50.8381H16.705C16.4241 50.8361 16.1553 50.7235 15.9567 50.5245C15.7581 50.3255 15.6457 50.0561 15.6438 49.7747V30.3671C15.6457 30.086 15.7582 29.817 15.9569 29.6186C16.1556 29.4202 16.4245 29.3083 16.705 29.3074H36.0703C36.3508 29.3083 36.6196 29.4202 36.8184 29.6186C37.0171 29.817 37.1296 30.086 37.1315 30.3671V49.7747Z"
            fill="#E11F1D"
          />
        </g>
      );

    case "outlier":
      // Official Outlier SVG mark from outlier.ai (use style stopColor for Redact compatibility)
      return (
        <g transform="scale(0.5)">
          <defs>
            <linearGradient
              id={gradId}
              x1="9.5"
              x2="23"
              y1="7"
              y2="25"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" style={{ stopColor: "#F7C7C8" }} />
              <stop offset="0.508" style={{ stopColor: "#C7CEDA" }} />
              <stop offset="1" style={{ stopColor: "#63DDFF" }} />
            </linearGradient>
          </defs>
          <rect width="32" height="32" fill="#000000" rx="16" />
          <circle cx="16" cy="16" r="7.5" fill="none" stroke={`url(#${gradId})`} strokeWidth="5" />
        </g>
      );

    case "python":
      return (
        <>
          <path
            d="M7.9 1.5c-2.6 0-2.5 1.1-2.5 1.1v1.2h2.6v.4H4.4S2 4 2 6.8c0 2.7 1.9 2.6 1.9 2.6h1.1V8.1s-.1-1.9 1.9-1.9h2.6s1.5 0 1.5-1.5V2.9s.2-1.4-3.1-1.4Zm-1.3.9a.55.55 0 1 1 0 1.1.55.55 0 0 1 0-1.1Z"
            fill="#3776AB"
          />
          <path
            d="M8.1 14.5c2.6 0 2.5-1.1 2.5-1.1v-1.2H8v-.4h3.6S14 12 14 9.2c0-2.7-1.9-2.6-1.9-2.6H11v1.3s.1 1.9-1.9 1.9H6.5S5 9.8 5 11.3v1.8s-.2 1.4 3.1 1.4Zm1.3-.9a.55.55 0 1 1 0-1.1.55.55 0 0 1 0 1.1Z"
            fill="#FFD43B"
          />
        </>
      );

    case "typescript":
      return (
        <>
          <rect x="1.2" y="1.2" width="13.6" height="13.6" rx="2.4" fill="#3178C6" />
          <path
            d="M4.2 7.5h4.3M6.35 7.5v5.1M12.3 8.5c-.35-.3-.8-.45-1.35-.45-.75 0-1.25.35-1.25.9 0 .55.4.8 1.25 1.05.95.28 1.55.65 1.55 1.45 0 .85-.7 1.35-1.75 1.35-.75 0-1.35-.22-1.8-.6"
            stroke="#ffffff"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      );

    case "azure":
      return (
        <>
          <path d="M7.2 2.2 2.1 12.6h3.2l3.4-6.9-1.5-3.5Z" fill="#38bdf8" />
          <path d="M8.6 2.2 6.2 7.8l3.5 3.8-4.1.9h8.3L8.6 2.2Z" fill="#0078D4" />
        </>
      );

    case "pytorch":
      return (
        <>
          <path
            d="M11.6 4.7a5 5 0 1 1-7.1 0L8 1.3l1.1 1.1-3.5 3.4a3.4 3.4 0 1 0 4.8 0l1.2-1.1Z"
            fill="#EE4C2C"
          />
          <circle cx="10.4" cy="3.5" r="1" fill="#EE4C2C" />
        </>
      );

    case "cloudflare":
      return (
        <>
          <path
            d="M11.7 11.4H4.2a2.4 2.4 0 0 1-.2-4.8A3.5 3.5 0 0 1 10.8 6a2.7 2.7 0 0 1 .9 5.4Z"
            fill="#F38020"
          />
          <path
            d="M11.5 11.4h1.9a1.5 1.5 0 0 0 0-3h-.7"
            stroke="#FAAE40"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
        </>
      );

    case "nextjs":
      return (
        <>
          <circle
            cx="8"
            cy="8"
            r="6.5"
            fill="#111111"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="0.9"
          />
          <path
            d="M5.5 11.2V5.1l6.1 7.3M10.5 5.1v4"
            stroke="#ffffff"
            strokeWidth="1.25"
            strokeLinecap="round"
            fill="none"
          />
        </>
      );

    case "oracle":
      return (
        <rect
          x="1.6"
          y="4.3"
          width="12.8"
          height="7.4"
          rx="3.7"
          fill="none"
          stroke="#F80000"
          strokeWidth="1.8"
        />
      );

    case "react":
      return (
        <>
          <circle cx="8" cy="8" r="1.4" fill="#61DAFB" />
          <ellipse cx="8" cy="8" rx="6.2" ry="2.4" fill="none" stroke="#61DAFB" strokeWidth="1.1" />
          <ellipse
            cx="8"
            cy="8"
            rx="6.2"
            ry="2.4"
            transform="rotate(60 8 8)"
            fill="none"
            stroke="#61DAFB"
            strokeWidth="1.1"
          />
          <ellipse
            cx="8"
            cy="8"
            rx="6.2"
            ry="2.4"
            transform="rotate(120 8 8)"
            fill="none"
            stroke="#61DAFB"
            strokeWidth="1.1"
          />
        </>
      );

    case "fastapi":
      return (
        <>
          <circle cx="8" cy="8" r="6.5" fill="#009688" />
          <path d="M8.6 3.8 5.2 8.8h2.6l-.4 3.4 3.4-5H8.2l.4-3.4Z" fill="#ffffff" />
        </>
      );

    case "docker":
      return (
        <path
          d="M4.5 6.8h1.6V5.3H4.5v1.5Zm2.2 0h1.6V5.3H6.7v1.5Zm2.2 0h1.6V5.3H8.9v1.5Zm-2.2-2h1.6V3.3H6.7v1.5ZM2.5 8.1h9.8c-.2 2.4-2.1 4.2-5 4.2-2.9 0-4.8-1.7-4.8-4.2Z"
          fill="#2496ED"
        />
      );

    case "postgres":
      return (
        <>
          <circle cx="8" cy="8" r="6.2" fill="#336791" />
          <path
            d="M5.5 6.8c0-1.3 1.1-2.2 2.5-2.2s2.5.9 2.5 2.2c0 1.4-.6 3.4-1.3 4.4M8 7.5v3.4"
            stroke="#ffffff"
            strokeWidth="1.25"
            strokeLinecap="round"
            fill="none"
          />
        </>
      );

    case "csharp":
      return (
        <>
          <rect x="1.5" y="1.5" width="13" height="13" rx="3" fill="#512BD4" />
          <path
            d="M7.6 5.6a2.6 2.6 0 1 0 0 4.8M10.4 6.2v3.6M12 6.2v3.6M9.6 7.3h3.2M9.6 8.7h3.2"
            stroke="#ffffff"
            strokeWidth="1.15"
            strokeLinecap="round"
            fill="none"
          />
        </>
      );

    case "java":
      return (
        <path
          d="M4.2 10.6c2.2.7 5.6.7 7.6-.2M5.2 12.6c1.9.5 4.3.5 5.8-.1M7.6 3.2c1.1 1.1-1.4 2.1.3 3.5M9.6 3.8c.8.8-1.1 1.6.2 2.6"
          stroke="#ED8B00"
          strokeWidth="1.3"
          strokeLinecap="round"
          fill="none"
        />
      );

    case "sql":
      return (
        <>
          <ellipse cx="8" cy="4" rx="5" ry="2" fill="none" stroke="#38BDF8" strokeWidth="1.3" />
          <path
            d="M3 4v8c0 1.1 2.24 2 5 2s5-.9 5-2V4M3 8c0 1.1 2.24 2 5 2s5-.9 5-2"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </>
      );

    case "vercel":
      return <path d="M8 2.4 14.2 13.2H1.8L8 2.4Z" fill="currentColor" />;

    case "claude":
      // Official Anthropic Claude terracotta starburst mark
      return (
        <g stroke="#D97757" strokeWidth="1.5" strokeLinecap="round">
          <path d="M8 2.1v11.8M2.1 8h11.8M3.8 3.8l8.4 8.4M12.2 3.8l-8.4 8.4" />
          <path
            d="M5.7 2.6l4.6 10.8M10.3 2.6L5.7 13.4M2.6 5.7l10.8 4.6M13.4 5.7L2.6 10.3"
            strokeWidth="1.15"
          />
        </g>
      );

    case "pi":
      // Official pi.dev geometric mark
      return (
        <g transform="translate(2 2) scale(0.0214)" fill="currentColor">
          <path d="M420 280H280V140H0V0H420V280Z" />
          <path d="M560 560H420V280H560V560Z" />
          <path d="M140 560H0V140H140V280H280V420H140V560Z" />
        </g>
      );

    default:
      return null;
  }
}

/**
 * Official company, university, and technology marks optically aligned to the
 * editorial text baseline. Decorative companions to visible labels -> aria-hidden / alt="".
 */
export function InlineIcon({ name, size = 15, className = "" }: InlineIconProps) {
  const rawId = useId();
  const gradId = `icon-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const raster = RASTER_ICONS[name];

  if (raster) {
    return (
      <img
        src={raster.src}
        alt=""
        width={size}
        height={size}
        decoding="async"
        className={`inline-block shrink-0 object-contain align-[-0.17em] ${raster.badgeClass} ${className}`.trim()}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      aria-hidden="true"
      focusable="false"
      className={`inline-block shrink-0 align-[-0.17em] ${className}`.trim()}
    >
      {renderVectorPaths(name, gradId)}
    </svg>
  );
}
