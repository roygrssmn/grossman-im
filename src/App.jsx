import { useState, useEffect, useRef } from 'react';
import { Moon, Sun, ArrowLeft, Mail, Globe } from 'lucide-react';
import { translations } from './translations.js';
import { contactEmail } from './contactInfo.js';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'de', label: 'Deutsch' },
  { code: 'es', label: 'Español' },
  { code: 'he', label: 'עברית' },
];
const routes = { '/': 'home', '/impressum': 'impressum', '/datenschutz': 'datenschutz' };
const getPath = () => window.location.pathname.replace(/\/+$/, '') || '/';

function initialLanguage() {
  const preferred = navigator.language.split('-')[0];
  return Object.hasOwn(translations, preferred) ? preferred : 'en';
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [path, setPath] = useState(getPath);
  const [lang, setLang] = useState(initialLanguage);
  const headingRef = useRef(null);
  const previousPath = useRef(path);
  const activeView = routes[path] ?? 'not-found';
  const t = translations[lang];
  const isRTL = lang === 'he';
  const pageTitle = activeView === 'home' ? t.title
    : activeView === 'impressum' ? t.impressumTitle
    : activeView === 'datenschutz' ? t.privacyTitle : t.notFoundTitle;

  useEffect(() => {
    const onPopState = () => setPath(getPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]').content = isDarkMode ? '#1e1e1e' : '#fbfbf9';
  }, [isDarkMode]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.title = `${pageTitle} · Grossman Family`;
    const description = activeView === 'home' ? t.intro
      : activeView === 'datenschutz' ? t.privacyContent.intro : pageTitle;
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = description;
    document.querySelector('meta[property="og:url"]').content = `https://grossman.im${path}`;
    document.querySelector('link[rel="canonical"]').href = `https://grossman.im${path}`;
  }, [lang, isRTL, pageTitle, activeView, path, t]);

  useEffect(() => {
    if (previousPath.current !== path) {
      headingRef.current?.focus();
      window.scrollTo(0, 0);
      previousPath.current = path;
    }
  }, [path]);

  function navigate(event, destination) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (getPath() !== destination) window.history.pushState({}, '', destination);
    setPath(destination);
  }

  const themeClass = isDarkMode ? 'bg-[#1e1e1e] text-[#ececec] [color-scheme:dark]' : 'bg-[#fbfbf9] text-[#111111] [color-scheme:light]';
  const mutedTextClass = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const borderClass = isDarkMode ? 'border-gray-800' : 'border-gray-200';
  const buttonHoverClass = isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-200';
  const linkHoverClass = isDarkMode ? 'hover:text-white' : 'hover:text-black';
  const headingClass = isDarkMode ? 'text-white' : 'text-black';

  const homeLink = (
    <a href="/" onClick={event => navigate(event, '/')} className={`inline-flex min-h-11 items-center gap-2 mb-10 ${mutedTextClass} ${linkHoverClass}`}>
      <ArrowLeft size={16} aria-hidden="true" className={isRTL ? 'rotate-180' : ''} /> {t.home}
    </a>
  );
  const emailLink = <a href={`mailto:${contactEmail}`} dir="ltr" className="underline underline-offset-4">{contactEmail}</a>;

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${themeClass}`}>
      <a href="#main-content" className="skip-link">{t.skipLink}</a>
      <header className={`fixed top-0 w-full z-10 border-b ${borderClass} ${isDarkMode ? 'bg-[#1e1e1e]/90' : 'bg-[#fbfbf9]/90'} backdrop-blur-sm`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" onClick={event => navigate(event, '/')} className="inline-flex min-h-11 items-center font-serif text-xl tracking-tight font-medium">Grossman.im</a>
          <div className="flex items-center gap-2">
            <label className={`flex min-w-0 items-center sm:gap-1 rounded-md sm:ps-2 ${buttonHoverClass}`}>
              <Globe size={18} aria-hidden="true" className="hidden sm:block" />
              <span className="sr-only">{t.languageLabel}</span>
              <select value={lang} onChange={event => setLang(event.target.value)} className="min-h-11 w-20 sm:w-auto bg-transparent px-2 text-sm cursor-pointer" dir="ltr">
                {languages.map(language => <option key={language.code} value={language.code} lang={language.code}>{language.label}</option>)}
              </select>
            </label>
            <button type="button" onClick={() => setIsDarkMode(value => !value)} className={`min-h-11 min-w-11 inline-flex items-center justify-center rounded-full ${buttonHoverClass}`} aria-label={t.themeLabel} aria-pressed={isDarkMode}>
              {isDarkMode ? <Sun size={20} aria-hidden="true" /> : <Moon size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className={`flex-grow flex flex-col mx-auto w-full px-6 pt-36 pb-20 ${activeView === 'home' ? 'justify-center max-w-4xl' : 'max-w-3xl'}`}>
        {activeView !== 'home' && homeLink}
        <h1 ref={headingRef} tabIndex={-1} className={`font-serif tracking-tight mb-6 ${activeView === 'home' ? 'text-6xl md:text-8xl' : 'text-4xl'}`}>{activeView === 'home' ? t.title : activeView === 'impressum' ? t.impressumContent.h1 : activeView === 'datenschutz' ? t.privacyContent.h1 : t.notFoundTitle}</h1>
        {activeView === 'home' && <>
          <p className={`text-xl md:text-2xl font-light max-w-2xl leading-relaxed mb-12 ${mutedTextClass}`}>{t.intro}</p>
          <div className="mt-8">
            <h2 className="text-sm uppercase tracking-widest font-semibold mb-4">{t.contactTitle}</h2>
            <a href={`mailto:${contactEmail}`} className={`inline-flex items-center gap-2 px-6 py-3 rounded-md border transition-colors ${borderClass} ${buttonHoverClass}`} dir="ltr">
              <Mail size={18} aria-hidden="true" /><span>{contactEmail}</span>
            </a>
          </div>
        </>}
        {activeView === 'impressum' && <div className={`space-y-6 leading-relaxed ${mutedTextClass}`}>
          <section aria-labelledby="operator-heading">
            <h2 id="operator-heading" className={`text-lg font-semibold mb-2 ${headingClass}`}>{t.impressumContent.h2_1}</h2>
            <p>{t.impressumContent.p1}</p>
          </section>
          <section aria-labelledby="contact-heading">
            <h2 id="contact-heading" className={`text-lg font-semibold mb-2 ${headingClass}`}>{t.impressumContent.h2_2}</h2>
            <p>{emailLink}</p>
          </section>
        </div>}
        {activeView === 'datenschutz' && <div className={`space-y-6 leading-relaxed ${mutedTextClass}`}>
          <p>{t.privacyContent.intro}</p>
          {[1, 2, 3].map(section => <section key={section} aria-labelledby={`privacy-heading-${section}`}>
            <h2 id={`privacy-heading-${section}`} className={`text-lg font-semibold mb-2 ${headingClass}`}>{t.privacyContent[`h2_${section}`]}</h2>
            <p>{t.privacyContent[`p${section}`]}</p>
          </section>)}
          <p>{emailLink}</p>
        </div>}
        {activeView === 'not-found' && <p className={`leading-relaxed ${mutedTextClass}`}>{t.notFoundText}</p>}
      </main>

      <footer className={`border-t py-8 px-6 ${borderClass}`}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className={mutedTextClass}>© {new Date().getFullYear()} {t.rights}</p>
          <nav className="flex gap-6">
            <a href="/impressum" onClick={event => navigate(event, '/impressum')} aria-current={activeView === 'impressum' ? 'page' : undefined} className={`min-h-11 inline-flex items-center ${mutedTextClass} ${linkHoverClass}`}>{t.impressumTitle}</a>
            <a href="/datenschutz" onClick={event => navigate(event, '/datenschutz')} aria-current={activeView === 'datenschutz' ? 'page' : undefined} className={`min-h-11 inline-flex items-center ${mutedTextClass} ${linkHoverClass}`}>{t.privacyTitle}</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
