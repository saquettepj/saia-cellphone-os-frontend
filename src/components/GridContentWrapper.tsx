import { styled } from '@/styles';

interface GridContentWrapperProps {
  columnQuantity?: number;
  children: React.ReactNode;
}

const GridContentWrapper: React.FC<GridContentWrapperProps> = ({ columnQuantity = 1, children }) => {
  return (
    <StyledGridContentWrapper
      style={{
        gridTemplateColumns: `repeat(${columnQuantity}, 1fr)`,
      }}
    >
      {children}
    </StyledGridContentWrapper>
  );
};

const StyledGridContentWrapper = styled('div', {
  display: 'grid',
  width: '100%',
  height: 'fit-content',
  alignItems: 'start',
  position: 'relative',
  gap: '0 $md',
});

export default GridContentWrapper;
