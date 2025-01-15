import React, { useRef, useState } from 'react';
import { styled } from '@/styles';
import Loading from '@/components/Loading';

interface VideoLoopProps {
  src: string;
  altText?: string;
}

const VideoLoop: React.FC<VideoLoopProps> = ({ src, altText = 'Video content' }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const handleMouseEnter = () => {
    videoRef.current?.play();
  };

  const handleMouseLeave = () => {
    videoRef.current?.pause();
  };

  const handleVideoLoaded = () => {
    setIsLoaded(true);
  };

  return (
    <VideoWrapper>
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

export default VideoLoop;
