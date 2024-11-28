import React from 'react';
import { styled } from '@/styles';

interface OverFlowTextViewProps {
  value: string;
}

const Container = styled('div', {
  display: 'flex',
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
        maxWidth: '150px',
        border: '1px solid $borderColor',
        borderRadius: '$md',
        cursor: 'text',
        '&::-webkit-scrollbar': {
          display: 'none',
        },
        msOverflowStyle: 'none',
        scrollbarWidth: 'none',
      },
    },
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

const OverFlowTextView: React.FC<OverFlowTextViewProps> = ({ value }) => {
  const isLongText = /\S{37,}/.test(value);

  return (
    <Container isScrollable={isLongText}>
      {isLongText ? (
        <ScrollableContent>{value}</ScrollableContent>
      ) : (
        value
      )}
    </Container>
  );
};

export default OverFlowTextView;
