import React from 'react'
import { styled } from '@/styles'

const BackgroundImage: React.FC = () => {
  return (
    <StyledBackgroundImage
      loading="lazy"
      src="/images/backgroundLoginImage.png"
      alt="Background"
    />
  )
}

const StyledBackgroundImage = styled('img', {
  position: 'absolute',
  inset: 0,
  width: '100vw',
  height: '100vh',
  objectFit: 'cover',
  objectPosition: 'center',
})

export default BackgroundImage
