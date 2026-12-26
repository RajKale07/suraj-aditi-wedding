import React from 'react';
import { Languages } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface LanguageSwitcherProps {
  compact?: boolean;
  tone?: 'light' | 'maroon';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  compact = false,
  tone = 'maroon',
}) => {
  const { lang, setLang } = useLanguage();

  const wrapperClass =
    tone === 'maroon'
      ? 'bg-[#340307]/90 border-[#D4AF37]/50 text-[#FDF8EE]'
      : 'bg-[#FFFDF8]/95 border-[#D4AF37]/60 text-[#4A0404]';

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border p-1 shadow-sm ${wrapperClass}`}
      role="group"
      aria-label="Language selection"
    >
      {!compact && (
        <Languages className="w-3.5 h-3.5 ml-1.5 text-[#D4AF37] hidden sm:block" aria-hidden="true" />
      )}
      <button
        type="button"
        onClick={() => setLang('mr')}
        aria-pressed={lang === 'mr'}
        className={`px-2.5 py-1 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
          lang === 'mr'
            ? 'bg-[#D4AF37] text-[#320307] font-semibold shadow-xs'
            : 'hover:text-[#D4AF37]'
        }`}
      >
        मराठी
      </button>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-2.5 py-1 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
          lang === 'en'
            ? 'bg-[#D4AF37] text-[#320307] font-semibold shadow-xs'
            : 'hover:text-[#D4AF37]'
        }`}
      >
        English
      </button>
    </div>
  );
};
