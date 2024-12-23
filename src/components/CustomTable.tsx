import React, { useState, useEffect } from 'react';
import { styled } from '@/styles';
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum';
import { ILocale, translate } from '@/i18n/translate';
import { formatDateToVisualizeOnInputs } from '@/utils/formatDateToISO';
import { animations } from '@/styles/animations';
import EditWithModal from './EditWithModal';
import DeleteWithModal from './DeleteWithModal';
import { optionalTranslate } from '@/i18n/optionalTranslate';
import { useLocale } from './Contexts/LocaleContext';
import OverFlowTextView from './OverFlowTextView';
import CustomIconWithModal from './CustomIconWithModal';

interface ColorConfigItem {
  columnName: string;
  colors: {
    red?: string;
    yellow?: string;
    green?: string;
  };
}

interface MaskConfigItem {
  columnName: string;
  mask: string;
}

interface CurrencyConfigItem {
  columnName: string;
}

interface CustomTableProps {
  title?: string;
  columns: string[];
  data: Array<{ [key: string]: any }>;
  colorConfig?: ColorConfigItem[];
  maskConfig?: MaskConfigItem[];
  currencyConfig?: CurrencyConfigItem[];
  hasTranslation?: boolean;
  sortBy?: string;
  onRowClick?: (rowData: { [key: string]: any }) => void;
  hiddenWithNoData?: boolean;
  showTable?: boolean
  collapseItemsQuantity?: number;
  customModalContent?: (closeModal: () => void, data?: { [key: string]: any }) => React.ReactNode
  editModalContent?: (closeModal: () => void, data?: { [key: string]: any }) => React.ReactNode
  deleteModalContent?: (closeModal: () => void, data?: { [key: string]: any }) => React.ReactNode
  addRowContent?: (closeModal: () => void) => React.ReactNode
}

const CustomTable: React.FC<CustomTableProps> = ({
  title,
  columns,
  data,
  colorConfig = [],
  maskConfig = [],
  currencyConfig = [],
  hasTranslation = false,
  sortBy,
  onRowClick,
  hiddenWithNoData = false,
  showTable = true,
  collapseItemsQuantity,
  customModalContent,
  editModalContent,
  deleteModalContent,
  addRowContent,
}) => {
  const { locale } = useLocale();
  const [isTableVisible, setIsTableVisible] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateRowModalOpen, setIsCreateRowModalOpen] = useState(false);

  const openCreateRowModal = (event: React.MouseEvent) => {
    event.stopPropagation();
    setIsCreateRowModalOpen(true);
  };

  const closeCreateRowModal = () => setIsCreateRowModalOpen(false);

  useEffect(() => {
    setIsTableVisible(showTable)

    if (hiddenWithNoData) {
      setIsTableVisible(data.length > 0);
      return
    }
  }, [data, hiddenWithNoData, showTable]);

  const getColorVariant = (column: string, value: string) => {
    const configItem = colorConfig.find((config) => config.columnName === column);
  
    if (configItem) {
      const referenceDate = new Date();
      referenceDate.setDate(referenceDate.getDate() - 30); 
  
      if (typeof value === 'string') {
        const normalizedValue = value.includes('/') ? formatDateToVisualizeOnInputs(locale, value) : value;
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

  const getFormattedValue = (
    value: string | number,
    locale: ILocale,
    hasTranslation: boolean,
    maskConfig?: MaskConfigItem[],
    currencyConfig?: CurrencyConfigItem[],
    columnName?: string
  ): string => {
    const translatedValue = hasTranslation
      ? optionalTranslate(locale, value.toString())
      : value;
  
    const currencyItem = currencyConfig?.find((item) => item.columnName === columnName);
    if (currencyItem) {
      return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
      }).format(Number(translatedValue));
    }
  
    const maskItem = maskConfig?.find((item) => item.columnName === columnName);
    if (maskItem && value) {
      const applyMask = (value: string, mask: string): string => {
        let maskedValue = '';
        let valueIndex = 0;
  
        for (const char of mask) {
          if (char === 'x' && valueIndex < value.length) {
            maskedValue += value[valueIndex++];
          } else if (char !== 'x') {
            maskedValue += char;
          }
        }
  
        if (valueIndex < value.length) {
          maskedValue += value.slice(valueIndex);
        }
  
        return maskedValue;
      };
  
      return applyMask(String(translatedValue), maskItem.mask);
    }
  
    return String(translatedValue);
  };

  function parseDateByLocale(dateString: string): Date | null {
    const savedLocale = (localStorage.getItem("locale") as ILocale) || 'pt';
    const isoDateRegex = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z?)?$/;
    const customDateRegex = /^\d{2}\/\d{2}\/\d{2}$/;
  
    if (isoDateRegex.test(dateString)) {
      return new Date(dateString);
    } else if (customDateRegex.test(dateString)) {
      const [part1, part2, year] = dateString.split('/');
      const fullYear = `20${year}`;
      return savedLocale === 'pt'
        ? new Date(Number(fullYear), Number(part2) - 1, Number(part1))
        : new Date(Number(fullYear), Number(part1) - 1, Number(part2));
    }
    return null;
  }
  
  function sortTableData(
    data: Array<{ [key: string]: any }>,
    columns: string[],
    sortBy?: string,
    locale: 'pt' | 'en' = 'pt'
  ): Array<{ [key: string]: any }> {
    if (!sortBy) return data;
  
    const sortByIndex = columns.indexOf(sortBy);

    if (sortByIndex === -1) return data
  
    return [...data].sort((a, b) => {
      const aValue = a[Object.keys(a)[sortByIndex]];
      const bValue = b[Object.keys(b)[sortByIndex]];
  
      if (aValue === undefined || bValue === undefined) return 0;
  
      const aDate = typeof aValue === 'string' ? parseDateByLocale(aValue) : null;
      const bDate = typeof bValue === 'string' ? parseDateByLocale(bValue) : null;
  
      if (!aDate && bDate) return 1;
      if (!bDate && aDate) return -1;
      if (aDate && bDate) return bDate.getTime() - aDate.getTime();
  
      if (typeof aValue === 'string' && typeof bValue === 'string') return bValue.localeCompare(aValue);
      if (typeof aValue === 'number' && typeof bValue === 'number') return aValue - bValue;
  
      return 0;
    });
  }

  const sortedData = sortTableData(data, columns, sortBy);

  const filteredData = sortedData.filter((row) =>
    Object.values(row).some((value) => {
      const translatedValue = hasTranslation
      ? optionalTranslate(locale, value)
      : value;

      const formattedValue = translatedValue?.toString().toLowerCase();
  
      return formattedValue.includes(searchQuery.toLowerCase());
    })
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
        <TitleContainer>
            {title && <Title>{title}</Title>}
            {addRowContent && (
              <AddIcon src="/images/addIcon.png" alt="Add icon" onMouseDown={openCreateRowModal} />
            )}
          </TitleContainer>
        <SearchBar>
          <SearchIcon src="/images/searchIcon.png" alt="Search icon" />
          <SearchInput
            type="text"
            placeholder={translate(locale, TranslationKeysEnum.SEARCH_PLACEHOLDER)}
            aria-label="Search orders"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </SearchBar>
      </TableHeader>
      <Table>
        <TableHead>
          <tr>
            {columns.map((column, index) => (<TableHeaderCell key={index}>{column}</TableHeaderCell>))}
            {!!customModalContent && <TableHeaderCell isActionColumn isVisible={!!customModalContent}/>}
            {!!editModalContent && <TableHeaderCell isActionColumn isVisible={!!editModalContent}/>}
            {!!deleteModalContent && <TableHeaderCell isActionColumn isVisible={!!deleteModalContent}/>}
          </tr>
        </TableHead>
        <TableBody>
          {displayData.map((row, rowIndex) => (
            <TableRow
              key={rowIndex}
              onMouseDown={(e) => { e.stopPropagation(); onRowClick && onRowClick(row) }}
              clickable={!!onRowClick}
              isVisible={isTableVisible}
            >
              {Object.keys(row).map((key, colIndex) => colIndex < columns.length && (
                <TableCell key={colIndex}>
                  <StatusContainer variant={getColorVariant(columns[colIndex], row[key])}>
                    <OverFlowTextView value={getFormattedValue(row[key], locale, hasTranslation, maskConfig, currencyConfig, columns[colIndex])} maxLength={37}/>
                  </StatusContainer>
                </TableCell>
              ))}
              {!!customModalContent && (
                <TableCell isActionColumn>
                  <CustomIconWithModal iconPath='/images/technicalReportIcon.png' customModalContent={customModalContent} data={row}/>
                </TableCell >
              )}
              {!!editModalContent && (
                <TableCell isActionColumn>
                  <EditWithModal editModalContent={editModalContent} data={row}/>
                </TableCell >
              )}
              {!!deleteModalContent && (
                <TableCell isActionColumn>
                  <DeleteWithModal deleteModalContent={deleteModalContent} data={row}/>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {!!collapseItemsQuantity && (collapseItemsQuantity < filteredData.length) && (
        <ExpandButton onClick={toggleExpand}>
          <ExpandIcon isExpanded={isExpanded} src={'/images/collapseArrow.png'} alt="Expand/Collapse icon" />
        </ExpandButton>
      )}
      {isCreateRowModalOpen && addRowContent && addRowContent(closeCreateRowModal)}
    </TableWrapper>
  );
};

const TableWrapper = styled('section', {
  width: '100%',
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: '$light',
  marginTop: '$xxl',
  padding: '$xl $lg $xxl $xl',
  opacity: 1,
  transition: 'opacity 0.4s ease-in-out, transform 0.4s ease-in-out',
  variants: {
    isVisible: {
      true: { 
        animation: `${animations.fadeInDown} 0.4s ease-in-out forwards` 
      }
    },
  },
});

const TitleContainer = styled('div', {
  display: 'flex',
  alignItems: 'center',
});

const AddIcon = styled('img', {
  marginTop: '2px',
  width: '30px',
  height: '30px',
  marginLeft: '$sm',
  cursor: 'pointer',
  pointerEvents: 'all',
  '&:hover': {
    animation: `${animations.scaleUp} 0.3s forwards`,
  },
  '&:not(:hover)': {
    animation: `${animations.scaleDown} 0.3s forwards`,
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
  fontSize: '$xxl',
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
  variants: {
    isActionColumn: {
      true: {
        width: '60px',
        textAlign: 'right',
      },
    },
    isVisible: {
      false: {
        display: 'none'
      }
    }
  }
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
  variants: {
    isActionColumn: {
      true: {
        width: '60px', 
        textAlign: 'right',
        padding: '$sm',
      },
    },
  }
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
  width: '60px',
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
