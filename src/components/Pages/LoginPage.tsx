import React from 'react'
import { styled } from '@/styles'
import BackgroundImage from '../BackgroundImage'
import LoginForm from '../LoginForm'

const LoginPage: React.FC = () => {
  return (
    <LoginContainer>
      <MainBackground>
        <ContentWrapper>
          <BackgroundImage src='/images/backgroundLoginImage.png'/>
          <LoginForm />
        </ContentWrapper>
      </MainBackground>
    </LoginContainer>
  )
}

const LoginContainer = styled('main', {
  backgroundColor: '$background',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
})

const MainBackground = styled('div', {
  backgroundColor: '$primaryColor',
  display: 'flex',
  width: '100vw',
  height: '100vh',
  flexDirection: 'column',
  '@media (max-width: 991px)': {
    maxWidth: '100%',
  },
})

const ContentWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  minHeight: '1070px',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '$xxl $xl',
  '@media (max-width: 991px)': {
    maxWidth: '100%',
    padding: '$lg $sm',
  },
})

export default LoginPage
