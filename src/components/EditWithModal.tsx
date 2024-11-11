import React, { useState } from 'react';
import { styled } from '@/styles';

interface EditWithModalProps {
  editModalContent: (data: { [key: string]: any }, closeModal: () => void) => React.ReactNode;
  data: { [key: string]: any };
}

const EditWithModal: React.FC<EditWithModalProps> = ({ editModalContent, data }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <ButtonImage src={'/images/edit.png'} alt="Edit" onClick={openModal} />
      {isModalOpen && editModalContent(data, closeModal)}
    </>
  );
};

const ButtonImage = styled('img', {
  cursor: 'pointer',
  width: '32px',
  height: '32px',
});

export default EditWithModal;
