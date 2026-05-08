import React, { useState, useEffect } from 'react';
import { Moon, Sun, ArrowLeft, Mail, Globe } from 'lucide-react';
import { translations } from './translations.js';

const translations = {
  en: {
    home: "Home",
    title: "Grossman.",
    intro: "The digital home of the Grossman family. We are based in Berlin. We are a social, outgoing family and always happy to connect and meet new people.",
    contactTitle: "Contact Us",
    impressumTitle: "Impressum",
    privacyTitle: "Datenschutz",
    back: "Back",
    rights: "Grossman Family. All rights reserved.",
    impressumContent: {
      h1: "Impressum",
      h2_1: "Angaben gemäß § 5 TMG",
      p1: "Grossman Family",
      p2: "Würzburger Str.",
      p3: "10115 Berlin",
      p4: "Germany",
      h2_2: "Kontakt",
      p5: "E-Mail: hello@grossman.im",
      h2_3: "Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV",
      p6: "Grossman Family"
    },
    privacyContent: {
      h1: "Datenschutzerklärung",
      intro: "We appreciate your interest in our website. Protecting your privacy is very important to us. Below we inform you in detail about the handling of your data.",
      h2_1: "1. Access Data and Hosting",
      p1: "You can visit our websites without disclosing any personal information. With every visit to a website, the web server merely automatically saves a so-called server log file. This website is a purely static information page.",
      h2_2: "2. Contacting Us",
      p2: "If you contact us via email, the data you provide (your email address, possibly your name and telephone number) will be stored by us to answer your questions. We delete the data arising in this context after storage is no longer required.",
      h2_3: "3. Your Rights",
      p3: "You have the right to information, correction, deletion or restriction of the processing of your stored data."
    }
  },
  de: {
    home: "Startseite",
    title: "Grossman.",
    intro: "Das digitale Zuhause der Familie Grossman. Wir leben in Berlin. Wir sind eine gesellige, aufgeschlossene Familie und freuen uns immer, neue Leute kennenzulernen und uns auszutauschen.",
    contactTitle: "Kontakt",
    impressumTitle: "Impressum",
    privacyTitle: "Datenschutz",
    back: "Zurück",
    rights: "Familie Grossman. Alle Rechte vorbehalten.",
    impressumContent: {
      h1: "Impressum",
      h2_1: "Angaben gemäß § 5 TMG",
      p1: "Grossman Family",
      p2: "Würzburger Str.",
      p3: "10789 Berlin",
      p4: "Germany",
      h2_2: "Kontakt",
      p5: "E-Mail: hello@grossman.im",
      h2_3: "Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV",
      p6: "Grossman Family"
    },
    privacyContent: {
      h1: "Datenschutzerklärung",
      intro: "Wir freuen uns über Ihr Interesse an unserer Website. Der Schutz Ihrer Privatsphäre ist für uns sehr wichtig. Nachstehend informieren wir Sie ausführlich über den Umgang mit Ihren Daten.",
      h2_1: "1. Zugriffsdaten und Hosting",
      p1: "Sie können unsere Webseiten besuchen, ohne Angaben zu Ihrer Person zu machen. Bei jedem Aufruf einer Webseite speichert der Webserver lediglich automatisch ein sogenanntes Server-Logfile. Diese Webseite ist eine rein statische Informationsseite.",
      h2_2: "2. Kontaktaufnahme",
      p2: "Wenn Sie uns per E-Mail kontaktieren, werden die von Ihnen mitgeteilten Daten (Ihre E-Mail-Adresse, ggf. Ihr Name und Ihre Telefonnummer) von uns gespeichert, um Ihre Fragen zu beantworten. Die in diesem Zusammenhang anfallenden Daten löschen wir, nachdem die Speicherung nicht mehr erforderlich ist.",
      h2_3: "3. Ihre Rechte",
      p3: "Sie haben das Recht auf Auskunft, Berichtigung, Löschung oder Einschränkung der Verarbeitung Ihrer gespeicherten Daten."
    }
  },
  es: {
    home: "Inicio",
    title: "Grossman.",
    intro: "El hogar digital de la familia Grossman. Vivimos en Berlín. Somos una familia sociable, extrovertida y siempre estamos felices de conectar y conocer gente nueva.",
    contactTitle: "Contacto",
    impressumTitle: "Aviso Legal",
    privacyTitle: "Privacidad",
    back: "Volver",
    rights: "Familia Grossman. Todos los derechos reservados.",
    impressumContent: {
      h1: "Aviso Legal (Impressum)",
      h2_1: "Información según § 5 TMG",
      p1: "Familia Grossman",
      p2: "Würzburger Str.",
      p3: "10789 Berlin",
      p4: "Alemania",
      h2_2: "Contacto",
      p5: "E-Mail: hello@grossman.im",
      h2_3: "Responsable del contenido según § 55 Abs. 2 RStV",
      p6: "Familia Grossman"
    },
    privacyContent: {
      h1: "Política de Privacidad",
      intro: "Agradecemos su interés en nuestro sitio web. Proteger su privacidad es muy importante para nosotros. A continuación le informamos en detalle sobre el manejo de sus datos.",
      h2_1: "1. Datos de acceso y alojamiento",
      p1: "Puede visitar nuestros sitios web sin revelar ninguna información personal. Con cada visita a un sitio web, el servidor web simplemente guarda automáticamente un archivo de registro del servidor. Este sitio web es una página de información puramente estática.",
      h2_2: "2. Contacto",
      p2: "Si se comunica con nosotros por correo electrónico, los datos que proporcione (su dirección de correo electrónico, posiblemente su nombre y número de teléfono) serán almacenados por nosotros para responder a sus preguntas. Eliminamos los datos que surjan en este contexto cuando el almacenamiento ya no sea necesario.",
      h2_3: "3. Sus Derechos",
      p3: "Tiene derecho a información, corrección, eliminación o restricción del procesamiento de sus datos almacenados."
    }
  },
  he: {
    home: "בית",
    title: "גרוסמן.",
    intro: "הבית הדיגיטלי של משפחת גרוסמן. אנחנו גרים בברלין. אנחנו משפחה חברותית ופתוחה, ותמיד שמחים להכיר אנשים חדשים וליצור קשרים.",
    contactTitle: "צור קשר",
    impressumTitle: "מידע משפטי",
    privacyTitle: "פרטיות",
    back: "חזרה",
    rights: "משפחת גרוסמן. כל הזכויות שמורות.",
    impressumContent: {
      h1: "מידע משפטי (Impressum)",
      h2_1: "מידע לפי סעיף 5 לחוק התקשורת הגרמני (TMG)",
      p1: "משפחת גרוסמן",
      p2: "Würzburger Str.",
      p3: "10789 Berlin",
      p4: "Germany",
      h2_2: "יצירת קשר",
      p5: "דוא\"ל: hello@grossman.im",
      h2_3: "אחראי על התוכן",
      p6: "משפחת גרוסמן"
    },
    privacyContent: {
      h1: "מדיניות פרטיות",
      intro: "אנו מודים לך על התעניינותך באתר שלנו. הגנה על פרטיותך חשובה לנו מאוד. להלן נפרט כיצד אנו מטפלים בנתונים שלך.",
      h2_1: "1. נתוני גישה ואחסון",
      p1: "ניתן לבקר באתרים שלנו מבלי למסור מידע אישי. בכל ביקור באתר, שרת האינטרנט רק שומר באופן אוטומטי קובץ יומן שרת. אתר זה הוא דף מידע סטטי בלבד.",
      h2_2: "2. יצירת קשר",
      p2: "אם תיצור עמנו קשר באמצעות דוא\"ל, הנתונים שתספק (כתובת הדוא\"ל שלך, ואולי שמך ומספר הטלפון שלך) יישמרו על ידינו כדי לענות על שאלותיך. אנו מוחקים את הנתונים העולים בהקשר זה לאחר שהאחסון אינו נדרש עוד.",
      h2_3: "3. הזכויות שלך",
      p3: "יש לך את הזכות למידע, תיקון, מחיקה או הגבלה של עיבוד הנתונים המאוחסנים שלך."
    }
  }
};

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeView, setActiveView] = useState('home');
  const [lang, setLang] = useState('en');
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  useEffect(() => {
    // Detect browser language on mount
    const browserLang = navigator.language.split('-')[0];
    if (['en', 'de', 'es', 'he'].includes(browserLang)) {
      setLang(browserLang);
    }
  }, []);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  
  const handleLangChange = (newLang) => {
    setLang(newLang);
    setIsLangMenuOpen(false);
  };

  const t = translations[lang];
  const isRTL = lang === 'he';

  const themeClass = isDarkMode ? 'bg-[#1e1e1e] text-[#ececec]' : 'bg-[#fbfbf9] text-[#111111]';
  const mutedTextClass = isDarkMode ? 'text-gray-400' : 'text-gray-500';
  const borderClass = isDarkMode ? 'border-gray-800' : 'border-gray-200';
  const buttonHoverClass = isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-200';
  const linkHoverClass = isDarkMode ? 'hover:text-white' : 'hover:text-black';
  const menuBgClass = isDarkMode ? 'bg-[#2a2a2a] border-gray-700' : 'bg-white border-gray-200';

  const emailUser = "website";
  const emailUser = "hello";
  const emailDomain = "grossman.im";

  const renderHome = () => (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow flex flex-col justify-center max-w-4xl mx-auto w-full px-6 py-20">
        <h1 className="text-6xl md:text-8xl font-serif tracking-tight mb-6">
          {t.title}
        </h1>
        <p className={`text-xl md:text-2xl font-light max-w-2xl leading-relaxed mb-12 ${mutedTextClass}`}>
          {t.intro}
        </p>

        <div className="mt-8">
          <h2 className="text-sm uppercase tracking-widest font-semibold mb-4">{t.contactTitle}</h2>
          <a 
            href="#" 
            onClick={(e) => {
              e.preventDefault();
              window.location.href = `mailto:${emailUser}@${emailDomain}`;
            }}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-md border transition-colors duration-200 ${borderClass} ${buttonHoverClass}`}
            dir="ltr" // Email address should always be LTR
          >
            <Mail size={18} />
            <span>hello@grossman.im</span>
          </a>
        </div>
      </main>
    </div>
  );

  const renderImpressum = () => (
    <div className="max-w-3xl mx-auto w-full px-6 py-20">
      <button 
        onClick={() => setActiveView('home')}
        className={`flex items-center gap-2 mb-12 transition-colors ${mutedTextClass} ${linkHoverClass}`}
      >
        <ArrowLeft size={16} className={isRTL ? "rotate-180" : ""} /> {t.back}
      </button>
      <h1 className="text-4xl font-serif mb-8">{t.impressumContent.h1}</h1>
      <div className={`space-y-6 leading-relaxed ${mutedTextClass}`}>
        <div>
          <h2 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>{t.impressumContent.h2_1}</h2>
          <p>{t.impressumContent.p1}</p>
          <p>{t.impressumContent.p2}</p>
          <p>{t.impressumContent.p3}</p>
          <p>{t.impressumContent.p4}</p>
        </div>
        <div>
          <h2 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>{t.impressumContent.h2_2}</h2>
          <p dir="ltr" className={isRTL ? "text-right" : ""}>{t.impressumContent.p5}</p>
        </div>
        <div>
          <h2 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>{t.impressumContent.h2_3}</h2>
          <p>{t.impressumContent.p6}</p>
          <p>{t.impressumContent.p2}</p>
          <p>{t.impressumContent.p3}</p>
        </div>
      </div>
    </div>
  );

  const renderDatenschutz = () => (
    <div className="max-w-3xl mx-auto w-full px-6 py-20">
      <button 
        onClick={() => setActiveView('home')}
        className={`flex items-center gap-2 mb-12 transition-colors ${mutedTextClass} ${linkHoverClass}`}
      >
        <ArrowLeft size={16} className={isRTL ? "rotate-180" : ""} /> {t.back}
      </button>
      <h1 className="text-4xl font-serif mb-8">{t.privacyContent.h1}</h1>
      <div className={`space-y-6 leading-relaxed ${mutedTextClass}`}>
        <p>{t.privacyContent.intro}</p>
        <div>
          <h2 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>{t.privacyContent.h2_1}</h2>
          <p>{t.privacyContent.p1}</p>
        </div>
        <div>
          <h2 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>{t.privacyContent.h2_2}</h2>
          <p>{t.privacyContent.p2}</p>
        </div>
        <div>
          <h2 className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>{t.privacyContent.h2_3}</h2>
          <p>{t.privacyContent.p3}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${themeClass}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className={`fixed top-0 w-full z-10 border-b ${borderClass} ${isDarkMode ? 'bg-[#1e1e1e]/90' : 'bg-[#fbfbf9]/90'} backdrop-blur-sm`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button 
            onClick={() => setActiveView('home')}
            className="font-serif text-xl tracking-tight font-medium"
          >
            Grossman.im
          </button>
          
          <div className="flex items-center gap-2">
            <div className="relative">
              <button 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className={`p-2 rounded-full transition-colors flex items-center gap-2 ${buttonHoverClass}`}
                aria-label="Toggle Language"
                aria-expanded={isLangMenuOpen}
                aria-controls="language-menu"
              >
                <Globe size={18} />
                <span className="text-sm font-medium uppercase">{lang}</span>
              </button>
              
              {isLangMenuOpen && (
                <div id="language-menu" role="menu" className={`absolute top-full ${isRTL ? 'left-0' : 'right-0'} mt-2 w-32 rounded-md shadow-lg border ${menuBgClass} py-1 z-20`}>
                  {[
                    { code: 'en', label: 'English' },
                    { code: 'de', label: 'Deutsch' },
                    { code: 'es', label: 'Español' },
                    { code: 'he', label: 'עברית' }
                  ].map((language) => (
                    <button
                      key={language.code}
                      role="menuitem"
                      onClick={() => handleLangChange(language.code)}
                      className={`block w-full text-left px-4 py-2 text-sm transition-colors ${lang === language.code ? (isDarkMode ? 'bg-gray-800' : 'bg-gray-100') : ''} ${buttonHoverClass}`}
                    >
                      {language.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${buttonHoverClass}`}
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="pt-16 min-h-[calc(100vh-80px)]">
        {activeView === 'home' && renderHome()}
        {activeView === 'impressum' && renderImpressum()}
        {activeView === 'datenschutz' && renderDatenschutz()}
      </div>

      {/* Footer */}
      <footer className={`border-t py-8 px-6 ${borderClass}`}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className={mutedTextClass}>
            © {new Date().getFullYear()} {t.rights}
          </p>
          <div className="flex gap-6">
            <button 
              onClick={() => setActiveView('impressum')}
              className={`transition-colors ${mutedTextClass} ${linkHoverClass}`}
            >
              {t.impressumTitle}
            </button>
            <button 
              onClick={() => setActiveView('datenschutz')}
              className={`transition-colors ${mutedTextClass} ${linkHoverClass}`}
            >
              {t.privacyTitle}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
