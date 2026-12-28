import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const brandMarkUrl = 'https://raw.githubusercontent.com/Tesselware/.github/main/assets/tesselware-mark.svg';
const siteBase = import.meta.env.BASE_URL;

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
].map(([name, slug, description, category, glyph, accent]) => ({ name, slug, description, category, glyph, accent }));

const copy = {
  en: {
    navProducts: 'Products', navPrinciples: 'Principles', navOpen: 'Open source', navGithub: 'GitHub',
    heroKicker: 'Tesselware Labs · Windows utilities',
    heroTitle: 'A calmer Windows starts with better tools.',
    heroText: 'Twenty open-source utilities for the small moments that slow you down. Local-first, reversible, and designed to feel at home in Windows.',
    explore: 'Explore the suite', source: 'Browse the source',
    suiteLabel: 'The suite', suiteTitle: 'One system for the work between apps.',
    suiteText: 'Every product handles one narrow job, then gets out of your way. Together they make the everyday parts of Windows easier to understand and control.',
    searchPlaceholder: 'Search the suite', all: 'All',
    ready: 'MVP ready', learn: 'Open product',
    principlesLabel: 'The Tesselware way', principlesTitle: 'Quiet by default. Clear when it matters.',
    p1Title: 'Local first', p1Text: 'Your system data stays on your computer unless you explicitly choose otherwise.',
    p2Title: 'Reversible changes', p2Text: 'Preview, backup, undo. The interface keeps the exit visible before an action begins.',
    p3Title: 'Native feeling', p3Text: 'Fluent surfaces, keyboard paths and careful states make each utility feel at home on Windows.',
    releaseKicker: 'Release 0.1.0 is ready', releaseTitle: 'Twenty tools, one careful system.', releaseText: 'Every project includes a visual QA record, a portable build and a reproducible installer.',
    openTitle: 'Built in the open.', openText: 'Read the architecture, inspect the source and follow the roadmap. Tesselware ships with the decisions visible.',
    openButton: 'Open the GitHub profile',
    footerText: 'Open-source tools for a calmer Windows.', footerStatus: '20 projects · version 0.1.0',
    modalClose: 'Close', modalSource: 'View source', modalDownload: 'Download release', modalAbout: 'About this tool', modalStatus: 'MVP ready',
  },
  ru: {
    navProducts: 'Приложения', navPrinciples: 'Принципы', navOpen: 'Open source', navGithub: 'GitHub',
    heroKicker: 'Tesselware Labs · утилиты для Windows',
    heroTitle: 'Спокойная Windows начинается с хороших инструментов.',
    heroText: 'Двадцать open-source приложений для повседневных задач, которые обычно отнимают время. Локально, обратимо и в духе Windows.',
    explore: 'Открыть каталог', source: 'Смотреть исходники',
    suiteLabel: 'Линейка', suiteTitle: 'Одна система для работы между приложениями.',
    suiteText: 'Каждый продукт решает одну конкретную задачу и не перегружает пользователя. Вместе они делают Windows понятнее и управляемее.',
    searchPlaceholder: 'Поиск по линейке', all: 'Все',
    ready: 'MVP готов', learn: 'Открыть продукт',
    principlesLabel: 'Подход Tesselware', principlesTitle: 'Спокойно по умолчанию. Ясно в нужный момент.',
    p1Title: 'Локальная работа', p1Text: 'Данные системы остаются на компьютере, если пользователь сам не выбрал другое.',
    p2Title: 'Обратимые изменения', p2Text: 'Предпросмотр, backup, Undo. Выход из действия всегда виден заранее.',
    p3Title: 'Нативное ощущение', p3Text: 'Fluent-поверхности, клавиатура и аккуратные состояния делают приложения частью Windows.',
    releaseKicker: 'Релиз 0.1.0 готов', releaseTitle: 'Двадцать приложений, одна система.', releaseText: 'У каждого проекта есть visual QA, portable-сборка и воспроизводимый установщик.',
    openTitle: 'Разрабатываем открыто.', openText: 'Архитектура, исходники и roadmap доступны для изучения. Решения Tesselware не спрятаны.',
    openButton: 'Открыть профиль GitHub',
    footerText: 'Открытые инструменты для спокойной Windows.', footerStatus: '20 проектов · версия 0.1.0',
    modalClose: 'Закрыть', modalSource: 'Открыть исходники', modalDownload: 'Скачать релиз', modalAbout: 'О приложении', modalStatus: 'MVP готов',
  },
};

function App() {
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('dark');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const t = copy[language];
  const categories = ['All', ...new Set(products.map((p) => p.category))];
  const filtered = useMemo(() => products.filter((p) => {
    const matchesCategory = category === 'All' || p.category === category;
    const haystack = `${p.name} ${p.description} ${p.category}`.toLowerCase();
    return matchesCategory && haystack.includes(query.toLowerCase());
  }), [category, query]);

  return (
    <div className={`site-shell ${theme === 'light' ? 'light' : ''}`}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Tesselware home"><img className="brand-mark-image" src={brandMarkUrl} alt="Tesselware" /><span>Tesselware</span></a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#products">{t.navProducts}</a><a href="#principles">{t.navPrinciples}</a><a href="#open-source">{t.navOpen}</a>
        </nav>
        <div className="top-actions">
          <button className="text-button" onClick={() => setLanguage(language === 'en' ? 'ru' : 'en')}>{language === 'en' ? 'RU' : 'EN'}</button>
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">{theme === 'dark' ? '☼' : '◐'}</button>
          <a className="github-button" href="https://github.com/tesselware" target="_blank" rel="noreferrer">{t.navGithub}<span>↗</span></a>
        </div>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow"><span className="pulse-dot" />{t.heroKicker}</p>
            <h1>{t.heroTitle}</h1>
            <p className="hero-text">{t.heroText}</p>
            <div className="hero-actions"><a className="primary-button" href="#products">{t.explore}<span>↓</span></a><a className="secondary-button" href="#open-source">{t.source}<span>↗</span></a></div>
            <div className="hero-meta"><span><b>20</b> apps</span><span><b>0.1</b> release</span><span><b>100%</b> local-first</span></div>
          </div>
          <div className="hero-art" aria-label="Tesselware app system preview">
            <div className="system-window">
              <div className="window-bar"><span className="window-title"><img className="mini-mark" src={brandMarkUrl} alt="" />Tesselware Control</span><span className="window-dots"><i /><i /><i /></span></div>
              <div className="window-body">
                <aside className="window-sidebar"><span className="sidebar-active">◫</span><span>◉</span><span>◌</span><span>⌘</span><span>⚙</span></aside>
                <div className="window-main"><div className="window-heading"><span><small>OVERVIEW</small><strong>System calm</strong></span><em>Live</em></div><div className="signal-row"><div><small>Startup impact</small><strong>Low</strong><span className="signal-line"><i /></span></div><div><small>Focus mode</small><strong>Ready</strong><span className="signal-line cyan"><i /></span></div></div><div className="app-stack"><div className="stack-head"><span>App suite</span><span>20 tools</span></div>{products.slice(0, 4).map((p) => <button key={p.slug} className="stack-item" onClick={() => setSelected(p)}><span className="stack-icon" style={{ '--accent': p.accent }}>{p.glyph}</span><span>{p.name}</span><small>{p.category}</small></button>)}</div></div>
              </div>
            </div>
            <div className="float-card float-card-one"><span className="float-icon">✦</span><span><small>Last action</small><strong>Backup saved</strong></span><b>✓</b></div>
            <div className="float-card float-card-two"><span className="live-ring" /><span><small>System state</small><strong>Everything clear</strong></span></div>
          </div>
        </section>

        <section className="release-rail section-wrap" aria-label={t.releaseTitle}><div><p className="eyebrow">{t.releaseKicker}</p><h2>{t.releaseTitle}</h2><p>{t.releaseText}</p></div><div className="release-metrics"><span><b>20/20</b><small>builds pass</small></span><span><b>20/20</b><small>visual QA</small></span><span><b>20/20</b><small>release packs</small></span></div></section>

        <section className="suite-section section-wrap" id="products">
          <div className="section-heading"><div><p className="eyebrow">{t.suiteLabel}</p><h2>{t.suiteTitle}</h2></div><p>{t.suiteText}</p></div>
          <div className="catalog-toolbar"><div className="search-box"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.searchPlaceholder} /></div><div className="filters" role="tablist" aria-label="Product categories">{categories.map((c) => <button key={c} className={category === c ? 'active' : ''} onClick={() => setCategory(c)}>{c === 'All' ? t.all : c}</button>)}</div></div>
          <div className="product-grid">{filtered.map((p) => <article className="product-card" key={p.slug} style={{ '--accent': p.accent }} onClick={() => setSelected(p)}><div className="card-top"><span className="product-glyph">{p.glyph}</span><span className="card-status"><i />{t.ready}</span></div><div className="card-body"><h3>{p.name}</h3><p>{p.description}</p></div><div className="card-footer"><span>{p.category}</span><button aria-label={`${t.learn}: ${p.name}`}>↗</button></div></article>)}</div>
          {!filtered.length && <div className="empty-state"><span>⌕</span><strong>No tools found</strong><p>Try a different search or category.</p></div>}
        </section>

        <section className="principles-section section-wrap" id="principles"><div className="section-heading"><div><p className="eyebrow">{t.principlesLabel}</p><h2>{t.principlesTitle}</h2></div></div><div className="principles-grid"><article><span className="principle-icon">◉</span><h3>{t.p1Title}</h3><p>{t.p1Text}</p></article><article><span className="principle-icon">↶</span><h3>{t.p2Title}</h3><p>{t.p2Text}</p></article><article><span className="principle-icon">⊞</span><h3>{t.p3Title}</h3><p>{t.p3Text}</p></article></div></section>

        <section className="open-section section-wrap" id="open-source"><div className="open-card"><div><p className="eyebrow">Tesselware Labs</p><h2>{t.openTitle}</h2><p>{t.openText}</p><a className="primary-button" href="https://github.com/tesselware" target="_blank" rel="noreferrer">{t.openButton}<span>↗</span></a></div><div className="repo-preview"><div className="repo-top"><span className="repo-mark">T</span><span>tesselware</span><em>public</em></div><div className="repo-line wide" /><div className="repo-line" /><div className="repo-line short" /><div className="repo-tags"><span>C#</span><span>Windows</span><span>Open source</span></div></div></div></section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#top"><img className="brand-mark-image" src={brandMarkUrl} alt="Tesselware" /><span>Tesselware</span></a><p>{t.footerText}</p><span>{t.footerStatus}</span></footer>

      {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}><div className="product-modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label={t.modalClose}>×</button><div className="modal-icon" style={{ '--accent': selected.accent }}>{selected.glyph}</div><span className="modal-kicker">{selected.category} · {t.modalStatus}</span><h2>{selected.name}</h2><p>{selected.description}</p><div className="modal-rule" /><h3>{t.modalAbout}</h3><p className="modal-detail">Tesselware builds this tool as a local-first Windows utility with Fluent surfaces, clear states and reversible actions. The MVP is ready for review in the open repository.</p><div className="modal-actions"><a className="primary-button" href={`${siteBase}apps/${selected.slug}/`}>{language === 'en' ? 'Open product page' : 'Открыть страницу'}<span>↗</span></a><a className="secondary-button" href={`https://github.com/tesselware/${selected.slug}`} target="_blank" rel="noreferrer">{t.modalSource}<span>↗</span></a></div></div></div>}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
