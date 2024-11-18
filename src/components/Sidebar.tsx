import React, { useState, useEffect } from 'react';
import SidebarItem, { SidebarItemProps } from './SidebarItem';
import { styled } from '@/styles';

interface SidebarProps {
  items: SidebarItemProps[];
}

const Sidebar: React.FC<SidebarProps> = ({ items }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleItemClick = (index: number, onClick: () => void) => {
    setActiveIndex(index);
    onClick();
  };

  if (!isLoaded) return;

  return (
    <SidebarWrapper>
      <Logo>
        Saia<span>SystemOS</span>
      </Logo>
      {items.map((item, index) => (
        <SidebarItem
          key={index}
          icon={item.icon}
          label={item.label}
          isActive={index === activeIndex}
          onClick={() => handleItemClick(index, item.onClick)}
        />
      ))}
    </SidebarWrapper>
  );
};

const SidebarWrapper = styled('aside', {
  backgroundColor: '$background',
  display: 'flex',
  width: '12%',
  minWidth: '250px',
  height: '100%',
  paddingBottom: '25px',
  flexDirection: 'column',
  color: '$textPrimary',
});

const Logo = styled('div', {
  display: 'flex',
  zIndex: 10,
  color: '$primaryColor',
  padding: '24px 24px',
  justifyContent: 'center',
  fontFamily: '$primary',
  fontWeight: 800,
  fontSize: '25px',
  span: {
    color: '$textPrimary',
  },
});

export default Sidebar;
