import { styled } from '@/styles';
import React from 'react';


interface TopBarProps {}

const TopBar: React.FC<TopBarProps> = () => {
  return (
    <TopBarWrapper>
      <UserInfo>
        <UserAvatar src="https://cdn.builder.io/api/v1/image/assets/4a0654fcd11343dfb8001fa4976ddb00/3778892eb4dff284ae12e1f8c3bcdb235037f857a1115ef6bf0028592d13a9a1?apiKey=4a0654fcd11343dfb8001fa4976ddb00&" alt="User avatar" />
        <UserDetails>
          <UserName>Moni Roy</UserName>
          <UserRole>Admin</UserRole>
        </UserDetails>
        <DropdownIcon src="https://cdn.builder.io/api/v1/image/assets/4a0654fcd11343dfb8001fa4976ddb00/f3db7a144f188316098b2d660edda79e2190937ce6568777aa9e63eaca06e06f?apiKey=4a0654fcd11343dfb8001fa4976ddb00&" alt="Dropdown" />
      </UserInfo>
      <LanguageSelector>
        <LanguageFlag src="https://cdn.builder.io/api/v1/image/assets/4a0654fcd11343dfb8001fa4976ddb00/8dede268350fa12fb84199b8ec38aa3c878a777500dfb66651ecfada9061ecdc?apiKey=4a0654fcd11343dfb8001fa4976ddb00&" alt="Language flag" />
        <LanguageText>English</LanguageText>
        <DropdownIcon src="https://cdn.builder.io/api/v1/image/assets/4a0654fcd11343dfb8001fa4976ddb00/482ce98d8b2d2fa9195f602f1fc073524e39c7c1ba34490078ebefa56344de75?apiKey=4a0654fcd11343dfb8001fa4976ddb00&" alt="Dropdown" />
      </LanguageSelector>
    </TopBarWrapper>
  );
};

const TopBarWrapper = styled('header', {
  backgroundColor: '$background',
  display: 'flex',
  width: '100%',
  justifyContent: 'space-between',
  padding: '13px $md',
  fontFamily: '$primary',
  '@media (max-width: 991px)': {
    maxWidth: '100%',
    padding: '13px $sm',
    flexWrap: 'wrap',
    gap: '$lg',
  },
});

const UserInfo = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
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
  color: '#404040',
  fontSize: '$sm',
  fontWeight: 700,
});

const UserRole = styled('span', {
  color: '#565656',
  fontSize: '12px',
  fontWeight: 600,
});

const DropdownIcon = styled('img', {
  width: '18px',
  height: '18px',
});

const LanguageSelector = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '13px',
  fontSize: '$sm',
  color: '#646464',
  fontWeight: 600,
});

const LanguageFlag = styled('img', {
  width: '40px',
  height: '27px',
  objectFit: 'contain',
});

const LanguageText = styled('span', {
  margin: 'auto 0',
});

export default TopBar;
