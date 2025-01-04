import React, { createContext, useContext, useState, useEffect } from 'react';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { setGlobalEmailConfirmationUpdater } from '@/utils/contextManager';

interface EmailConfirmationRequestedContextProps {
  emailConfirmationRequested: string;
  setEmailConfirmationRequested: (newStatus: string) => void;
}

const EmailConfirmationRequestedContext = createContext<EmailConfirmationRequestedContextProps | undefined>(undefined);

export const EmailConfirmationRequestedProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [emailConfirmationRequested, setEmailConfirmationRequested] = useState<string>(() => {
    const storedValue = typeof window !== 'undefined' ? localStorage.getItem('emailConfirmationRequested') : null;
    return storedValue || TranslationKeysEnum.FALSE_LABEL;
  });

  useEffect(() => {
    setGlobalEmailConfirmationUpdater(setEmailConfirmationRequested);
  }, []);

  const changeEmailConfirmationRequested = (newStatus: string) => {
    localStorage.setItem('emailConfirmationRequested', newStatus);
    setEmailConfirmationRequested(newStatus);
  };

  return (
    <EmailConfirmationRequestedContext.Provider
      value={{ emailConfirmationRequested, setEmailConfirmationRequested: changeEmailConfirmationRequested }}
    >
      {children}
    </EmailConfirmationRequestedContext.Provider>
  );
};

export const useEmailConfirmationRequested = () => {
  const context = useContext(EmailConfirmationRequestedContext);
  if (!context) {
    throw new Error("useEmailConfirmationRequested must be used within a EmailConfirmationRequestedProvider");
  }
  return context;
};
