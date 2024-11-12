import React, { useState } from 'react';
import { styled } from '@/styles';

interface EditWithModalProps {
  editModalContent: (data: { [key: string]: any }, closeModal: () => void) => React.ReactNode;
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
        <ButtonImage src={'/images/edit.png'} alt="Edit" />
      </ButtonWrapper>
      {isModalOpen && editModalContent(data, closeModal)}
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
});

const ButtonImage = styled('img', {
  width: '32px',
  height: '32px',
});

export default EditWithModal;
