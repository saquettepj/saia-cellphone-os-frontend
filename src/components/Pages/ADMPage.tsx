import React, { useState } from 'react'
import Sidebar from '../Sidebar'
import TopBar from '../TopBar'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import ADMDashboardContent from '../Contents/ADMDashboardContent'
import ADMTokenContent from '../Contents/ADMTokenContent'
import router from 'next/router'

interface ADMPageProps {}

const ADMPage: React.FC<ADMPageProps> = () => {
  const [content, setContent] = useState<React.ReactNode>(<ADMDashboardContent />);
  
  const sidebarItems = [
    { 
      icon: '/images/dashIcon.png', 
      label: translate(TranslationKeysEnum.SIDEBAR_DASHBOARD), 
      onClick: () => setContent(<ADMDashboardContent />),
    },
    { 
      icon: '/images/graphIcon.png', 
      label: translate(TranslationKeysEnum.SIDEBAR_GRAPHICS), 
      onClick: () => setContent(<></>),
    },
    { 
      icon: '/images/tokenIcon.png', 
      label: translate(TranslationKeysEnum.SIDEBAR_TOKENS), 
      onClick: () => setContent(<ADMTokenContent />),
    },
    { 
      icon: '/images/settingsIcon.png', 
      label: translate(TranslationKeysEnum.SIDEBAR_SETTINGS), 
      onClick: () => setContent(<></>),
    },
    { 
      icon: '/images/logoutIcon.png', 
      label: translate(TranslationKeysEnum.SIDEBAR_LOGOUT), 
      onClick: () => router.push('/'),
    },
  ];

  return (
    <ADMPageWrapper>
      <Sidebar items={sidebarItems} />
      <MainWrapper>
        <TopBar />
        <ContentArea>
          {content}
        </ContentArea>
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
  width: '83%',
  flexDirection: 'column',
  margin: '0 auto',
  padding: '0 1px',
})

const ContentArea = styled('div', {
  zIndex: 10,
  display: 'flex',
  flexDirection: 'column',
  margin: '$lg $md $lg $md',
  overflowY: 'auto',
  scrollbarWidth: 'none',
  '&::-webkit-scrollbar': {
    display: 'none',
  },
})

export default ADMPage
