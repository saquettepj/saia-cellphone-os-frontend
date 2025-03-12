import React from 'react'
import { styled } from '@/styles'

interface ErrorTextProps {
  text: string
}

const ErrorText: React.FC<ErrorTextProps> = ({ text }) => {
  return <StyledErrorText>{text}</StyledErrorText>
}

const StyledErrorText = styled('span', {
  fontWeight: 'bold',
  color: '$error',
  fontSize: '$sm',
  marginTop: '4px',
  fontFamily: '$primary',
  textAlign: 'start'
})

export default ErrorText
