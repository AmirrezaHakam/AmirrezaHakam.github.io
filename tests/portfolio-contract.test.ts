import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

import { getUiChrome } from "../src/components/ui/uiLabels.ts";
import { dictionaries, en, fa } from "../src/data/index.ts";
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  getLocaleDirection,
  isLocale,
  readStoredLocale,
  resolveLocale,
  writeStoredLocale,
  type KeyValueStorage,
} from "../src/lib/locale.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");

function collectStructuralPaths(value: unknown, prefix = "$"): string[] {
  if (value === null || typeof value !== "object") {
    return [`${prefix}:${value === null ? "null" : typeof value}`];
  }

  if (Array.isArray(value)) {
    const entries = [`${prefix}:array[${value.length}]`];
    value.forEach((item, index) => {
      entries.push(...collectStructuralPaths(item, `${prefix}[${index}]`));
    });
    return entries;
  }

  const record = value as Record<string, unknown>;
  const keys = Object.keys(record).sort();
  const entries = [`${prefix}:object{${keys.join(",")}}`];
  for (const key of keys) {
    entries.push(...collectStructuralPaths(record[key], `${prefix}.${key}`));
  }
  return entries;
}

function collectStrings(
  value: unknown,
  prefix = "$",
): Array<{ path: string; text: string }> {
  if (typeof value === "string") {
    return [{ path: prefix, text: value }];
  }
  if (value === null || typeof value !== "object") {
    return [];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) =>
      collectStrings(item, `${prefix}[${index}]`),
    );
  }
  const record = value as Record<string, unknown>;
  return Object.entries(record).flatMap(([key, child]) =>
    collectStrings(child, `${prefix}.${key}`),
  );
}

function normalizeDigitsToAscii(input: string): string {
  return input
    .replace(/[۰-۹]/g, (digit) =>
      String(digit.charCodeAt(0) - "۰".charCodeAt(0)),
    )
    .replace(/[٠-٩]/g, (digit) =>
      String(digit.charCodeAt(0) - "٠".charCodeAt(0)),
    );
}

function looksLikeLeakedPhone(input: string): boolean {
  const normalized = normalizeDigitsToAscii(input);
  if (/tel:/i.test(normalized)) {
    return true;
  }
  // Iranian mobile/landline patterns (+98..., 0098..., 09xxxxxxxxx) or 10+ contiguous digits
  if (/(?:\+98|0098|09)\s*[-().\s]*\d(?:[-().\s]*\d){7,}/.test(normalized)) {
    return true;
  }
  if (/\d{10,}/.test(normalized.replace(/[\s()-]/g, ""))) {
    return true;
  }
  return false;
}

function walkSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkSourceFiles(fullPath));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      results.push(fullPath);
    }
  }
  return results;
}

describe("Bilingual Portfolio Content Contract (EN / FA)", () => {
  it("enforces exact recursive structural and key parity between en and fa dictionaries", () => {
    const enShape = collectStructuralPaths(en);
    const faShape = collectStructuralPaths(fa);
    assert.deepEqual(faShape, enShape);
    assert.equal(dictionaries.en.locale, "en");
    assert.equal(dictionaries.en.direction, "ltr");
    assert.equal(dictionaries.fa.locale, "fa");
    assert.equal(dictionaries.fa.direction, "rtl");
  });

  it("ensures every string field in en and fa is non-empty and trimmed", () => {
    for (const [localeKey, dict] of Object.entries(dictionaries)) {
      const strings = collectStrings(dict);
      assert.ok(
        strings.length > 40,
        `Expected rich content dictionary for ${localeKey}`,
      );
      for (const { path: fieldPath, text } of strings) {
        assert.ok(
          text.trim().length > 0,
          `Empty string found at ${localeKey}:${fieldPath}`,
        );
      }
    }
  });

  it("locks the 4 stats, 3 skill groups, 4 ordered projects, and research items", () => {
    const expectedStatValues = ["4+", "15+", "10+", "15+"];
    const expectedSkillGroupIds = [
      "deep-learning-ai",
      "fullstack-backend",
      "databases-infra",
    ];
    const expectedProjectOrder = [
      "skaj",
      "rasadstock",
      "tabriz-shoes-store",
      "swinunet-gan-pet-denoising",
    ];

    for (const dict of [en, fa]) {
      assert.equal(dict.stats.length, 4);
      assert.deepEqual(
        dict.stats.map((item) => item.value),
        expectedStatValues,
      );

      assert.equal(dict.skills.groups.length, 3);
      assert.deepEqual(
        dict.skills.groups.map((group) => group.id),
        expectedSkillGroupIds,
      );

      assert.equal(dict.projects.items.length, 4);
      assert.deepEqual(
        dict.projects.items.map((project) => project.id),
        expectedProjectOrder,
      );

      assert.equal(dict.about.education.length, 2);
      assert.equal(dict.research.items.length, 2);
      assert.equal(dict.contact.email, "amirrezahakam@gmail.com");
      assert.equal(dict.contact.emailHref, "mailto:amirrezahakam@gmail.com");
    }

    assert.deepEqual(
      en.projects.items.map((project) => project.title),
      [
        "Skaj",
        "RasadStock",
        "Tabriz Shoes Store",
        "SwinUNet-GAN PET Denoising",
      ],
    );
  });

  it("never leaks any phone number in dictionaries or source files", () => {
    for (const [localeKey, dict] of Object.entries(dictionaries)) {
      for (const { path: fieldPath, text } of collectStrings(dict)) {
        assert.equal(
          looksLikeLeakedPhone(text),
          false,
          `Potential phone number leaked at ${localeKey}:${fieldPath} -> "${text}"`,
        );
      }
    }

    const srcFiles = walkSourceFiles(path.join(repoRoot, "src"));
    for (const filePath of srcFiles) {
      const source = fs.readFileSync(filePath, "utf8");
      assert.equal(
        looksLikeLeakedPhone(source),
        false,
        `Potential phone number leaked in source file ${path.relative(repoRoot, filePath)}`,
      );
    }
  });

  it("configures active external URLs for all social links", () => {
    const expectedSocialUrls = {
      github: "https://github.com/AmirrezaHakam",
      linkedin: "https://www.linkedin.com/in/amirreza-hakam-950b3a247",
      telegram: "https://t.me/amirhakam",
    } as const;

    for (const dict of [en, fa]) {
      for (const [id, expectedHref] of Object.entries(expectedSocialUrls)) {
        const item = dict.contact.socials.find((s) => s.id === id);
        assert.ok(item, `Missing social link for ${id}`);
        assert.equal(item.isPlaceholder, false);
        assert.equal(item.href, expectedHref);
      }
    }
  });
});

describe("Static Assets & Design System Invariants", () => {
  it("verifies public/cv.pdf and public/images/hero-portrait.jpg exist and are non-empty", () => {
    const cvPath = path.join(repoRoot, "public", "cv.pdf");
    assert.equal(fs.existsSync(cvPath), true, "public/cv.pdf must exist");
    const cvStat = fs.statSync(cvPath);
    assert.ok(cvStat.size > 1024, "public/cv.pdf must be non-empty");

    const portraitRel = en.hero.portrait.src.replace(/^\//, "");
    const portraitPath = path.join(repoRoot, "public", portraitRel);
    assert.equal(
      fs.existsSync(portraitPath),
      true,
      `Hero portrait must exist at public/${portraitRel}`,
    );
    assert.ok(fs.statSync(portraitPath).size > 1024);
  });

  it("verifies canonical palette tokens and semantic roles in src/app/globals.css", () => {
    const css = fs.readFileSync(
      path.join(repoRoot, "src", "app", "globals.css"),
      "utf8",
    );
    const requiredHexes = [
      "#0d1b2a",
      "#0b1622",
      "#234870",
      "#3875b6",
      "#1b263b",
      "#364c75",
      "#5172af",
      "#415a77",
      "#587aa1",
      "#778da9",
      "#acbacb",
      "#e0e1dd",
    ];
    for (const hex of requiredHexes) {
      assert.ok(
        css.toLowerCase().includes(hex),
        `Missing locked palette color ${hex} in globals.css`,
      );
    }

    const requiredSemanticTokens = [
      "--bg-canvas",
      "--bg-surface",
      "--border-subtle",
      "--text-primary",
      "--text-secondary",
      "--accent-primary",
    ];
    for (const token of requiredSemanticTokens) {
      assert.ok(
        css.includes(token),
        `Missing semantic role token ${token} in globals.css`,
      );
    }
  });

  it("forbids physical directional Tailwind spacing/alignment utilities in src/", () => {
    const physicalClassPattern =
      /\b(?:ml|mr|pl|pr|border-l|border-r|text-left|text-right)(?:-[a-z0-9[\]./%]+)?\b/;
    const srcFiles = walkSourceFiles(path.join(repoRoot, "src"));
    for (const filePath of srcFiles) {
      const content = fs.readFileSync(filePath, "utf8");
      assert.equal(
        physicalClassPattern.test(content),
        false,
        `Physical directional class found in ${path.relative(repoRoot, filePath)}; use logical properties instead`,
      );
    }
  });
});

describe("Locale Validation & Safe Storage Edge Cases", () => {
  it("resolves valid locales and maps directions deterministically (happy path)", () => {
    assert.equal(isLocale("en"), true);
    assert.equal(isLocale("fa"), true);
    assert.equal(isLocale("de"), false);

    assert.equal(resolveLocale("en"), "en");
    assert.equal(resolveLocale("fa"), "fa");
    assert.equal(resolveLocale("  FA "), "fa");
    assert.equal(getLocaleDirection("en"), "ltr");
    assert.equal(getLocaleDirection("fa"), "rtl");
  });

  it("falls back to DEFAULT_LOCALE ('en') for absent, null, empty, malformed, and oversized values", () => {
    const invalidInputs: unknown[] = [
      undefined,
      null,
      "",
      "   ",
      "de",
      "ar",
      '{"locale":"fa"}',
      "fa".repeat(5000),
      0,
      Number.NaN,
      {},
      [],
    ];

    for (const sample of invalidInputs) {
      assert.equal(resolveLocale(sample), DEFAULT_LOCALE);
    }
  });

  it("persists and reads back valid locale in working storage", () => {
    const store = new Map<string, string>();
    const mockStorage: KeyValueStorage = {
      getItem: (key) => store.get(key) ?? null,
      setItem: (key, value) => {
        store.set(key, value);
      },
    };

    assert.equal(readStoredLocale(mockStorage), "en");
    assert.equal(writeStoredLocale("fa", mockStorage), true);
    assert.equal(store.get(LOCALE_STORAGE_KEY), "fa");
    assert.equal(readStoredLocale(mockStorage), "fa");

    store.set(LOCALE_STORAGE_KEY, "corrupted-value");
    assert.equal(readStoredLocale(mockStorage), "en");
  });

  it("handles offline/unavailable or throwing storage without crashing", () => {
    assert.equal(readStoredLocale(null), "en");
    assert.equal(readStoredLocale(undefined), "en");
    assert.equal(writeStoredLocale("fa", null), false);

    const throwingStorage: KeyValueStorage = {
      getItem: () => {
        throw new Error("SecurityError: storage disabled");
      },
      setItem: () => {
        throw new Error("QuotaExceededError: storage full");
      },
    };

    assert.equal(readStoredLocale(throwingStorage), "en");
    assert.equal(writeStoredLocale("fa", throwingStorage), false);
  });
});

describe("Phase 3 Section Landmarks, Tokens & Accessibility Invariants", () => {
  it("enforces parity and non-empty strings in EN/FA UI chrome labels", () => {
    const enChrome = getUiChrome("en");
    const faChrome = getUiChrome("fa");
    assert.deepEqual(
      collectStructuralPaths(faChrome),
      collectStructuralPaths(enChrome),
    );
    for (const [localeKey, chrome] of [
      ["en", enChrome],
      ["fa", faChrome],
    ] as const) {
      for (const { path: fieldPath, text } of collectStrings(chrome)) {
        assert.ok(
          text.trim().length > 0,
          `Empty UI chrome string at ${localeKey}:${fieldPath}`,
        );
      }
    }
  });

  it("forbids scattered hardcoded hex colors, physical left/right offsets, and dead href='#' links in src/", () => {
    const hexColorPattern = /#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{5})?\b/;
    const physicalOffsetPattern =
      /\b(?:left|right|rounded-l|rounded-r)-[a-z0-9[\]./%]+\b/;
    const deadHashHrefPattern = /href\s*=\s*["']#["']/;

    const srcFiles = walkSourceFiles(path.join(repoRoot, "src"));
    for (const filePath of srcFiles) {
      const relPath = path.relative(repoRoot, filePath);
      const source = fs.readFileSync(filePath, "utf8");

      assert.equal(
        hexColorPattern.test(source),
        false,
        `Hardcoded hex color found in ${relPath}; use semantic CSS tokens instead`,
      );
      assert.equal(
        physicalOffsetPattern.test(source),
        false,
        `Physical left/right offset or radius class found in ${relPath}; use start/end logical utilities`,
      );
      assert.equal(
        deadHashHrefPattern.test(source),
        false,
        `Dead href="#" anchor found in ${relPath}`,
      );
    }
  });

  it("renders all required semantic landmarks and section IDs", () => {
    const sectionFiles = [
      path.join(repoRoot, "src", "app", "page.tsx"),
      ...walkSourceFiles(path.join(repoRoot, "src", "components", "sections")),
    ];
    const combinedMarkup = sectionFiles
      .map((filePath) => fs.readFileSync(filePath, "utf8"))
      .join("\n");

    for (const landmark of ["<header", "<main", "<footer"]) {
      assert.ok(
        combinedMarkup.includes(landmark),
        `Missing semantic landmark ${landmark}`,
      );
    }

    for (const anchorId of [
      'id="top"',
      'id="about"',
      'id="skills"',
      'id="projects"',
      'id="research"',
      'id="contact"',
    ]) {
      assert.ok(
        combinedMarkup.includes(anchorId),
        `Missing section anchor ${anchorId}`,
      );
    }
  });
});

describe("Phase 4 Metadata, Favicon & Static Export Readiness", () => {
  it("provides a minimal SVG favicon in the locked #0d1b2a / #3875b6 / #e0e1dd palette", () => {
    const iconPath = path.join(repoRoot, "src", "app", "icon.svg");
    assert.equal(fs.existsSync(iconPath), true, "src/app/icon.svg must exist");
    const svg = fs.readFileSync(iconPath, "utf8");
    assert.ok(svg.includes("<svg"), "icon.svg must be valid SVG");

    const allowedPalette = new Set(["#0d1b2a", "#3875b6", "#e0e1dd"]);
    const usedHexes = svg.match(/#[0-9a-fA-F]{3,8}\b/g) ?? [];
    assert.ok(usedHexes.length >= 3, "icon.svg should use the locked palette");
    for (const hex of usedHexes) {
      assert.equal(
        allowedPalette.has(hex.toLowerCase()),
        true,
        `Unexpected color ${hex} in src/app/icon.svg`,
      );
    }
  });

  it("configures complete Open Graph, Twitter, authors, and robots metadata in layout.tsx", () => {
    const layoutSource = fs.readFileSync(
      path.join(repoRoot, "src", "app", "layout.tsx"),
      "utf8",
    );
    for (const field of [
      "metadataBase:",
      "authors:",
      "openGraph:",
      "twitter:",
      "robots:",
      "summary_large_image",
    ]) {
      assert.ok(
        layoutSource.includes(field),
        `Missing metadata field ${field} in src/app/layout.tsx`,
      );
    }
  });

  it("verifies static export out/ bundle integrity, offline font self-hosting, and zero HTML PII when built", () => {
    const outIndexPath = path.join(repoRoot, "out", "index.html");
    if (!fs.existsSync(outIndexPath)) {
      return;
    }

    assert.equal(
      fs.existsSync(path.join(repoRoot, "out", "cv.pdf")),
      true,
      "out/cv.pdf must exist in static export",
    );
    assert.equal(
      fs.existsSync(path.join(repoRoot, "out", "images", "hero-portrait.jpg")),
      true,
      "out/images/hero-portrait.jpg must exist in static export",
    );

    const html = fs.readFileSync(outIndexPath, "utf8");
    assert.ok(html.includes('property="og:title"'), "Missing og:title in out/index.html");
    assert.ok(html.includes('property="og:image"'), "Missing og:image in out/index.html");
    assert.ok(html.includes('name="twitter:card"'), "Missing twitter:card in out/index.html");
    assert.equal(
      html.includes("fonts.googleapis.com") || html.includes("fonts.gstatic.com"),
      false,
      "out/index.html must not depend on external Google Fonts CDN at runtime",
    );
    assert.equal(
      html.includes("localhost:3000"),
      false,
      "out/index.html must not leak localhost:3000 in Open Graph metadata",
    );
    assert.equal(
      looksLikeLeakedPhone(html),
      false,
      "out/index.html must not contain any leaked phone number",
    );
  });
});
