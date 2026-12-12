// Keep the complete Fontsource and KaTeX faces in the stylesheets. A later
// @font-face for a narrow unicode-range takes precedence only for that range.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import subsetFont from 'subset-font';

const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('');
const latin = ascii + '\u00a0©·—’−';
function unicodeRange(text) {
  const code = char => 'U+' + char.codePointAt(0).toString(16).toUpperCase();
  return text.startsWith(ascii)
    ? ['U+20-7E', ...Array.from(text.slice(ascii.length), code)].join(',')
    : Array.from(text, code).join(',');
}

const faces = [
  ['inter-latin-wght-normal', 'Inter Variable', '100 900', 'normal', latin],
  ['stix-two-text-latin-500-normal', 'STIX Two Text', '500', 'normal', latin],
  ['stix-two-text-latin-500-italic', 'STIX Two Text', '500', 'italic', latin],
  // Only the fraction and x sin(x) in the initially selected Graphs tab.
  ['katex-main-regular', 'KaTeX_Main', '400', 'normal', '14sin()'],
  ['katex-math-italic', 'KaTeX_Math', '400', 'italic', 'x'],
];

export async function initialFonts(directory, assets) {
  const fonts = [];
  for (const [base, family, weight, style, text] of faces) {
    const input = assets.find(file => file.startsWith(base + '-') && file.endsWith('.woff2'));
    if (!input) throw new Error('Missing built font ' + base);
    const bytes = await subsetFont(await readFile(path.join(directory, input)), text, {
      targetFormat: 'woff2',
      preserveNameIds: [0, 13, 14], // copyright, licence and licence URL
    });
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
    const file = `${base}-core-${hash}.woff2`;
    await writeFile(path.join(directory, file), bytes);
    fonts.push({ file, family, weight, style, range: unicodeRange(text) });
  }

  return (prefix, page) => {
    const links = [];
    const rules = [];
    for (const { file, family, weight, style, range } of fonts) {
      const math = family.startsWith('KaTeX');
      if (math && page !== 'home') continue;
      if (style === 'italic' && page !== 'home' && page !== 'classroom') continue;
      const url = prefix + 'assets/' + file;
      if (!math) links.push(`<link rel="preload" href="${url}" as="font" type="font/woff2" crossorigin />`);
      rules.push(`@font-face{font-family:"${family}";font-style:${style};font-weight:${weight};font-display:swap;src:url("${url}") format("woff2");unicode-range:${range}}`);
    }
    return [...links, '<style>' + rules.join('') + '</style>'].join('\n    ');
  };
}
