import { styled } from '@/styles';
import { animations } from '@/styles/animations';
import React from 'react';

interface ButtonCardProps {
  title: string;
  icon: string;
  onClick: () => void;
  isActive?: boolean
}

interface ButtonCardsProps {
  cards: ButtonCardProps[];
}

const ButtonCard: React.FC<ButtonCardProps> = ({ title, icon, onClick, isActive }) => {
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onClick();
  };

  return (
    <CardWrapper
      isActive={isActive}
      onMouseDown={handleMouseDown}
    >
      <CardContent>
        <CardTitle>{title}</CardTitle>
      </CardContent>
      <CardIcon src={icon} alt={`${title} icon`} />
    </CardWrapper>
  );
};

const ButtonCards: React.FC<ButtonCardsProps> = ({ cards }) => (
  <ButtonCardsWrapper>
    {cards.map((card, index) => (
      <ButtonCard key={index} {...card} />
    ))}
  </ButtonCardsWrapper>
);

const ButtonCardsWrapper = styled('section', {
  display: 'flex',
  gap: '$lg',
  marginTop: '$xl',

  '@lg': {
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
  padding: '$lg $lg $xl $lg',
  cursor: 'pointer',
  opacity: 0.4,
  '&:hover': {
    animation: `${animations.minScaleUp} 0.1s ease-in-out forwards`,
    '@lg': {
      animation: `${animations.microScaleUp} 0.1s ease-in-out forwards`,
    },
  },
  variants: {
    isActive: {
      true: {
        opacity: 1,
        animation: `${animations.minScaleUp} 0.1s ease-in-out forwards`,
        '@lg': {
          animation: `${animations.microScaleUp} 0.1s ease-in-out forwards`,
        },
      },
      false: {
        opacity: 0.4,
      },
    },
  },

  '@lg': {
    width: '100%',
    padding: '$sm $lg $sm $lg',
  },
});

const CardContent = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  '@lg': {
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    alignSelf: 'center',
  },
});

const CardTitle = styled('h2', {
  paddingRight: '$sm',
  fontSize: '$md',
  marginTop: '$md',
  fontWeight: 600,
  color: '$textPrimary',
  '@lg': {
    padding: '0',
    marginTop: '0',
    fontSize: '$sm',
  },
});

const CardIcon = styled('img', {
  width: '60px',
  height: '60px',
  objectFit: 'contain',
  marginLeft: '$sm',
  '@lg': {
    marginTop: '0',
    height: '30px',
    alignSelf: 'center',
    marginLeft: '0'
  },
});

export default ButtonCards;
