import React from 'react'
import Sidebar from '../Sidebar'
import CustomTable from '../CustomTable'
import InfoCards from '../InfoCards'
import TopBar from '../TopBar'
import { styled } from '@/styles'

interface ADMDashboardProps {}

const sidebarItems = [
  { icon: '/images/dashIcon.png', label: 'Dashboard', isActive: true, onClick: () => console.log('Dashboard clicked') },
  { icon: '/images/graphIcon.png', label: 'Graphics', onClick: () => console.log('Graphics clicked') },
  { icon: '/images/tokenIcon.png', label: 'Tokens', onClick: () => console.log('Tokens clicked') },
  { icon: '/images/settingsIcon.png', label: 'Settings', onClick: () => console.log('Settings clicked') },
  { icon: '/images/logoutIcon.png', label: 'Logout', onClick: () => console.log('Logout clicked') },
]

const ADMDashboard: React.FC<ADMDashboardProps> = () => {
  return (
    <ADMDashboardWrapper>
      <Sidebar items={sidebarItems} />
      <MainWrapper>
        <TopBar />
        <ContentArea>
          <DashboardTitle>Dashboard</DashboardTitle>
          <InfoCards />
          <CustomTable />
        </ContentArea>
      </MainWrapper>
    </ADMDashboardWrapper>
  )
}

const ADMDashboardWrapper = styled('div', {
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
  margin: '$md $lg 0 $md',
})

const DashboardTitle = styled('h1', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontFamily: '$primary',
  fontWeight: 700,
  fontSize: '$xl',
})

export default ADMDashboard
