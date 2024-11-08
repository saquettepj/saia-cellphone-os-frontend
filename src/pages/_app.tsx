import React from 'react'
import type { AppProps } from 'next/app'
import '@/styles/reset.css'
import { theme } from '@/styles';
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import NextNProgress from 'nextjs-progressbar';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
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
        autoClose={4000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
      />
    </>
  )
}

export default MyApp
