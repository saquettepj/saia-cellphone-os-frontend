import React, { useState } from 'react';
import { styled } from '@/styles';
import { animations } from '@/styles/animations';

interface EditWithModalProps {
  editModalContent: (closeModal: () => void, data?: { [key: string]: any }) => React.ReactNode;
  data: { [key: string]: any };
}

const EditWithModal: React.FC<EditWithModalProps> = ({ editModalContent, data }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (event: React.MouseEvent) => {
    event.stopPropagation();
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <ButtonWrapper onMouseDown={openModal}>
        <ButtonImage src={'/images/editIcon.png'} alt="Edit" />
      </ButtonWrapper>
      {isModalOpen && editModalContent(closeModal, data)}
    </>
  );
};

const ButtonWrapper = styled('div', {
  display: 'flex',
  justifyContent: 'center',
  borderRadius: '$rounded',
  width: '50px',
  height: '50px',
  alignItems: 'center',
  cursor: 'pointer',
  pointerEvents: 'all',
  '&:hover img': {
    animation: `${animations.scaleUp} 0.3s forwards`,
  },
  '&:not(:hover) img': {
    animation: `${animations.scaleDown} 0.3s forwards`,
  },
});

const ButtonImage = styled('img', {
  width: '32px',
  height: '32px',
});

export default EditWithModal;
