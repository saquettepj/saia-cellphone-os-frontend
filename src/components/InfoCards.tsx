import { styled } from '@/styles';
import { animations } from '@/styles/animations';
import React from 'react';

interface InfoCardProps {
  title: string;
  value: number;
  icon: string;
}

interface InfoCardsProps {
  cards: InfoCardProps[];
}

const InfoCard: React.FC<InfoCardProps> = ({ title, value, icon }) => (
  <CardWrapper>
    <CardContent>
      <CardTitle>{title}</CardTitle>
      <CardValue>{value}</CardValue>
    </CardContent>
    <CardIcon src={icon} alt={`${title} icon`} />
  </CardWrapper>
);

const InfoCards: React.FC<InfoCardsProps> = ({ cards }) => {
  return (
    <InfoCardsWrapper>
      {cards.map((card, index) => (
        <InfoCard key={index} {...card} />
      ))}
    </InfoCardsWrapper>
  );
};

const InfoCardsWrapper = styled('section', {
  display: 'flex',
  gap: '$lg',
  marginTop: '$md',

  '@media (max-width: 768px)': {
    flexDirection: 'column',
  },
});

const CardWrapper = styled('div', {
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: '$light',
  display: 'flex',
  alignItems: 'start',
  justifyContent: 'space-between',
  width: '25%',
  padding: '$lg $lg $xxl $lg',
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards`,
  '@media (max-width: 1300px)': {
    flexDirection: 'column',
  },

  '@media (max-width: 768px)': {
    width: '100%',
    padding: '$md $md $lg $md',
  },
});

const CardContent = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  '@media (max-width: 1300px)': {
    alignItems: 'center',
    justifyContent: 'center',
    justifyItems: 'center',
    textAlign: 'center',
    alignSelf: 'center'
  },
});

const CardTitle = styled('h2', {
  paddingRight: '$sm',
  fontSize: '$md',
  fontWeight: 600,
  color: '$textPrimary',
});

const CardValue = styled('span', {
  fontSize: '$xxl',
  fontWeight: 700,
  letterSpacing: '1px',
  color: '$textPrimary',
  marginTop: '$lg',

  '@media (max-width: 768px)': {
    fontSize: '$xl',
  },
});

const CardIcon = styled('img', {
  width: '60px',
  height: '60px',
  objectFit: 'contain',
  '@media (max-width: 1300px)': {
    marginTop: '$sm',
    width: '30px',
    height: '30px',
    alignSelf: 'center'
  },

  '@media (max-width: 768px)': {
    display: 'none',
  },
});

export default InfoCards;
