import React, { useEffect, useState } from 'react';
import { styled } from '@/styles';
import { keyframes } from '@/styles';
import ReactDOM from 'react-dom';
import OverFlowTextView from './OverFlowTextView';
import { animations } from '@/styles/animations';

interface FormContainerProps {
  title: string;
  description?: string;
  children: React.ReactNode;
  isModal?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  hasContentFade?: boolean;
  closeModal?: () => void;
  goBack?: () => void;
  resetDataFunction?: () => void;
}

const FormContainer: React.FC<FormContainerProps> = ({ 
  title, 
  description, 
  children, 
  isModal = false, 
  size = "sm",
  hasContentFade = false,
  closeModal,
  goBack,
  resetDataFunction,
}) => {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handlerGoBack = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (goBack) {
      goBack()
    }
  };

  const handlerCloseModal = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (!!resetDataFunction) {
      resetDataFunction();
    }
    if (closeModal) {
      closeModal();
    }
  };

  const content = (
    <StyledFormContainer size={size} role="dialog" onMouseDown={(e) => e.stopPropagation()} onSubmit={(e) => e.preventDefault()} hasGoBack={!!goBack}>
      {!!goBack && (
        <GoBackButton onMouseDown={handlerGoBack}>
          <img src={'/images/goBackIcon.png'} alt="Go Back" />
        </GoBackButton>
      )}
      {isModal && (
        <CloseButton onMouseDown={handlerCloseModal}>
          <img src={'/images/cancelRedBlackIcon.png'} alt="Close" />
        </CloseButton>
      )}
      <FormTitle>{title}</FormTitle>
      {description && <FormDescription><OverFlowTextView value={description} maxLength={65} size='xl' fontSize={isMobile ? 'lg' : 'xl'}></OverFlowTextView></FormDescription>}
      
      <ContentFadeWrapper>
        {hasContentFade && <TopFade />}
        <ContentWrapper>{children}</ContentWrapper>
        {hasContentFade && <BottomFade />}
      </ContentFadeWrapper>
    </StyledFormContainer>
  );

  const contentWithOverlay = (
    <Overlay onMouseDown={handlerCloseModal}>
      {content}
    </Overlay>
  );

  return isModal ? ReactDOM.createPortal(contentWithOverlay, document.body) : content;
};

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
  pointerEvents: 'auto',
});

const StyledFormContainer = styled('form', {
  display: 'flex',
  fontFamily: '$primary',
  alignItems: 'center',
  position: 'relative',
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: `$light`,
  width: '630px',
  height: 'fit-content',
  minHeight: '250px',
  maxWidth: '100%',
  maxHeight: '90%',
  flexDirection: 'column',
  padding: '$xxl $xl $xl $xl',
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards`,
  zIndex: 99,
  overflow: 'hidden',
  variants: {
    size: {
      sm: {
        width: "630px",
      },
      md: {
        width: "760px",
      },
      lg: {
        width: "900px",
      },
      xl: {
        width: "1600px",
        minHeight: '450px'
      },
    },
    hasGoBack: {
      true: {
        '@media (max-width: 768px)': {
          paddingTop: '$ul',
        },
      }
    } 
  },
  pointerEvents: 'auto',

  '@media (max-width: 768px)': {
    textAlign: 'center',
  },
});

const ContentFadeWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
});

const ContentWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  overflowX: 'scroll',
  overflowY: 'auto',
  width: '100%',
  alignItems: 'center',
  maxHeight: '100%',
  paddingTop: '$sm',
  paddingRight: '$sm',
  paddingLeft: '$sm',
  paddingBottom: '$xl',
});

const GoBackButton = styled('button', {
  position: 'absolute',
  top: '$xxl',
  left: '$xxl',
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
  fontSize: '$xxl',
  fontFamily: '$primary',

  '@media (max-width: 768px)': {
    fontSize: '$xl',
  },
});

const FormDescription = styled('span', {
  display: 'flex',
  paddingLeft: '$md',
  paddingRight: '$md',
  justifySelf: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  color: '$textPrimary',
  opacity: '80%',
  letterSpacing: '-0.06px',
  marginTop: '$xxl',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',
});

const TopFade = styled('div', {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  height: '55px',
  backgroundImage: 'linear-gradient(to bottom, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0))',
  pointerEvents: 'none',
  zIndex: 1,
});

const BottomFade = styled('div', {
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: '25px',
  backgroundImage: 'linear-gradient(to top, rgba(255, 255, 255, 1), rgba(255, 255, 255, 0))',
  pointerEvents: 'none',
  zIndex: 1,
});

export default FormContainer;
