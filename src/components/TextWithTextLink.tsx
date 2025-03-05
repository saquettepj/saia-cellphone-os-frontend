import React from 'react'
import { styled } from '@/styles'

interface TextWithTextLinkProps {
  label: string
  linkText: string
  linkTextOnClick: () => void
}

const TextWithTextLink: React.FC<TextWithTextLinkProps> = ({ label, linkText, linkTextOnClick }) => {
  return (
    <Container>
      <Text>{label}</Text>
      <Link onClick={linkTextOnClick}>{linkText}</Link>
    </Container>
  )
}

const Container = styled('div', {
  alignSelf: 'center',
  display: 'flex',
  marginTop: '$md',
  width: '418px',
  maxWidth: '100%',
  gap: '$xs',
  textAlign: 'right',
  letterSpacing: '-0.06px',
  fontSize: '$lg',
  fontFamily: '$primary',
})

const Text = styled('span', {
  color: '$textPrimary',
  fontFamily: '$primary',
  fontWeight: 600,
  flexGrow: 1,
  fontSize: '$md',

  '@media (max-width: 768px)': {
    fontSize: '$sm',
  },
})

const Link = styled('a', {
  color: '$linkColor',
  fontFamily: '$primary',
  textAlign: 'center',
  fontWeight: 700,
  flexGrow: 1,
  cursor: 'pointer',
  fontSize: '$md',

  '@media (max-width: 768px)': {
    fontSize: '$sm',
  },
})

export default TextWithTextLink
