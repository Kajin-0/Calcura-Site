#!/usr/bin/env node
// Audit remediation regressions covering AUD-003, AUD-019, AUD-020, and AUD-024.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { renderPage, element, textOf } = require('./helpers/render.cjs');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

let checks = 0;
function check(condition, message) {
  checks++;
  assert.ok(condition, message);
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA, hexB) {
  const la = relativeLuminance(hexA);
  const lb = relativeLuminance(hexB);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const tokensCss = read('src/styles/tokens.css');
const classroomCss = read('src/styles/classroom.css');
const siteHeaderSrc = read('src/components/SiteHeader.jsx');
const chooserSrc = read('src/components/DownloadChooser.jsx');
const samePageSrc = read('src/site/useSamePageNavigation.js');

const homeHtml = renderPage('home');
const classroomHtml = renderPage('classroom');
const contactHtml = renderPage('contact');
const privacyHtml = renderPage('privacy');

// --- AUD-003: Pro pricing card feature-list and CTA contrast ---
const tokenMap = Object.fromEntries(
  [...tokensCss.matchAll(/(--[a-z0-9-]+):\s*(#[0-9a-fA-F]{3,6})/g)].map((m) => [m[1], m[2]])
);
const resolveColor = (value) => {
  if (!value) return null;
  const trimmed = value.trim();
  const varMatch = trimmed.match(/^var\((--[a-z0-9-]+)\)$/);
  const resolved = varMatch ? tokenMap[varMatch[1]] : trimmed;
  if (!resolved || !/^#[0-9a-fA-F]{3,6}$/.test(resolved)) return null;
  if (resolved.length === 4) {
    return `#${resolved[1]}${resolved[1]}${resolved[2]}${resolved[2]}${resolved[3]}${resolved[3]}`;
  }
  return resolved;
};

const surfaceDark = resolveColor('var(--surface-dark)');
const proFeatureColorMatch = classroomCss.match(
  /\.classroom-tier\.is-featured\s+\.tier-features\s*\{[^}]*\bcolor:\s*([^;]+)/
);
const proBtnMatch = classroomCss.match(
  /\.classroom-tier\.is-featured\s+\.button\s*\{([^}]*)\}/
);
const proBtnHoverMatch = classroomCss.match(
  /\.classroom-tier\.is-featured\s+\.button:hover\s*\{([^}]*)\}/
);
const proBtnActiveMatch = classroomCss.match(
  /\.classroom-tier\.is-featured\s+\.button:active\s*\{([^}]*)\}/
);

check(Boolean(surfaceDark), 'AUD-003: --surface-dark token must be defined');
check(Boolean(proFeatureColorMatch), 'AUD-003: Pro .tier-features must explicitly set a light foreground color');
check(Boolean(proBtnMatch), 'AUD-003: Pro .button must explicitly style high-contrast dark-surface colors');
check(Boolean(proBtnHoverMatch), 'AUD-003: Pro .button:hover must define a distinguishable hover state');
check(Boolean(proBtnActiveMatch), 'AUD-003: Pro .button:active must define a distinguishable active state');

const proFeatureColor = resolveColor(proFeatureColorMatch[1]);
check(
  Boolean(proFeatureColor) && contrastRatio(proFeatureColor, surfaceDark) >= 7.0,
  `AUD-003: Pro feature-list contrast must be >= 7:1 (got ${proFeatureColor ? contrastRatio(proFeatureColor, surfaceDark).toFixed(2) : 'unresolved'}:1)`
);

const btnBg = resolveColor((proBtnMatch[1].match(/(?:^|[;\s])background:\s*([^;]+)/) || [])[1]);
const btnColor = resolveColor((proBtnMatch[1].match(/(?:^|[;\s])color:\s*([^;]+)/) || [])[1]);
const btnHoverBg = resolveColor((proBtnHoverMatch[1].match(/(?:^|[;\s])background:\s*([^;]+)/) || [])[1]);
const btnActiveBg = resolveColor((proBtnActiveMatch[1].match(/(?:^|[;\s])background:\s*([^;]+)/) || [])[1]);

check(Boolean(btnBg && btnColor), 'AUD-003: Pro .button must specify resolvable background and foreground colors');
check(
  contrastRatio(btnColor, btnBg) >= 7.0,
  `AUD-003: Pro CTA text contrast must be >= 7:1 (got ${contrastRatio(btnColor, btnBg).toFixed(2)}:1)`
);
check(
  contrastRatio(btnBg, surfaceDark) >= 3.0,
  `AUD-003: Pro CTA fill must contrast >= 3:1 against dark card (got ${contrastRatio(btnBg, surfaceDark).toFixed(2)}:1)`
);
check(
  Boolean(btnHoverBg) && btnHoverBg.toLowerCase() !== btnBg.toLowerCase() && contrastRatio(btnColor, btnHoverBg) >= 7.0,
  'AUD-003: Pro CTA hover state must be visually distinguishable and keep >= 7:1 text contrast'
);
check(
  Boolean(btnActiveBg) && btnActiveBg.toLowerCase() !== btnHoverBg.toLowerCase() && contrastRatio(btnColor, btnActiveBg) >= 7.0,
  'AUD-003: Pro CTA active state must be visually distinguishable and keep >= 7:1 text contrast'
);
check(
  /\.classroom-tier\.is-featured\s+\.button:focus-visible/.test(classroomCss),
  'AUD-003: Pro CTA must define an explicit :focus-visible outline for dark surfaces'
);

// --- AUD-019: Marketing factual accuracy, consistent metrics, and contact topics ---
for (const [name, html] of [
  ['home', homeHtml],
  ['classroom', classroomHtml],
  ['contact', contactHtml],
  ['privacy', privacyHtml],
]) {
  check(
    !/stays on the device unless/i.test(textOf(html)),
    `AUD-019: ${name} page must not claim learning progress "stays on the device unless..."`
  );
}
// The seven-day sample now lives in the Progress illustration. Check the
// rendered metric itself, independently of the length of the intervening SVG.
const report = textOf(element(homeHtml, 'div', 'app-progress-screen'));
check(
  !/Last 7 days.*8 days/i.test(textOf(homeHtml)) && !/7 Days[\s\S]{0,160}>8</.test(homeHtml),
  'AUD-019: 7-day progress preview must not show 8 active days in 7 days'
);
check(
  /Illustrative sample · Last 7 days .*Practice days 5 days Total 153 Correct 131 Incorrect 16 Abandoned 6/.test(report),
  'AUD-019: Progress must identify the sample, five practice days in seven and consistent totals'
);
check(
  contactHtml.includes('Billing / Subscription') && contactHtml.includes('Privacy / Account Deletion'),
  'AUD-019: Contact form must include Billing / Subscription and Privacy / Account Deletion topics'
);

// --- AUD-020: Navigation, mobile menu, DownloadChooser, and anchor hash/focus ---
check(
  /aria-label="Close download options"/.test(chooserSrc),
  'AUD-020: DownloadChooser must provide a visible, labelled Close button'
);
check(
  /chooserCloseSignal/.test(siteHeaderSrc) && /onOpen=\{\(\) => setMenuOpen\(false\)\}/.test(siteHeaderSrc),
  'AUD-020: SiteHeader must enforce mutual exclusion between mobile menu and DownloadChooser'
);
check(
  /window\.history\.pushState/.test(samePageSrc) && /hashchange/.test(samePageSrc) && /focus/.test(samePageSrc),
  'AUD-020: Same-page anchor navigation must preserve #hash in URL, handle hashchange, and move focus to target'
);
check(
  /menuRef/.test(siteHeaderSrc) && /event\.key !== 'Tab'/.test(siteHeaderSrc),
  'AUD-020: SiteHeader mobile menu must manage keyboard Tab focus cleanly into the open menu'
);

// --- AUD-024: Classroom landing polish, naming consistency, FAQ workflow, tools grid ---
const classroomText = textOf(element(classroomHtml, 'main'));
check(
  classroomText.includes('Teacher Free') && !/Teacher tier is available/.test(classroomText),
  'AUD-024: Classroom page must use consistent "Teacher Free" naming'
);
check(
  /choose Create draft\.\s*Add a Guided block/.test(classroomText),
  'AUD-024: Classroom FAQ 4 must describe draft creation before adding practice blocks'
);
check(
  /\.tools-grid\s*>\s*div:last-child:nth-child\(odd\)\s*\{[^}]*grid-column:\s*1\s*\/\s*-1/.test(classroomCss),
  'AUD-024: Classroom .tools-grid must span an odd final card across the full row to prevent an orphan cell'
);


// Only terminal contact states have a focusable status. A frame callback can
// run before React commits the state, especially on a busy mobile browser.
const contactFormSrc = read('src/pages/contact/ContactForm.jsx');
check(
  /useEffect\(\(\) => \{\s*if \(status === 'success' \|\| status === 'error'\) statusRef\.current\?\.focus\(\);\s*\}, \[status\]\)/.test(contactFormSrc),
  'Contact must focus the committed success or error status'
);
check(
  contactFormSrc.includes("tabIndex={status === 'success' || status === 'error' ? -1 : undefined}"),
  'Only terminal form states should receive programmatic focus'
);

console.log(`audit-remediation-regression passed (${checks} assertions)`);
