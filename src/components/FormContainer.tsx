import React from 'react'
import { styled } from '@/styles'
import { animations } from '@/styles/animations'

interface FormContainerProps {
  title: string
  description?: string
  children: React.ReactNode
}

const FormContainer: React.FC<FormContainerProps> = ({ title, description, children }) => {
  return (
    <StyledFormContainer>
      <FormTitle>{title}</FormTitle>
      {description && <FormDescription>{description}</FormDescription>}
      {children}
    </StyledFormContainer>
  )
}

const StyledFormContainer = styled('form', {
  position: 'relative',
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: '6px 6px 54px rgba(0, 0, 0, 0.029)',
  border: '1px solid $borderColor',
  display: 'flex',
  width: '630px',
  maxWidth: '100%',
  flexDirection: 'column',
  margin: '0 0 -28px 25px',
  padding: '$xxl $xl',
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards`
})

const FormTitle = styled('h1', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  alignSelf: 'center',
  fontWeight: 700,
  fontSize: '$xl',
  fontFamily: '$primary',
})

const FormDescription = styled('p', {
  color: '$textPrimary',
  opacity: '80%',
  letterSpacing: '-0.06px',
  alignSelf: 'center',
  marginTop: '$md',
  fontWeight: 600,
  fontSize: '$lg',
  fontFamily: '$primary',
})

export default FormContainer
