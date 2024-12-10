import React, { useState, useEffect } from 'react';
import SidebarItem, { SidebarItemProps } from './SidebarItem';
import { styled } from '@/styles';
import { animations } from '@/styles/animations';

interface SidebarProps {
  items: SidebarItemProps[];
}

const Sidebar: React.FC<SidebarProps> = ({ items }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleItemClick = (index: number, onClick: () => void) => {
    setActiveIndex(index);
    onClick();
  };

  const toggleSidebar = () => {
    setIsSidebarVisible((prev) => !prev);
  };

  if (!isLoaded) return null;

  return (
    <SidebarWrapper isVisible={isSidebarVisible}>
      <ToggleButton onClick={toggleSidebar} isOpen={isSidebarVisible}>
        <ToggleIcon
          src={'/images/arrowDown.png'}
          alt={'show sidebar button'}
        />
      </ToggleButton>
      <Logo>
        {isSidebarVisible && <>Saia<span>SystemOS</span></>}
      </Logo>
      {items.map((item, index) => (
        <SidebarItem
          key={index}
          icon={item.icon}
          label={item.label}
          isActive={index === activeIndex}
          isSidebarVisible={isSidebarVisible}
          onClick={() => handleItemClick(index, item.onClick)}
        />
      ))}
    </SidebarWrapper>
  );
};

const SidebarWrapper = styled('aside', {
  display: 'flex',
  position: 'relative',
  backgroundColor: '$background',
  width: '200px',
  height: '100%',
  paddingBottom: '25px',
  flexDirection: 'column',
  color: '$textPrimary',
  transition: 'width 0.3s ease-in-out',
  variants: {
    isVisible: {
      true: { width: '200px' },
      false: { width: '80px' },
    },
  },
});

const ToggleButton = styled('button', {
  position: 'absolute',
  top: '50%',
  right:  0,
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '40px',
  height: '40px',
  borderRadius: '50%',
  backgroundColor: '$background',
  zIndex: 20,
  animation: `${animations.flip} 0.3s ease`,
  transform: 'rotate(90deg)',
  variants: {
    isOpen: {
      true: { transform: 'rotate(90deg)' },
      false: { transform: 'rotate(270deg)' },
    },
  },
});

const ToggleIcon = styled('img', {
  width: '20px',
  height: '20px',
});

const Logo = styled('div', {
  display: 'flex',
  height: '80px',
  zIndex: 10,
  color: '$primaryColor',
  padding: '24px 24px',
  justifyContent: 'center',
  fontFamily: '$primary',
  fontWeight: 800,
  fontSize: '$lg',
  span: {
    color: '$textPrimary',
  },
});

export default Sidebar;
