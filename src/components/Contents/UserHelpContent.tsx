import React, { useEffect, useState } from 'react';
import { styled } from '@/styles';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { translate } from '@/i18n/translate';
import { getCompany } from '@/http/routes/company.routes';
import Loading from '../Loading';
import { useLocale } from '../Contexts/LocaleContext';
import { useCompany } from '../Contexts/CompanyContext';
import VideoLoop from '../VideoLoop';
import { animations } from '@/styles/animations';
import HelpButton from '../Specific/HelpButton';
import { ICompany } from '@/interfaces/ICompany';
import Separator from '../Separator';

interface UserHelpContentProps {}

const videoSections = [
  {
    titleKey: TranslationKeysEnum.REGISTRATION_OF_NEW_ELEMENTS,
    src: '/videos/createElement.mp4',
    sectionKey: 'newElements',
  },
  {
    titleKey: TranslationKeysEnum.TABLES_EXPANSION,
    src: '/videos/expandTable.mp4',
    sectionKey: 'tableExpansion',
  },
  {
    titleKey: TranslationKeysEnum.SEARCH_BAR_IN_TABLES,
    src: '/videos/searchData.mp4',
    sectionKey: 'searchBar',
  },
  {
    titleKey: TranslationKeysEnum.REGISTRATION_WITHIN_ORDER,
    src: '/videos/createInOrder.mp4',
    sectionKey: 'orderRegistration',
  },
  {
    titleKey: TranslationKeysEnum.WORK_REPORT_VISUALIZATION,
    src: '/videos/showWorkReport.mp4',
    sectionKey: 'workReport',
  },
  {
    titleKey: TranslationKeysEnum.LIST_USAGE,
    src: '/videos/showList.mp4',
    sectionKey: 'listUsage',
  },
];

const UserHelpContent: React.FC<UserHelpContentProps> = () => {
  const { company } = useCompany();
  const { locale } = useLocale();
  const [isLoaded, setIsLoaded] = useState(false);
  const [companyData, setCompanyData] = useState<ICompany>();
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({});

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const loadCompanyData = async () => {
    setIsLoaded(false);
    if (company?.id) {
      getCompany(company.id).then((response) => setCompanyData(response.company)).catch(() => {});
    }
    setIsLoaded(true);
  };

  useEffect(() => {
    loadCompanyData();
  }, []);

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size="lg" />;
  }

  return (
    <ContentArea>
      <DashboardTitle>{translate(locale, TranslationKeysEnum.HELP_PANEL)}</DashboardTitle>
      <Content>
        {videoSections.map((section, index) => (
          <Section key={section.sectionKey} onClick={() => toggleSection(section.sectionKey)}>
            <SectionHeader>
              <SubContentTitle>{translate(locale, section.titleKey)}</SubContentTitle>
              <ToggleButton>
                <ExpandIcon
                  isExpanded={expandedSections[section.sectionKey]}
                  src="/images/collapseArrow.png"
                  alt={expandedSections[section.sectionKey] ? 'Collapse' : 'Expand'}
                />
              </ToggleButton>
            </SectionHeader>
            {expandedSections[section.sectionKey] && (
              <SubContent>
                <VideoLoop src={section.src} />
              </SubContent>
            )}
            {index !== (videoSections.length - 1) && <Separator margin='lg' size='lesser'/>}
          </Section>
        ))}
      </Content>
      <HelpButton companyData={companyData} />
    </ContentArea>
  );
};

const ContentArea = styled('div', {
  display: 'flex',
  fontFamily: '$primary',
  flexDirection: 'column',
});

const DashboardTitle = styled('h1', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontWeight: 700,
  fontSize: '$xxl',

  '@media (max-width: 768px)': {
    fontSize: '$xl',
  },
});

const Content = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  maxWidth: '70%',
  minWidth: '600px',
  marginTop: '$xl',
  padding: '$xxl $xxl',
  boxShadow: '$slim',
  borderRadius: '$lg',
  backgroundColor: '$background',
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards`,

  '@media (max-width: 768px)': {
    minWidth: '100%',
  },
});

const Section = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  cursor: 'pointer',
});

const SectionHeader = styled('div', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
});

const SubContentTitle = styled('h2', {
  color: '$textPrimary',
  fontWeight: 700,
  fontSize: '$lg',
});

const ToggleButton = styled('button', {
  backgroundColor: 'transparent',
  border: 'none',
  display: 'flex',
  alignItems: 'center',
  padding: '0',
});

const ExpandIcon = styled('img', {
  width: '30px',
  height: '30px',
  marginRight: '-10px',
  cursor: 'pointer',
  variants: {
    isExpanded: {
      true: {
        transform: 'rotate(180deg)',
      },
      false: {
        transform: 'rotate(0deg)',
      },
    },
  },
});

const SubContent = styled('div', {
  marginTop: '$sm',
  padding: '$sm $xl',
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards` 
});

export default UserHelpContent;
