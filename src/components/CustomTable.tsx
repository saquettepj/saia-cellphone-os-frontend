import { styled } from '@/styles';
import React from 'react';

interface CustomTableProps {}

const CustomTable: React.FC<CustomTableProps> = () => {
  const orders = [
    { number: '1003', id: '345345', clientId: 'data', products: '423', status: 'No', paymentMethod: 'Credit Card' },
  ];

  return (
    <TableWrapper>
      <TableHeader>
        <Title>Orders</Title>
        <SearchBar>
          <SearchIcon src="https://cdn.builder.io/api/v1/image/assets/4a0654fcd11343dfb8001fa4976ddb00/2262e46582a24e82638a2aab6e1e4468162af0eb8934d4ed4792ecad039be940?apiKey=4a0654fcd11343dfb8001fa4976ddb00&" alt="Search icon" />
          <SearchInput type="text" placeholder="Search" aria-label="Search orders" />
        </SearchBar>
      </TableHeader>
      <Table>
        <TableHead>
          <tr>
            <TableHeaderCell>Number</TableHeaderCell>
            <TableHeaderCell>ID</TableHeaderCell>
            <TableHeaderCell>Client ID</TableHeaderCell>
            <TableHeaderCell>Products</TableHeaderCell>
            <TableHeaderCell>Status</TableHeaderCell>
            <TableHeaderCell>Payment Method</TableHeaderCell>
          </tr>
        </TableHead>
        <TableBody>
          {orders.map((order, index) => (
            <tr key={index}>
              <TableCell>{order.number}</TableCell>
              <TableCell>{order.id}</TableCell>
              <TableCell>{order.clientId}</TableCell>
              <TableCell>{order.products}</TableCell>
              <TableCell>{order.status}</TableCell>
              <TableCell>{order.paymentMethod}</TableCell>
            </tr>
          ))}
        </TableBody>
      </Table>
    </TableWrapper>
  );
};

const TableWrapper = styled('section', {
  borderRadius: '14px',
  backgroundColor: '$background',
  boxShadow: '6px 6px 54px rgba(0, 0, 0, 0.05)',
  marginTop: '44px',
  padding: '26px 32px',
  '@media (max-width: 991px)': {
    marginTop: '40px',
    padding: '20px',
  },
});

const TableHeader = styled('div', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '24px',
});

const Title = styled('h2', {
  fontSize: '24px',
  fontWeight: 700,
  color: '$textPrimary',
});

const SearchBar = styled('div', {
  display: 'flex',
  alignItems: 'center',
  backgroundColor: '$subtleBackground',
  borderRadius: '19px',
  padding: '10px 17px',
  border: '1px solid $borderColor',
});

const SearchIcon = styled('img', {
  width: '15px',
  height: '15px',
  marginRight: '13px',
});

const SearchInput = styled('input', {
  background: 'none',
  outlineStyle: 'none',
  border: 'none',
  fontSize: '14px',
  color: '$textPrimary',
  '&::placeholder': {
    color: '$textPrimary',
  },
});

const Table = styled('table', {
  width: '100%',
  borderCollapse: 'separate',
  borderSpacing: '0 8px',
});

const TableHead = styled('thead', {
  backgroundColor: '$subtleBackground',
});

const TableHeaderCell = styled('th', {
  padding: '17px 24px',
  fontSize: '14px',
  fontWeight: 700,
  color: '$textPrimary',
  textAlign: 'left',
  '&:first-child': {
    borderTopLeftRadius: '12px',
    borderBottomLeftRadius: '12px',
  },
  '&:last-child': {
    borderTopRightRadius: '12px',
    borderBottomRightRadius: '12px',
  },
});

const TableBody = styled('tbody', {});

const TableCell = styled('td', {
  padding: '17px 24px',
  fontSize: '14px',
  fontWeight: 600,
  color: '$textPrimary',
});

export default CustomTable;
