import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const brandMarkUrl = 'https://raw.githubusercontent.com/Tesselware/.github/main/assets/tesselware-mark.svg';
const products = [
  ['Startup Ledger', 'startup-ledger', 'See what starts with Windows and why it matters.', 'System', '⏱', '#6f8cff'],
  ['Explorer Pulse', 'explorer-pulse', 'Find the shell extensions that slow Explorer down.', 'System', '◌', '#a88bff'],
  ['PathPilot', 'pathpilot', 'A focused file workspace with tabs and sessions.', 'Files', '⌁', '#53d8d0'],
  ['Searchlight', 'searchlight', 'Fast local search that stays on your machine.', 'Files', '⌕', '#7ea7ff'],
  ['ContextMenu Studio', 'contextmenu-studio', 'Shape the right-click menu around your workflow.', 'System', '▦', '#f3bd72'],
  ['WindowPilot', 'windowpilot', 'Save and restore your windows across monitors.', 'Workspace', '⊞', '#74d99a'],
  ['DisplayDock', 'displaydock', 'Switch display profiles when your desk changes.', 'Workspace', '▤', '#8f9eff'],
  ['ClipVault', 'clipvault', 'A private clipboard history with a clear escape hatch.', 'Privacy', '▣', '#f09bcc'],
  ['AudioProfiles', 'audioprofiles', 'Route app audio without digging through settings.', 'Controls', '◖', '#ff9e68'],
  ['FocusGuard', 'focusguard', 'Make notification quiet hours feel intentional.', 'Focus', '◒', '#c19cff'],
  ['Storage Lens', 'storage-lens', 'See where your disk space goes before deleting anything.', 'Files', '◫', '#7ddf9c'],
  ['ConfigSnap', 'configsnap', 'Version and restore the settings you rely on.', 'Backup', '◇', '#7f9dff'],
  ['Update Radar', 'update-radar', 'Review updates and restart timing from one place.', 'System', '↻', '#63d8d4'],
  ['NetDoctor', 'netdoctor', 'Turn network symptoms into a readable diagnosis.', 'Network', '⌁', '#73c7ff'],
  ['PowerRoute', 'powerroute', 'Move between battery and plugged-in routines.', 'Power', '◐', '#ffd174'],
  ['BatteryWatch', 'batterywatch', 'Understand sleep drain and battery health over time.', 'Power', '▰', '#77dc99'],
  ['SafeDebloat', 'safedebloat', 'Review optional Windows components with a rollback path.', 'System', '⌘', '#ff7f8e'],
  ['CrashDigest', 'crashdigest', 'Group Windows crashes into a timeline you can act on.', 'Diagnostics', '⌁', '#e77f9d'],
  ['Repair Desk', 'repair-desk', 'Run safe repair recipes with a visible audit trail.', 'Diagnostics', '✦', '#78a6ff'],
  ['QuickActions', 'quickactions', 'Open apps, settings and approved commands in one stroke.', 'Launcher', '↗', '#ad91ff'],
];

const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

for (const [name, slug, description, category, glyph, accent] of products) {
  const dir = path.join(root, 'public', 'apps', slug);
  fs.mkdirSync(dir, { recursive: true });
  const html = `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width, initial-scale=1.0"/><meta name="theme-color" content="#0a1019"/><meta name="description" content="${escape(name)} by Tesselware Labs. ${escape(description)}"/><title>${escape(name)} · Tesselware</title><link rel="stylesheet" href="../../tesselware-product.css"/></head>
<body style="--accent:${accent}">
  <div class="product-shell"><div class="product-glow"></div>
    <header class="product-nav"><a class="product-brand" href="../../"><img class="product-mark" src="${brandMarkUrl}" alt="Tesselware"/><span>Tesselware</span></a><a class="back-link" href="../../">← Back to the suite</a><a class="source-link" href="https://github.com/tesselware/${slug}" target="_blank" rel="noreferrer">GitHub ↗</a></header>
    <main class="product-main"><section class="product-hero"><div class="product-hero-copy"><span class="product-kicker"><b></b>${escape(category)} · MVP ready</span><div class="product-glyph" style="color:${accent};background:${accent}20;border-color:${accent}40">${glyph}</div><h1>${escape(name)}</h1><p>${escape(description)}</p><div class="product-actions"><a class="product-primary" href="https://github.com/tesselware/${slug}/releases" target="_blank" rel="noreferrer">Download release ↗</a><a class="product-secondary" href="https://github.com/tesselware/${slug}" target="_blank" rel="noreferrer">Read the source ↗</a></div></div><div class="product-preview"><div class="preview-top"><span><i></i><i></i><i></i></span><small>Tesselware / ${escape(name)}</small><em>LOCAL</em></div><div class="preview-screen"><div class="preview-sidebar"><span class="selected">${glyph}</span><span>◫</span><span>◌</span><span>⌘</span></div><div class="preview-content"><small>OVERVIEW</small><strong>${escape(name)}</strong><div class="preview-bars"><i></i><i></i><i></i></div><div class="preview-card"><span>System state</span><b>Ready to review</b><em>0.1.0</em></div><div class="preview-row"><span>Local data</span><b>On device</b></div><div class="preview-row"><span>Undo path</span><b>Available</b></div></div></div></div></section>
    <section class="product-details"><article><span>01</span><h2>Focused by design</h2><p>This product handles one Windows job with a small surface, clear states and an exit path before every system change.</p></article><article><span>02</span><h2>Fluent by default</h2><p>Native-feeling surfaces, keyboard paths, light and dark themes, and comfortable density for a desktop workflow.</p></article><article><span>03</span><h2>Open to inspect</h2><p>Architecture, threat model, visual QA and release scripts are included in the repository so the decisions stay visible.</p></article></section>
    <section class="product-bottom"><div><span class="product-kicker">Tesselware Labs</span><h2>Useful control, without the noise.</h2></div><div class="release-note"><span>Release</span><b>0.1.0</b><span>Windows 10 22H2 · Windows 11</span><a href="https://github.com/tesselware/${slug}/releases" target="_blank" rel="noreferrer">Open releases ↗</a></div></section></main>
    <footer class="product-footer"><span>Open-source tools for a calmer Windows.</span><span>© Tesselware Labs</span></footer>
  </div>
</body></html>`;
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

console.log(`Generated ${products.length} Tesselware product pages.`);
