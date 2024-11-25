import React, { createContext, useContext, useEffect, useState } from 'react';
import { ILocale } from '@/i18n/translate';

interface LocaleContextProps {
  locale: ILocale;
  setLocale: (newLocale: ILocale) => void;
}

const LocaleContext = createContext<LocaleContextProps | undefined>(undefined);

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState<ILocale>(() => {
    if (typeof window !== 'undefined') {
      const storedLocale = localStorage.getItem('locale') as ILocale;
      return storedLocale ? storedLocale : 'pt';
    }
    return 'pt';
  });

  const changeLocale = (newLocale: ILocale) => {
    localStorage.setItem("locale", newLocale);
    setLocale(newLocale);
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale: changeLocale }}>
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
};
