import React, { createContext, useContext, useState } from 'react';

export type AttendantTableVisibilityState = {
  clients: boolean;
  orders: boolean;
  suppliers: boolean;
  products: boolean;
  employees: boolean;
};

interface AttendantTableVisibilityContextProps {
  tableVisibility: AttendantTableVisibilityState;
  toggleTable: (table: keyof AttendantTableVisibilityState) => void;
}

const AttendantTableVisibilityContext = createContext<AttendantTableVisibilityContextProps>({
  tableVisibility: {
    clients: true,
    orders: false,
    suppliers: false,
    products: false,
    employees: false,
  },
  toggleTable: () => {},
});

export const TableVisibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const getInitialState = (): AttendantTableVisibilityState => {
    if (typeof window !== 'undefined') {
      const storedConfig = localStorage.getItem('userTableVisibility');
      console.log(storedConfig)
      return storedConfig
        ? JSON.parse(storedConfig)
        : {
            clients: true,
            orders: false,
            suppliers: false,
            products: false,
            employees: false,
          };
    }

    return {
      clients: true,
      orders: false,
      suppliers: false,
      products: false,
      employees: false,
    };
  };

  const [tableVisibility, setTableVisibility] = useState<AttendantTableVisibilityState>(() => getInitialState());

  const toggleTable = (table: keyof AttendantTableVisibilityState) => {
    setTableVisibility((prev) => {
      const updated = { ...prev, [table]: !prev[table] };
      if (typeof window !== 'undefined') {
        localStorage.setItem('userTableVisibility', JSON.stringify(updated));
      }
      return updated;
    });
  };

  return (
    <AttendantTableVisibilityContext.Provider value={{ tableVisibility, toggleTable }}>
      {children}
    </AttendantTableVisibilityContext.Provider>
  );
};

export const useTableVisibility = () => useContext(AttendantTableVisibilityContext);
