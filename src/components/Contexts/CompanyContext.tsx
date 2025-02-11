import { AccountPayTypeEnum } from '@/i18n/enums/DataKeyEnum';
import React, { createContext, useContext, useState } from 'react';

export interface Company {
  id: string;
  name: string;
  email: string;
  accountType: string;
  payType: AccountPayTypeEnum | null
  withNfe: boolean | null;
  payDate: string | Date | null;
  termsDate: string | null;
  accessTokenActivatedAt: Date | null
}

interface CompanyContextProps {
  company: Company | null;
  setCompany: (company: Company | null) => void;
}

const CompanyContext = createContext<CompanyContextProps>({
  company: null,
  setCompany: () => {},
});

export const CompanyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [company, setCompanyState] = useState<Company | null>(() => {
    if (typeof window !== 'undefined') {
      const storedCompany = localStorage.getItem('company');
      return storedCompany ? JSON.parse(storedCompany) : null;
    }
    return null;
  });

  const setCompany = (company: Company | null) => {
    setCompanyState(company);
    if (company) {
      localStorage.setItem('company', JSON.stringify(company));
    } else {
      localStorage.removeItem('company');
    }
  };

  return (
    <CompanyContext.Provider value={{ company, setCompany }}>
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompany = () => useContext(CompanyContext);
