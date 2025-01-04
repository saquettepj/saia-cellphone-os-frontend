import React from 'react';
import type { AppProps } from 'next/app';
import '@/styles/reset.css';
import { theme } from '@/styles';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import NextNProgress from 'nextjs-progressbar';
import { LocaleProvider } from '@/components/Contexts/LocaleContext';
import { CompanyProvider } from '@/components/Contexts/CompanyContext';
import { EmailConfirmationRequestedProvider } from '@/components/Contexts/EmailConfirmationRequestedContext';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <CompanyProvider>
      <EmailConfirmationRequestedProvider>
        <LocaleProvider>
          <NextNProgress 
            color={theme.colors.primaryColor.value}
            height={10}
            startPosition={0.3}
            stopDelayMs={200}
            showOnShallow={true}
          />
          <Component {...pageProps} />
          <ToastContainer
            position="bottom-center"
            autoClose={6000}
            hideProgressBar={false}
            closeOnClick
          />
        </LocaleProvider>
      </EmailConfirmationRequestedProvider>
    </CompanyProvider>
  );
}

export default MyApp;
