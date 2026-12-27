"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale, PortfolioContent } from "../../data/types.ts";
import { CloseIcon, DownloadIcon, MenuIcon } from "../ui/Icons.tsx";
import { getUiChrome } from "../ui/uiLabels.ts";

interface NavbarProps {
  readonly locale: Locale;
  readonly nav: PortfolioContent["nav"];
  readonly onToggleLocale: () => void;
}

export function Navbar({ locale, nav, onToggleLocale }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const chrome = getUiChrome(locale);

  const closeMobileMenu = useCallback((restoreFocus = false) => {
    setMobileOpen(false);
    if (restoreFocus) {
      menuButtonRef.current?.focus();
    }
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMobileMenu(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen, closeMobileMenu]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-4 focus:z-60 focus:rounded-md focus:border focus:border-accent-primary focus:bg-surface-active focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      >
        {chrome.skipToContent}
      </a>

      <header className="sticky top-0 z-50 border-b border-border-subtle/40 bg-canvas-deep/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <a
            href="#top"
            className="inline-flex min-w-0 items-center gap-2 text-base font-semibold tracking-tight text-text-primary transition-colors hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
          >
            <span
              dir="ltr"
              aria-hidden="true"
              className="shrink-0 font-mono text-sm font-bold text-accent-primary"
            >
              &lt;/&gt;
            </span>
            <span className="truncate">{nav.brandName}</span>
          </a>

          <nav
            aria-label={chrome.primaryNavAria}
            className="hidden items-center gap-6 lg:flex"
          >
            <a
              href="#top"
              className="text-sm font-medium text-text-muted transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
            >
              {chrome.homeNav}
            </a>
            {nav.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-sm font-medium text-text-muted transition-colors hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onToggleLocale}
              aria-label={nav.localeSwitchAriaLabel}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md bg-surface px-3 text-xs font-medium text-text-muted transition-colors hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
            >
              <span
                dir="ltr"
                className={
                  locale === "en"
                    ? "font-semibold text-text-primary"
                    : "text-text-muted"
                }
              >
                EN
              </span>
              <span aria-hidden="true" className="text-border-strong">
                /
              </span>
              <span
                className={
                  locale === "fa"
                    ? "font-semibold text-text-primary"
                    : "text-text-muted"
                }
              >
                فارسی
              </span>
            </button>

            <a
              href={nav.downloadCv.href}
              download
              className="hidden h-9 items-center gap-2 rounded-md border border-border-strong/65 bg-surface px-3.5 text-xs font-semibold text-text-primary transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring sm:inline-flex"
            >
              <DownloadIcon className="h-3.5 w-3.5 shrink-0" />
              <span>{nav.downloadCv.label}</span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileOpen ? chrome.closeMenuAria : chrome.openMenuAria
              }
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md bg-surface text-text-primary transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring lg:hidden"
            >
              {mobileOpen ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <nav
            id="mobile-nav-drawer"
            aria-label={chrome.mobileNavAria}
            className="border-t border-border-subtle/40 bg-canvas-deep px-4 pt-3 pb-5 sm:px-6 lg:hidden"
          >
            <ul className="flex flex-col gap-1 text-start">
              <li>
                <a
                  href="#top"
                  onClick={() => closeMobileMenu(false)}
                  className="block rounded-md px-3 py-2.5 text-sm font-medium text-text-muted transition-colors hover:bg-surface hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                >
                  {chrome.homeNav}
                </a>
              </li>
              {nav.items.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => closeMobileMenu(false)}
                    className="block rounded-md px-3 py-2.5 text-sm font-medium text-text-muted transition-colors hover:bg-surface hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-3 pt-3 border-t border-border-subtle/35">
              <a
                href={nav.downloadCv.href}
                download
                onClick={() => closeMobileMenu(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-border-strong/65 bg-surface px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <DownloadIcon className="h-4 w-4 shrink-0" />
                <span>{nav.downloadCv.label}</span>
              </a>
            </div>
          </nav>
        ) : null}
      </header>
    </>
  );
}
