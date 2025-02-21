import React, { useEffect, useState } from 'react'
import Sidebar from '../Sidebar'
import TopBar from '../TopBar'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import ADMDashboardContent from '../Contents/ADMDashboardContent'
import ADMTokenContent from '../Contents/ADMTokenContent'
import router from 'next/router'
import ADMGraphContent from '../Contents/ADMGraphContent'
import { useLocale } from '../Contexts/LocaleContext'
import ADMSettingsContent from '../Contents/ADMSettingsContent'

interface ADMPageProps {}

const ADMPage: React.FC<ADMPageProps> = () => {
  const { locale } = useLocale();
  const [content, setContent] = useState<React.ReactNode>(<ADMDashboardContent />);
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);
  
  const sidebarItems = [
    { 
      icon: '/images/dashIcon.png', 
      label: translate(locale, TranslationKeysEnum.SIDEBAR_DASHBOARD), 
      onClick: () => setContent(<ADMDashboardContent />),
    },
    { 
      icon: '/images/graphIcon.png', 
      label: translate(locale, TranslationKeysEnum.SIDEBAR_GRAPHICS), 
      onClick: () => setContent(<ADMGraphContent />),
    },
    { 
      icon: '/images/tokenIcon.png', 
      label: translate(locale, TranslationKeysEnum.SIDEBAR_TOKENS), 
      onClick: () => setContent(<ADMTokenContent />),
    },
    { 
      icon: '/images/settingsIcon.png', 
      label: translate(locale, TranslationKeysEnum.SIDEBAR_SETTINGS), 
      onClick: () => setContent(<ADMSettingsContent />),
    },
    { 
      icon: '/images/logoutIcon.png', 
      label: translate(locale, TranslationKeysEnum.SIDEBAR_LOGOUT), 
      onClick: () => router.push('/'),
    },
  ];

  return (
    <ADMPageWrapper>
      {!isMobile && <Sidebar items={sidebarItems}/>}
      <MainWrapper>
        <TopBar />
        <ContentFadeWrapper>
          <TopFade/>
          <ContentArea>
            {!isMobile ? content : <ADMTokenContent />}
          </ContentArea>
          <BottomFade/>
        </ContentFadeWrapper>
      </MainWrapper>
    </ADMPageWrapper>
  );
};

const ADMPageWrapper = styled('div', {
  backgroundColor: '$background',
  width: '100%',
  height: '100%',
  fontFamily: '$primary',
  overflow: 'hidden',
  display: 'flex',
  gap: '$lg',
})

const MainWrapper = styled('main', {
  backgroundColor: '$subtleBackground',
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  marginRight: '$xl',

  '@media (max-width: 768px)': {
    marginRight: 'unset',
  },
})

const ContentArea = styled('div', {
  display: 'flex',
  width: '100%',
  height: '100%',
  flexDirection: 'column',
  padding: '$xxl $xl',
  overflowY: 'auto',
  scrollbarWidth: 'none',
  '&::-webkit-scrollbar': {
    display: 'none',
  },
})

const ContentFadeWrapper = styled('div', {
  position: 'relative',
  width: '100%',
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
});

const TopFade = styled('div', {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  height: '50px',
  backgroundImage: 'linear-gradient(to bottom, rgba(241, 244, 249, 1), rgba(255, 255, 255, 0))',
  pointerEvents: 'none',
  zIndex: 1,
});

const BottomFade = styled('div', {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: '50px',
  backgroundImage: 'linear-gradient(to top, rgba(241, 244, 249, 1), rgba(255, 255, 255, 0))',
  pointerEvents: 'none',
  zIndex: 1,
});

export default ADMPage
