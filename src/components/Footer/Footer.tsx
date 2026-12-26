import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#340307] text-[#EBD282]/90 border-t border-[#D4AF37]/40 py-6 px-4 text-center pb-20 sm:pb-8">
      <p className="font-display text-sm sm:text-base">{t.footer.craftedWithBlessings}</p>
    </footer>
  );
};
