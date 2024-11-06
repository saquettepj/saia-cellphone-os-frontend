import { styled } from '@/styles'
import React from 'react'

interface InfoCardProps {
  title: string
  value: string
  icon: string
}

interface InfoCardsProps {
  cards: InfoCardProps[]
}

const InfoCard: React.FC<InfoCardProps> = ({ title, value, icon }) => (
  <CardWrapper>
    <CardContent>
      <CardTitle>{title}</CardTitle>
      <CardValue>{value}</CardValue>
    </CardContent>
    <CardIcon src={icon} alt={`${title} icon`} />
  </CardWrapper>
)

const InfoCards: React.FC<InfoCardsProps> = ({ cards }) => {
  return (
    <InfoCardsWrapper>
      {cards.map((card, index) => (
        <InfoCard key={index} {...card} />
      ))}
    </InfoCardsWrapper>
  )
}

const InfoCardsWrapper = styled('section', {
  display: 'flex',
  gap: '$lg',
  marginTop: '47px',
  '@media (max-width: 991px)': {
    flexWrap: 'wrap',
    marginTop: '40px',
  },
})

const CardWrapper = styled('div', {
  borderRadius: '14px',
  backgroundColor: '$background',
  boxShadow: '6px 6px 54px rgba(0, 0, 0, 0.05)',
  display: 'flex',
  alignItems: 'start',
  justifyContent: 'space-between',
  width: '25%',
  padding: '12px 16px 46px',
  '@media (max-width: 991px)': {
    width: '100%',
    marginTop: '30px',
  },
})

const CardContent = styled('div', {
  display: 'flex',
  flexDirection: 'column',
})

const CardTitle = styled('h2', {
  fontSize: '16px',
  fontWeight: 600,
  color: '$textPrimary',
})

const CardValue = styled('p', {
  fontSize: '28px',
  fontWeight: 700,
  letterSpacing: '1px',
  color: '$textPrimary',
  marginTop: '30px',
})

const CardIcon = styled('img', {
  width: '60px',
  height: '60px',
  objectFit: 'contain',
})

export default InfoCards
