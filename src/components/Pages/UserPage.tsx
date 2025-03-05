import React, { useEffect, useState } from 'react'
import Sidebar from '../Sidebar'
import TopBar from '../TopBar'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import router from 'next/router'
import AttendantDashboardContent from '../Contents/AttendantDashboardContent'
import { useLocale } from '../Contexts/LocaleContext'
import AttendantListsContent from '../Contents/AttendantListsContent'
import TechnicianDashboardContent from '../Contents/TechnicianDashboardContent'
import UserSettingsContent from '../Contents/UserSettingsContent'
import EmailModalWarning from '../Specific/EmailModalWarning'
import { useEmailConfirmationRequested } from '../Contexts/EmailConfirmationRequestedContext'
import UserHelpContent from '../Contents/UserHelpContent'
import InvoiceContent from '../Contents/InvoiceContent'
import { useCompany } from '../Contexts/CompanyContext'
import UserGraphContent from '../Contents/UserGraphContent'

interface UserPageProps {}

const UserPage: React.FC<UserPageProps> = () => {
  const { company } = useCompany();
  const { locale } = useLocale();
  const { emailConfirmationRequested } = useEmailConfirmationRequested()
  const [content, setContent] = useState<React.ReactNode>(<AttendantDashboardContent />);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 480);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);
  
  const sidebarItems = [
    { 
      icon: '/images/dashIcon.png', 
      label: translate(locale, TranslationKeysEnum.SIDEBAR_DASHBOARD), 
      onClick: () => setContent(<AttendantDashboardContent />),
    },
    { 
      icon: '/images/jobIcon.png', 
      label: translate(locale, TranslationKeysEnum.JOBS), 
      onClick: () => setContent(<TechnicianDashboardContent />),
    },
    { 
      icon: '/images/checklistIcon.png', 
      label: translate(locale, TranslationKeysEnum.LISTS), 
      onClick: () => setContent(<AttendantListsContent />),
    },
    { 
      icon: '/images/graphIcon.png', 
      label: translate(locale, TranslationKeysEnum.SIDEBAR_GRAPHICS), 
      onClick: () => setContent(<UserGraphContent />),
    },
    { 
      icon: '/images/helpIcon.png', 
      label: translate(locale, TranslationKeysEnum.HELP), 
      onClick: () => setContent(<UserHelpContent />),
    },
    { 
      icon: '/images/settingsIcon.png', 
      label: translate(locale, TranslationKeysEnum.SIDEBAR_SETTINGS), 
      onClick: () => setContent(<UserSettingsContent />),
    },
    { 
      icon: '/images/logoutIcon.png', 
      label: translate(locale, TranslationKeysEnum.SIDEBAR_LOGOUT), 
      onClick: () => router.push('/'),
    },
  ];

  if (company?.withNfe) {
    sidebarItems.splice(3, 0, { 
      icon: '/images/nfeIcon.png', 
      label: translate(locale, TranslationKeysEnum.INVOICE), 
      onClick: () => setContent(<InvoiceContent />),
    });
  }

  if (isMobile) {
    return (
      <MobileWarning>{translate(locale, TranslationKeysEnum.USE_COMPUTER_WARNING)}</MobileWarning>
    );
  }

  return (
    <UserPageWrapper>
    { emailConfirmationRequested === TranslationKeysEnum.TRUE_LABEL && <EmailModalWarning/>}
      <Sidebar items={sidebarItems} />
      <MainWrapper>
        <TopBar />
        <ContentFadeWrapper>
          <TopFade/>
          <ContentArea>
            {content}
          </ContentArea>
          <BottomFade/>
        </ContentFadeWrapper>
      </MainWrapper>
    </UserPageWrapper>
  );
};

const MobileWarning = styled('span', {
  display: 'flex',
  height: '100%',
  width: '100%',
  flexDirection: 'column',
  textAlign: 'center',
  justifyContent: 'center',
  color: '$textSecondary',
  fontFamily: '$primary',
  fontSize: '$xl',
})

const UserPageWrapper = styled('div', {
  backgroundColor: '$background',
  width: '100%',
  height: '100%',
  fontFamily: '$primary',
  overflow: 'hidden',
  display: 'flex',
  gap: '$lg',

  '@media (max-width: 768px)': {
    gap: '4px',
  },
})

const MainWrapper = styled('main', {
  backgroundColor: '$subtleBackground',
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  marginRight: '$xl',

  '@media (max-width: 768px)': {
    marginRight: '0'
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

export default UserPage
