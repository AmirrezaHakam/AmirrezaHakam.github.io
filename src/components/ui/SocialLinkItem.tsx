import type { SocialLink } from "../../data/types.ts";
import { SocialPlatformIcon } from "./Icons.tsx";

interface SocialLinkItemProps {
  readonly social: SocialLink;
  readonly soonLabel: string;
  readonly variant?: "icon-row" | "pill";
}

export function SocialLinkItem({
  social,
  soonLabel,
  variant = "icon-row",
}: SocialLinkItemProps) {
  if (!social.isPlaceholder) {
    return (
      <a
        href={social.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social.label}
        className={
          variant === "pill"
            ? "inline-flex items-center gap-2 rounded-md bg-canvas-deep/80 px-3.5 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            : "inline-flex h-10 w-10 items-center justify-center rounded-md bg-surface text-text-muted transition-colors hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        }
      >
        <SocialPlatformIcon platform={social.id} className="h-4 w-4 shrink-0" />
        {variant === "pill" ? <span dir="ltr">{social.label}</span> : null}
      </a>
    );
  }

  return (
    <span
      role="note"
      aria-label={`${social.label} (${social.note})`}
      title={social.note}
      className={
        variant === "pill"
          ? "inline-flex cursor-default items-center gap-2 rounded-md bg-canvas-deep/50 px-3.5 py-2 text-sm text-text-secondary select-none"
          : "inline-flex h-10 cursor-default items-center gap-1.5 rounded-md bg-surface/55 px-2.5 text-xs text-text-secondary select-none"
      }
    >
      <SocialPlatformIcon
        platform={social.id}
        className="h-4 w-4 shrink-0 opacity-70"
      />
      {variant === "pill" ? <span dir="ltr">{social.label}</span> : null}
      <span className="text-[0.6875rem] text-text-secondary">{soonLabel}</span>
    </span>
  );
}
