import React from 'react'
import { styled } from '@/styles'

interface BackgroundImageProps {
  src: string
  alt?: string
}

const BackgroundImage: React.FC<BackgroundImageProps> = ({ src, alt = "Background" }) => {
  return (
    <StyledBackgroundImage
      loading="lazy"
      src={src}
      alt={alt}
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
