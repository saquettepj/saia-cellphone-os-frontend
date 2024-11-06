import React from 'react'
import SidebarItem from './SidebarItem'
import { styled } from '@/styles'

interface SidebarItemData {
  icon: string
  label: string
  isActive?: boolean
  onClick: () => void
}

interface SidebarProps {
  items: SidebarItemData[]
}

const Sidebar: React.FC<SidebarProps> = ({ items }) => {
  return (
    <SidebarWrapper>
      <Logo>
        Saia<span>SytemOS</span>
      </Logo>
      {items.map((item, index) => (
        <SidebarItem key={index} {...item} />
      ))}
    </SidebarWrapper>
  )
}

const SidebarWrapper = styled('aside', {
  backgroundColor: '$background',
  display: 'flex',
  width: '12%',
  height: '100%',
  paddingBottom: '25px',
  flexDirection: 'column',
  color: '$textPrimary',
})

const Logo = styled('div', {
  display: 'flex',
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
})

export default Sidebar
