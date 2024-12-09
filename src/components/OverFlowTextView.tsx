import React from 'react';
import { styled } from '@/styles';

interface OverFlowTextViewProps {
  value: string;
  maxLength: number;
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const Container = styled('div', {
  display: 'flex',
  width: '100%',
  fontSize: '$md',
  fontWeight: 600,
  color: '$textPrimary',
  alignContent: 'center',
  variants: {
    isScrollable: {
      true: {
        padding: '$xs',
        whiteSpace: 'normal',
        overflowX: 'auto',
        textOverflow: 'clip',
        border: '1px solid $borderColor',
        borderRadius: '$md',
        cursor: 'text',
        '&::-webkit-scrollbar': {
          display: 'none',
        },
        msOverflowStyle: 'none',
        scrollbarWidth: 'none',
      },
      false: {
        justifyContent: 'center'
      }
    },
    size: {
      sm: {
        maxWidth: '150px',
      },
      md: {
        maxWidth: '250px'
      },
      lg: {
        maxWidth: '350px'
      },
      xl: {
        maxWidth: '450px'
      },
    }
  },
});

const ScrollableContent = styled('div', {
  display: 'inline-block',
  whiteSpace: 'nowrap',
  overflowX: 'auto',
  maxWidth: '100%',
  padding: '$xs',
  '&::-webkit-scrollbar': {
    display: 'none',
  },
  msOverflowStyle: 'none',
  scrollbarWidth: 'none',
});

const OverFlowTextView: React.FC<OverFlowTextViewProps> = ({ value, maxLength, size = 'sm' }) => {
  const isLongText = maxLength ? new RegExp(`\\S{${maxLength},}`).test(value) : false;

  return (
    <Container isScrollable={isLongText} size={isLongText ? size: undefined}>
      {isLongText ? (
        <ScrollableContent>{value}</ScrollableContent>
      ) : (
        value
      )}
    </Container>
  );
};

export default OverFlowTextView;
