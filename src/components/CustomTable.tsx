import React, { useState, useEffect } from 'react';
import { styled } from '@/styles';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { translate } from '@/i18n/translate';
import { formatDateToVisualizeOnInputs } from '@/utils/formatDateToISO';
import { animations } from '@/styles/animations';
import EditWithModal from './EditWithModal';

interface ColorConfigItem {
  columnName: string;
  colors: {
    red?: string;
    yellow?: string;
    green?: string;
  };
}

interface CustomTableProps {
  title?: string;
  columns: string[];
  data: Array<{ [key: string]: any }>;
  colorConfig?: ColorConfigItem[]; 
  onRowClick?: (rowData: { [key: string]: any }) => void;
  hiddenWithNoData?: boolean;
  collapseItemsQuantity?: number;
  editModalContent?: (data: { [key: string]: any }, closeModal: () => void) => React.ReactNode
}

const CustomTable: React.FC<CustomTableProps> = ({
  title,
  columns,
  data,
  colorConfig = [],
  onRowClick,
  hiddenWithNoData = false,
  collapseItemsQuantity,
  editModalContent,
}) => {
  const [isTableVisible, setIsTableVisible] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (hiddenWithNoData) {
      setIsTableVisible(data.length > 0);
    }
  }, [data, hiddenWithNoData]);

  const getColorVariant = (column: string, value: string) => {
    const configItem = colorConfig.find((config) => config.columnName === column);
  
    if (configItem) {
      const referenceDate = new Date();
      referenceDate.setDate(referenceDate.getDate() - 30); 
  
      if (typeof value === 'string') {
        const normalizedValue = value.includes('/') ? formatDateToVisualizeOnInputs(value) : value;
        const dateValue = new Date(normalizedValue);
  
        if (configItem.colors.green === 'dateBefore' && dateValue < referenceDate) {
          return 'green';
        }
        if (configItem.colors.red === 'dateAfter' && dateValue > referenceDate) {
          return 'red';
        }
        if (configItem.colors.green === 'dateAfter' && dateValue > referenceDate) {
          return 'green';
        }
        if (configItem.colors.red === 'dateBefore' && dateValue < referenceDate) {
          return 'red';
        }
  
        if (configItem.colors.green === value) return 'green';
        if (configItem.colors.red === value) return 'red';
        if (configItem.colors.yellow === value) return 'yellow';
      }
    }
  
    return 'default';
  };

  const filteredData = data.filter((row) =>
    Object.values(row).some((value) =>
      value.toString().toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const displayData = collapseItemsQuantity && !isExpanded
    ? filteredData.slice(0, collapseItemsQuantity)
    : filteredData;

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  if (!isTableVisible) return null;

  return (
    <TableWrapper isVisible={isTableVisible}>
      <TableHeader hasTitle={!!title}>
        {title && <Title>{title}</Title>}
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
            <TableHeaderCell/>
          </tr>
        </TableHead>
        <TableBody>
          {displayData.map((row, rowIndex) => (
            <TableRow
              key={rowIndex}
              onClick={() => onRowClick && onRowClick(row)}
              clickable={!!onRowClick}
              isVisible={isTableVisible}
            >
              {Object.keys(row).map((key, colIndex) => (
                <TableCell key={colIndex}>
                  <StatusContainer variant={getColorVariant(columns[colIndex], row[key])}>
                    {row[key]}
                  </StatusContainer>
                </TableCell>
              ))}
              <TableCell>
                {!!editModalContent && (<EditWithModal editModalContent={editModalContent} data={row}/>)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {!!collapseItemsQuantity && (collapseItemsQuantity < filteredData.length) && (
        <ExpandButton onClick={toggleExpand}>
          <ExpandIcon isExpanded={isExpanded} src={'/images/collapseArrow.png'} alt="Expand/Collapse icon" />
        </ExpandButton>
      )}
    </TableWrapper>
  );
};

const TableWrapper = styled('section', {
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: '$light',
  marginTop: '$xxl',
  padding: '$xl $lg $xxl $xl',
  opacity: 1,
  transition: 'opacity 0.4s ease-in-out, transform 0.4s ease-in-out',
  variants: {
    isVisible: {
      true: { animation: `${animations.fadeInDown} 0.4s ease-in-out forwards` },
    },
  },
});

const TableHeader = styled('div', {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '$lg',
  variants: {
    hasTitle: {
      true: {
        justifyContent: 'space-between',
      },
      false: {
        justifyContent: 'flex-start',
      },
    },
  },
});

const Title = styled('h2', {
  fontSize: '$xl',
  fontWeight: 700,
  color: '$textPrimary',
});

const SearchBar = styled('div', {
  display: 'flex',
  alignItems: 'center',
  backgroundColor: '$subtleBackground',
  borderRadius: '$lg',
  padding: '$sm $md',
  border: '1px solid $borderColor',
  variants: {
    hasTitle: {
      true: {
        marginLeft: 'auto',
      },
    },
  },
});

const SearchIcon = styled('img', {
  width: '15px',
  height: '15px',
  marginRight: '$sm',
});

const SearchInput = styled('input', {
  background: 'none',
  outlineStyle: 'none',
  border: 'none',
  fontSize: '$md',
  color: '$textPrimary',
  '&::placeholder': {
    color: '$mutedText',
  },
});

const Table = styled('table', {
  width: '100%',
  borderCollapse: 'separate',
  borderSpacing: '0 10px',
});

const TableHead = styled('thead', {
  backgroundColor: '$subtleBackground',
});

const TableHeaderCell = styled('th', {
  padding: '$md $lg',
  fontSize: '$md',
  fontWeight: 700,
  color: '$textPrimary',
  textAlign: 'left',
  '&:first-child': {
    borderTopLeftRadius: '$md',
    borderBottomLeftRadius: '$md',
  },
  '&:last-child': {
    borderTopRightRadius: '$md',
    borderBottomRightRadius: '$md',
  },
});

const TableBody = styled('tbody', {});

const TableRow = styled('tr', {
  '&:hover': {
    backgroundColor: '$subtleBackground',
  },
  variants: {
    clickable: {
      true: {
        cursor: 'pointer',
      },
      false: {
        cursor: 'default',
      },
    },
    isVisible: {
      true: { animation: `${animations.fadeInDown} 0.4s ease-in-out forwards` },
    },
  },
});

const TableCell = styled('td', {
  padding: '$md $lg',
  fontSize: '$lg',
  fontWeight: 600,
  color: '$textPrimary',
});

const StatusContainer = styled('span', {
  display: 'inline-block',
  padding: '$sm',
  borderRadius: '$lg',
  fontWeight: 600,
  fontSize: '$sm',
  color: '$background',
  variants: {
    variant: {
      red: {
        backgroundColor: '$tableRed',
      },
      yellow: {
        backgroundColor: '$tableYellow',
        color: '$textPrimary',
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

const ExpandButton = styled('button', {
  position: 'absolute',
  right: '$xxl',
  bottom: '$xs',
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
});

const ExpandIcon = styled('img', {
  width: '40px',
  height: '40px',
  variants: {
    isExpanded: {
      true: {
        transform: 'rotate(180deg)'
      },
    },
  },
});

export default CustomTable;
