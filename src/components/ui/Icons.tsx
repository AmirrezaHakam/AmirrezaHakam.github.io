import type { SVGProps } from "react";
import type { SocialPlatformId } from "../../data/types.ts";

type IconProps = SVGProps<SVGSVGElement>;

export function GitHubIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12,2C6.48,2,2,6.48,2,12.02c0,4.42,2.87,8.18,6.84,9.5c0.5,0.08,0.68-0.22,0.68-0.48c0-0.24-0.01-0.87-0.01-1.7c-2.78,0.6-3.37-1.34-3.37-1.34c-0.45-1.16-1.11-1.47-1.11-1.47c-0.91-0.62,0.07-0.61,0.07-0.61c1,0.07,1.53,1.03,1.53,1.03c0.89,1.53,2.34,1.09,2.91,0.83c0.09-0.65,0.35-1.09,0.64-1.34c-2.22-0.25-4.56-1.11-4.56-4.95c0-1.09,0.39-1.99,1.03-2.69c-0.1-0.25-0.45-1.27,0.1-2.65c0,0,0.84-0.27,2.75,1.03A9.56,9.56,0,0,1,12,6.84c0.85,0,1.71,0.11,2.5,0.34c1.91-1.3,2.75-1.03,2.75-1.03c0.55,1.38,0.2,2.4,0.1,2.65c0.64,0.7,1.03,1.6,1.03,2.69c0,3.85-2.34,4.7-4.57,4.94c0.36,0.31,0.68,0.92,0.68,1.85c0,1.34-0.01,2.42-0.01,2.75c0,0.27,0.18,0.58,0.69,0.48A10.02,10.02,0,0,0,22,12.02C22,6.48,17.52,2,12,2Z"
      />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M19,3A2,2,0,0,1,21,5v14a2,2,0,0,1-2,2H5a2,2,0,0,1-2-2V5a2,2,0,0,1,2-2h14Zm-0.5,15.5v-5.3a3.26,3.26,0,0,0-3.26-3.26c-0.85,0-1.84,0.52-2.28,1.3v-1.11h-2.79v8.37h2.79v-4.93c0-0.77,0.62-1.4,1.39-1.4a1.4,1.4,0,0,1,1.4,1.4v4.93h2.75ZM6.88,8.56a1.68,1.68,0,0,0,1.68-1.68c0-0.93-0.75-1.69-1.68-1.69a1.69,1.69,0,0,0-1.69,1.69c0,0.93,0.76,1.68,1.69,1.68Zm1.39,9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function TelegramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M11.94,2A10,10,0,1,0,22,12,10,10,0,0,0,11.94,2Zm4.96,7.22c0.1,0,0.32,0.02,0.47,0.14a0.51,0.51,0,0,1,0.17,0.33c0.02,0.08,0.04,0.31,0.02,0.47c-0.18,1.9-0.96,6.5-1.36,8.63c-0.17,0.9-0.5,1.2-0.82,1.23c-0.7,0.07-1.23-0.46-1.9-0.9c-1.06-0.69-1.65-1.12-2.68-1.8c-1.19-0.78-0.42-1.21,0.26-1.91c0.18-0.18,3.25-2.98,3.31-3.23c0.01-0.03,0.01-0.15-0.06-0.21s-0.17-0.04-0.25-0.02c-0.11,0.02-1.79,1.14-5.06,3.35c-0.48,0.33-0.91,0.49-1.3,0.48c-0.43-0.01-1.25-0.24-1.87-0.44c-0.75-0.25-1.35-0.37-1.3-0.79c0.03-0.22,0.33-0.44,0.89-0.66c3.5-1.52,5.83-2.53,7-3.01c3.33-1.39,4.03-1.63,4.48-1.64Z" />
    </svg>
  );
}

export function SocialPlatformIcon({
  platform,
  className = "h-4 w-4",
}: {
  readonly platform: SocialPlatformId;
  readonly className?: string;
}) {
  switch (platform) {
    case "github":
      return <GitHubIcon className={className} />;
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "telegram":
      return <TelegramIcon className={className} />;
  }
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M5,12h14" />
      <path d="m12,5,7,7-7,7" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M7,17L17,7" />
      <path d="M7,7h10v10" />
    </svg>
  );
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12,19V5" />
      <path d="m5,12,7-7,7,7" />
    </svg>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M21,15v4a2,2,0,0,1-2,2H5a2,2,0,0,1-2-2v-4" />
      <path d="m7,10,5,5,5-5" />
      <path d="M12,15V3" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22,7-8.97,5.7a1.94,1.94,0,0,1-2.06,0L2,7" />
    </svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M20,10c0,6-8,12-8,12s-8-6-8-12a8,8,0,0,1,16,0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M4,6h16" />
      <path d="M4,12h16" />
      <path d="M4,18h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M18,6L6,18" />
      <path d="m6,6,12,12" />
    </svg>
  );
}
