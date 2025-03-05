import React, { useEffect, useRef, useState } from 'react';
import { styled } from '@/styles';
import Loading from '@/components/Loading';
import FormContainer from './FormContainer';

interface VideoLoopProps {
  src: string;
  altText?: string;
}

const VideoLoop: React.FC<VideoLoopProps> = ({ src, altText = 'Video content' }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const handleMouseEnter = () => {
    videoRef.current?.play();
  };

  const handleMouseLeave = () => {
    videoRef.current?.pause();
  };

  const handleVideoLoaded = () => {
    setIsLoaded(true);
  };

  const handleVideoClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    setIsModalOpen(true);
    setTimeout(() => {
      modalVideoRef.current?.play();
    }, 300);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    modalVideoRef.current?.pause();
  };

  return (
    <VideoWrapper>
      {isModalOpen && (
        <FormContainer title={''} description=' ' isModal hasContentFade closeModal={closeModal}>
          <ModalVideo ref={modalVideoRef} loop muted playsInline controls>
            <source src={src} type="video/mp4" />
          </ModalVideo>
        </FormContainer>
      )}
      {!isLoaded && <Loading isLoading={!isLoaded} size="md" />}
      <StyledVideo
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onCanPlayThrough={handleVideoLoaded}
        onMouseDown={isMobile ? e => handleVideoClick(e) : () => {}}
        style={{ display: isLoaded ? 'unset' : 'none' }}
      >
        <source src={src} type="video/mp4" />
        {altText}
      </StyledVideo>
    </VideoWrapper>
  );
};

const VideoWrapper = styled('div', {
  display: 'flex',
  position: 'relative',
  alignContent: 'center',
  justifyItems: 'center',
  width: '100%',
  minHeight: '300px',
  justifyContent: 'center',
  alignItems: 'center',
});

const StyledVideo = styled('video', {
  display: 'flex',
  maxWidth: '100%',
  objectFit: 'cover',
  borderRadius: '$md',
  cursor: 'pointer',
  transition: 'opacity 0.3s ease-in-out',
});

const ModalVideo = styled('video', {
  width: '100%',
  maxHeight: '80vh',
  borderRadius: '$md',
  outline: 'none',
});

export default VideoLoop;
