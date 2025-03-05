import { styled } from '@/styles';
import { animations } from '@/styles/animations';
import React from 'react';

export interface SidebarItemProps {
  icon: string;
  label: string;
  isActive?: boolean;
  default?: boolean;
  isSidebarVisible?: boolean;
  onClick: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, isActive, isSidebarVisible, onClick }) => {
  return (
    <ItemWrapper itemIsActive={isActive} onClick={onClick}>
      <Icon src={icon} alt={`${label} icon`} itemIsActive={isActive} />
      {isSidebarVisible && <Label>{label}</Label>}
    </ItemWrapper>
  );
};

const ItemWrapper = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '$md',
  padding: '13px 30px',
  backgroundColor: 'transparent',
  color: '$textPrimary',
  cursor: 'pointer',
  borderTopRightRadius: '$md',
  borderBottomRightRadius: '$md',
  variants: {
    itemIsActive: {
      true: {
        backgroundColor: '$primaryColor',
        color: '$background',
      },
    },
  },

  '&:nth-last-child(3)': {
    marginTop: 'auto',
  },

  '@media (max-width: 768px)': {
    width: '10px',
    padding: '13px 25px',
  },
});

const Icon = styled('img', {
  width: '22px',
  height: '22px',
  objectFit: 'contain',
  filter: 'none',
  zIndex: 2,

  variants: {
    itemIsActive: {
      true: {
        filter: 'brightness(0) invert(1)',
      },
      false: {
        filter: 'none',
      },
    },
  },

  '@media (max-width: 768px)': {
    width: '20px',
    height: '20px',
    marginLeft: '-8px',
  },
});

const Label = styled('span', {
  letterSpacing: '0.3px',
  fontFamily: '$primary',
  fontWeight: 600,
  fontSize: '$sm',
  animation: `${animations.slideInFromLeft} 1s ease forwards`,
  zIndex: 1,
});

export default SidebarItem;
