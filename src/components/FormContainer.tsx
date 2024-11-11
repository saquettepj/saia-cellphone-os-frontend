import React, { useState } from 'react';
import { styled } from '@/styles';
import { keyframes } from '@/styles';
import ReactDOM from 'react-dom';

interface FormContainerProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  isModal?: boolean;
  closeModal?: () => void;
  resetDataFunction?: () => void;
}

const FormContainer: React.FC<FormContainerProps> = ({ title, description, children, isModal = false, closeModal, resetDataFunction }) => {
  const handlerCloseModal = () => {
    if(!!resetDataFunction) {
      resetDataFunction()
    }
    if (closeModal) {
      closeModal()
    }
  }

  const content = (
    <StyledFormContainer role="dialog" isModal={isModal} onClick={(e) => e.stopPropagation()}>
      {isModal && (
        <CloseButton onClick={handlerCloseModal}>
          <img src={'/images/cancel-red-black.png'} alt="Close" />
        </CloseButton>
      )}
      <FormTitle>{title}</FormTitle>
      {description && <FormDescription>{description}</FormDescription>}
      <ContentWrapper>{children}</ContentWrapper>
    </StyledFormContainer>
  );

  const contentWithOverlay = (
    <Overlay onClick={handlerCloseModal}>
      {content}
    </Overlay>
  )

  return isModal ? ReactDOM.createPortal(contentWithOverlay, document.body) : content;
};

const fadeInDown = keyframes({
  '0%': { opacity: 0, transform: 'translateY(-20px)' },
  '100%': { opacity: 1, transform: 'translateY(0)' },
});

const Overlay = styled('div', {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backdropFilter: 'blur(4px)',
  backgroundColor: 'rgba(0, 0, 0, 0.30)',
  zIndex: 999,
});

const StyledFormContainer = styled('form', {
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: `6px 6px 54px $shadowLight`,
  border: '1px solid $borderColor',
  width: '630px',
  maxWidth: '100%',
  maxHeight: '90vh',
  flexDirection: 'column',
  padding: '$xxl $xl',
  animation: `${fadeInDown} 0.4s ease-in-out forwards`,
  zIndex: 1000,
  overflow: 'hidden',
  variants: {
    isModal: {
      true: {
        position: 'relative',
      },
    },
  },
});

const ContentWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  overflowY: 'auto',
  width: '100%',
  alignItems: 'center',
  maxHeight: '60vh',
  paddingRight: '$sm',
});

const CloseButton = styled('button', {
  position: 'absolute',
  top: '$sm',
  right: '$sm',
  background: 'transparent',
  border: 'none',
  cursor: 'pointer',
  padding: 0,

  img: {
    width: '40px',
    height: '40px',
  },

  '&:hover': {
    opacity: 0.7,
  },
});

const FormTitle = styled('h1', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  alignSelf: 'center',
  fontWeight: 700,
  fontSize: '$xl',
  fontFamily: '$primary',
});

const FormDescription = styled('p', {
  color: '$textPrimary',
  opacity: '80%',
  letterSpacing: '-0.06px',
  alignSelf: 'center',
  marginTop: '$md',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',
});

export default FormContainer;
