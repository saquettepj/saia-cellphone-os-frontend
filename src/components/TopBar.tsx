import { ILocale, translate } from '@/i18n/translate';
import { styled, keyframes } from '@/styles';
import React, { useEffect, useRef, useState } from 'react';
import { useCompany } from './Contexts/CompanyContext';
import { useLocale } from './Contexts/LocaleContext';
import { returnRemainingSubDays } from '@/utils/returnRemainingSubDays';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';

interface TopBarProps {}

const TopBar: React.FC<TopBarProps> = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  
  const { company } = useCompany();
  const { locale, setLocale } = useLocale();

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  useEffect(() => {
    setCompanyName(company?.name || '');
    setIsLoaded(true);
  }, [company]);

  const handleLocaleChange = (newLocale: ILocale) => {
    setLocale(newLocale);
    setIsDropdownOpen(false);
  };

  const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  if (!isLoaded) return null;

  const flagPaths = [
    { path: "/images/brazilFlag.png", locale: 'pt' },
    { path: "/images/unitedKingdomFlag.png", locale: 'en' },
  ];

  const remainingSub = returnRemainingSubDays(company?.payDate,  company?.payType)

  return (
    <TopBarWrapper>
      {isMobile && (remainingSub !== undefined) && <SubscriptionInfo>
        <NumberInfo>{remainingSub}</NumberInfo>
        <TextInfo>{translate(locale, TranslationKeysEnum.DAYS)}</TextInfo>
      </SubscriptionInfo>}
      <UserInfo>
        <UserAvatar src="/images/userIcon.png" alt="User avatar" />
        <UserDetails>
          <UserName>{companyName}</UserName>
        </UserDetails>
      </UserInfo>
      <RightContent>
        {(remainingSub !== undefined) && <SubscriptionInfo>
          <NumberInfo>{remainingSub}</NumberInfo>
          <TextInfo>{translate(locale, TranslationKeysEnum.DAYS)}</TextInfo>
        </SubscriptionInfo>}
        <LanguageSelector onClick={toggleDropdown} ref={dropdownRef}>
          <LanguageFlag
            src={flagPaths.find(flag => flag.locale === locale)?.path}
            alt="Current language flag"
          />
          <DropdownIcon
            src="/images/arrowDown.png"
            alt="Dropdown icon"
            isOpen={isDropdownOpen}
          />
          {isDropdownOpen && (
            <DropdownMenu>
              {flagPaths
                .filter(flag => flag.locale !== locale)
                .map(flag => (
                  <DropdownOption key={flag.locale} onMouseDown={() => handleLocaleChange(flag.locale as ILocale)}>
                    <LanguageFlag src={flag.path} alt={`${flag.locale} flag`} />
                  </DropdownOption>
                ))
              }
            </DropdownMenu>
          )}
        </LanguageSelector>
      </RightContent>
    </TopBarWrapper>
  );
};

const fadeInDown = keyframes({
  '0%': { opacity: 0, transform: 'translateY(-10px)' },
  '100%': { opacity: 1, transform: 'translateY(0)' },
});

const TopBarWrapper = styled('header', {
  backgroundColor: '$background',
  display: 'flex',
  width: '100%',
  justifyContent: 'space-between',
  padding: '$md $lg',
  fontFamily: '$primary',
  position: 'relative',

  '@media (max-width: 768px)': {
    maxHeight: '0',
    padding: '0',
  },
});

const RightContent = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '$xs',
  position: 'relative',

  '@media (max-width: 768px)': {
    display: 'none',
  },
});


const UserInfo = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '$sm',

  '@media (max-width: 768px)': {
    display: 'none',
  },
});

const UserAvatar = styled('img', {
  width: '44px',
  height: '44px',
  borderRadius: '$rounded',
  objectFit: 'cover',
});

const UserDetails = styled('div', {
  display: 'flex',
  flexDirection: 'column',
});

const UserName = styled('span', {
  color: '$textPrimary',
  fontSize: '$md',
  fontWeight: 700,
});

const LanguageSelector = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '$xs',
  position: 'relative',
  cursor: 'pointer',
});

const LanguageFlag = styled('img', {
  width: '40px',
  borderRadius: '$md',
  objectFit: 'contain',
  cursor: 'pointer',
});

const DropdownIcon = styled('img', {
  width: '18px',
  height: '18px',
  transition: 'transform 0.3s ease',
  transform: 'rotate(0deg)',
  variants: {
    isOpen: {
      true: { transform: 'rotate(180deg)' },
    },
  },
});

const SubscriptionInfo = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  fontFamily: '$primary',
  fontWeight: 'bold',
  position: 'absolute',
  alignContent: 'center',
  alignItems: 'center',
  top: '5px',
  left: '-70px',
  zIndex: 2,
  opacity: 0.3,

  '@media (max-width: 768px)': {
    top: '15px',
    left: '-42px',
  },
});

const NumberInfo = styled('div', {
  fontFamily: '$primary',
  fontSize: '$lg',

  '@media (max-width: 768px)': {
    fontSize: '$sm',
  },
});

const TextInfo = styled('div', {
  fontSize: '$sm',
});

const DropdownMenu = styled('div', {
  position: 'absolute',
  top: 'calc(100% + 3px)',
  left: '-5px',
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '$primaryColorLight',
  boxShadow: '$shadowLight',
  borderRadius: '$md',
  overflow: 'hidden',
  zIndex: 2,
  animation: `${fadeInDown} 0.3s ease`,
});

const DropdownOption = styled('div', {
  padding: '$xs',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '&:hover': {
    backgroundColor: '$primaryColorLight',
  },
});

export default TopBar;
