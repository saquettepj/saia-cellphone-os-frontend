import React, { useState, useEffect } from 'react';
import { styled } from '@/styles';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { translate } from '@/i18n/translate';
import { animations } from '@/styles/animations';

interface ColorConfigItem {
  columnName: string;
  colors: {
    red?: string;
    yellow?: string;
    green?: string;
  };
}

interface CustomTableProps {
  title: string;
  columns: string[];
  data: Array<{ [key: string]: any }>;
  colorConfig?: ColorConfigItem[];
  onRowClick?: (rowData: { [key: string]: any }) => void;
  hiddenWithNoData?: boolean;
}

const CustomTable: React.FC<CustomTableProps> = ({
  title,
  columns,
  data,
  colorConfig = [],
  onRowClick,
  hiddenWithNoData = false,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (hiddenWithNoData) {
      if (data.length > 0) {
        setIsVisible(true);
      } else {
        setIsVisible(false); 
      }
    }
  }, [data, hiddenWithNoData]);

  const [searchQuery, setSearchQuery] = useState('');

  const getColorVariant = (column: string, value: string) => {
    const configItem = colorConfig.find((config) => config.columnName === column);
    if (configItem) {
      if (configItem.colors.red === value) return 'red';
      if (configItem.colors.yellow === value) return 'yellow';
      if (configItem.colors.green === value) return 'green';
    }
    return 'default';
  };

  const filteredData = data.filter((row) =>
    Object.values(row).some((value) =>
      value.toString().toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  if (isVisible) return (
    <TableWrapper className={isVisible ? 'fade-in' : 'fade-out'}>
      <TableHeader>
        <Title>{title}</Title>
        <SearchBar>
          <SearchIcon src="/images/searchIcon.png" alt="Search icon" />
          <SearchInput
            type="text"
            placeholder={translate(TranslationKeysEnum.SEARCH_PLACEHOLDER)}
            aria-label="Search orders"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </SearchBar>
      </TableHeader>
      <Table>
        <TableHead>
          <tr>
            {columns.map((column, index) => (
              <TableHeaderCell key={index}>{column}</TableHeaderCell>
            ))}
          </tr>
        </TableHead>
        <TableBody>
          {filteredData.map((row, rowIndex) => (
            <TableRow key={rowIndex} onClick={() => onRowClick && onRowClick(row)}>
              {Object.keys(row).map((key, colIndex) => (
                <TableCell key={colIndex}>
                  <StatusContainer variant={getColorVariant(columns[colIndex], row[key])}>
                    {row[key]}
                  </StatusContainer>
                </TableCell>
              ))}
            </TableRow>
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
  marginTop: '$xxl',
  padding: '26px 32px',
  opacity: 1, // Visível por padrão
  transition: 'opacity 0.4s ease-in-out, transform 0.4s ease-in-out',
  variants: {
    visible: {
      true: { opacity: 1, transform: 'translateY(0)' },
      false: { opacity: 0, transform: 'translateY(-20px)' },
    },
  },
  '&.fade-in': {
    animation: `${animations.fadeInDown} 0.4s ease-in-out forwards`,
  },
  '&.fade-out': {
    animation: `${animations.fadeOutUp} 0.4s ease-in-out forwards`,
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

const TableRow = styled('tr', {
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: '$subtleBackground',
  },
});

const TableCell = styled('td', {
  padding: '17px 24px',
  fontSize: '14px',
  fontWeight: 600,
  color: '$textPrimary',
});

const StatusContainer = styled('span', {
  display: 'inline-block',
  padding: '4px 10px',
  borderRadius: '12px',
  fontWeight: 600,
  fontSize: '14px',
  color: '$background',
  variants: {
    variant: {
      red: {
        backgroundColor: '$tableRed',
      },
      yellow: {
        backgroundColor: '$tableYellow',
      },
      green: {
        backgroundColor: '$tableGreen',
      },
      default: {
        backgroundColor: 'transparent',
        color: '$textPrimary',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export default CustomTable;
