import React, { useEffect, useState } from 'react'
import { styled } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import Loading from '../Loading'
import { ICompany } from '@/interfaces/ICompany'
import { useLocale } from '../Contexts/LocaleContext'
import { getCompany } from '@/http/routes/company.routes'
import { useCompany } from '../Contexts/CompanyContext'
import CustomTable from '../CustomTable'
import { generateTableData, revertSingleRow } from '@/utils/generateTableData'
import { toast } from 'react-toastify'
import { handleZodErrors } from '@/utils/handleZodErrors'
import CustomButton from '../CustomButton'
import FormContainer from '../FormContainer'
import InputField from '../InputField'
import GridContentWrapper from '../GridContentWrapper'
import { generateOptionsDataWithLabel } from '@/utils/generateOptionsDataWithLabel'
import SelectField from '../SelectField'
import { animations } from '@/styles/animations'
import { UpdateServiceValidator, UpdateServiceValidatorData } from '@/validators/UpdateServiceValidator'
import { IService } from '@/interfaces/IService'
import { OrderStatusEnum, RoleEnum, ServiceStatusEnum } from '@/i18n/enums/DataKeyEnum'
import { IUpdateService, updateService } from '@/http/routes/service.routes'
import SelectFieldEnum from '../SelectFieldEnum'
import { compareJSONObjects } from '@/utils/compareJSONObjects'

interface TechnicianDashboardContentProps {}

const TechnicianDashboardContent: React.FC<TechnicianDashboardContentProps> = () => {
  const { company } = useCompany();
  const { locale } = useLocale()

  const [isLoaded, setIsLoaded] = useState(false);
  const [companyData, setCompanyData] = useState<ICompany>();
  const [selectedEmployee, setSelectedEmployee] = useState<string>();

  const updateServiceResetObject: UpdateServiceValidatorData = {orderItemId: ''}

  const [updateServiceFormData, setUpdateServiceFormData] = useState<UpdateServiceValidatorData>(updateServiceResetObject)
  const [updateServiceFormErrors, setUpdateServiceFormErrors] = useState<{ [key in keyof UpdateServiceValidatorData]?: string }>({})

  const loadCompanyData = async () => {
    setIsLoaded(false)
    if (company?.id) {
      getCompany(company.id).then((response) => setCompanyData(response.company)).catch(() => {})
    }
    setIsLoaded(true)
  };

  useEffect(() => {
    loadCompanyData()
  }, []);


  const filteredEmployeeOptions = (companyData?.employees || []).filter(employee => employee.role === RoleEnum.TECHNICIAN)

  const employeesOptions = generateOptionsDataWithLabel(
    filteredEmployeeOptions,
    "name",
    "id"
  );

  const servicesTableColumns = [
    translate(locale, TranslationKeysEnum.ORDER_NUMBER),
    translate(locale, TranslationKeysEnum.DESCRIPTION),
    translate(locale, TranslationKeysEnum.SERVICE),
    translate(locale, TranslationKeysEnum.STATUS),
    translate(locale, TranslationKeysEnum.HAS_REPORT),
  ];

  const servicesColorConfig = [
    {
      columnName: translate(locale, TranslationKeysEnum.STATUS),
      colors: { green: ServiceStatusEnum.COMPLETED, red: ServiceStatusEnum.PENDING, yellow: ServiceStatusEnum.AWAITING_ADJUSTMENT}
    },
  ]

  const servicesColumnMapping = {
    row1: 'orderNumber',
    row2: 'description',
    row3: 'productDescription',
    row4: 'status',
    row5: 'hasReport',
    storage1: 'id',
    storage2: 'report',
    storage3: 'orderItemId'
  }

  const activeOrders = (companyData?.orders || []).filter(order => order.status !== OrderStatusEnum.CANCELED)

  const services = activeOrders.flatMap((order) => 
    order.orderItems
      .filter((item) => item.service)
      .map((item) => ({
        orderNumber: order?.number,
        description: order?.description,
        id: item?.service?.id,
        orderItemId: item?.service?.orderItemId,
        productDescription: item?.product?.description,
        employeeId: item?.service?.employeeId,
        status: item?.service?.status,
        hasReport: !!item?.service?.report,
        report: item?.service?.report,
      }))
  );

  const selectedServices = services.filter(service => service.employeeId === selectedEmployee)
  const unselectedServices = services.filter(service => service.employeeId === null)

  const servicesTableData = generateTableData(locale, (!!selectedEmployee ? selectedServices : unselectedServices), servicesColumnMapping)

  const handleUpdateServiceFormDataChange = (field: keyof UpdateServiceValidatorData) => (value: string) => {
    setUpdateServiceFormData((prevData) => ({ ...prevData, [field]: value}));
    setUpdateServiceFormErrors((prevErrors) => ({ ...prevErrors, [field]: undefined }));
  };

  const handleUpdateServiceSubmit = async (originalDataObject: Partial<IService & {orderNumber: number; productDescription: string}>, closeModal: () => void) => {
    try {
      UpdateServiceValidator.parse(updateServiceFormData)

      if (originalDataObject?.id && updateServiceFormData) {
        const entity: IUpdateService = {
          orderItemId: updateServiceFormData.orderItemId,
          status: updateServiceFormData?.status !== originalDataObject.status ? updateServiceFormData?.status : undefined,
          report: updateServiceFormData?.report !== originalDataObject.report ? updateServiceFormData?.report : undefined,
        }

        await updateService(originalDataObject?.id, entity)

        toast.success(translate(locale, TranslationKeysEnum.SERVICE_UPDATE_SUCCESS))
      }

      loadCompanyData()
      setUpdateServiceFormData(updateServiceResetObject);
      closeModal();

    } catch (err) {
      handleZodErrors<UpdateServiceValidatorData>(locale, err, setUpdateServiceFormErrors)
    }
  }

  const returnServiceEditContentModal = (closeModal: () => void, data?: { [key: string]: any }) => {
    const originalDataObject: Partial<IService & {orderNumber: number; productDescription: string; description: string}> = data ? revertSingleRow(locale, data, servicesColumnMapping) : {};

    if (compareJSONObjects(updateServiceFormData, updateServiceResetObject)) {
      setUpdateServiceFormData({
        orderItemId: originalDataObject?.orderItemId!,
        status: originalDataObject?.status || undefined,
        report: originalDataObject?.report || undefined,
      });
    }

    return (
      <FormContainer
        title={translate(locale, TranslationKeysEnum.JOB)}
        isModal
        hasContentFade
        closeModal={closeModal}
        resetDataFunction={() => {setUpdateServiceFormData(updateServiceResetObject); setUpdateServiceFormErrors({});}}
      > 
        <GridContentWrapper columnQuantity={2}>
          <InputField  
            label={translate(locale, TranslationKeysEnum.ORDER_NUMBER)}
            disabled
            type='text'
            value={originalDataObject.orderNumber || ''}
            onChange={() => {}}
          />
          <InputField  
            label={translate(locale, TranslationKeysEnum.ID)}
            disabled
            type='text'
            value={originalDataObject.id || ''}
            onChange={() => {}}
          />
        </GridContentWrapper>
        <InputField  
          label={translate(locale, TranslationKeysEnum.DESCRIPTION)}
          disabled
          isTextArea
          value={(originalDataObject.productDescription + '\n\n' + (originalDataObject.description || ''))}
          onChange={() => {}}
        />
        <SelectFieldEnum
          label={translate(locale, TranslationKeysEnum.STATUS)}
          enumObject={ServiceStatusEnum}
          value={updateServiceFormData?.status || ''}
          onChange={handleUpdateServiceFormDataChange('status')}
          error={updateServiceFormErrors.status}
        />
        <InputField  
          label={translate(locale, TranslationKeysEnum.TECHNICAL_REPORT)}
          isTextArea
          value={updateServiceFormData?.report || ''}
          onChange={handleUpdateServiceFormDataChange('report')}
          error={updateServiceFormErrors.report}
        />
        <CustomButton
          text={translate(locale, TranslationKeysEnum.UPDATE_LABEL)}
          size="max"
          variant="primary"
          onClick={() => handleUpdateServiceSubmit(originalDataObject, closeModal)}
        />
      </FormContainer>
    );
  };

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {
    return (
      <ContentArea>
        <DashboardTitle>{translate(locale, TranslationKeysEnum.JOBS_PANEL)}</DashboardTitle>
        <FilterBox>
          <FilterIcon
            src="/images/filterIcon.png"
            alt="Filter icon"
          />
          <SelectField
            placeholder={translate(locale, TranslationKeysEnum.RESPONSIBLE_TECHNICIAN)}
            clearOption
            marginOff
            showPartialValue
            options={employeesOptions}
            searchActivated
            value={selectedEmployee || ''}
            onChange={value => setSelectedEmployee((value || '').toString())}
          />
        </FilterBox>
        <CustomTable title={!!selectedEmployee ? translate(locale, TranslationKeysEnum.JOBS) : translate(locale, TranslationKeysEnum.UNASSIGNED_TECHNICAL_RESPONSIBLE_WORKS)} 
          columns={servicesTableColumns}
          colorConfig={servicesColorConfig}
          data={servicesTableData}
          sortBy={translate(locale, TranslationKeysEnum.ORDER_NUMBER)}
          descendingSort
          hasTranslation
          editModalContent={returnServiceEditContentModal}
        />
      </ContentArea>
    )
  }
}

const ContentArea = styled('div', {
  display: 'flex',
  flexDirection: 'column',

  '@media (max-width: 768px)': {
    marginRight: '$xxxl',
  },
})

const DashboardTitle = styled('h1', {
  color: '$textPrimary',
  letterSpacing: '-0.11px',
  fontFamily: '$primary',
  fontWeight: 700,
  fontSize: '$xxl',

  '@media (max-width: 768px)': {
    fontSize: '$xl',
  },
})

const FilterBox = styled('section', {
  display: 'flex',
  flexDirection: 'row',
  alignContent: 'space-between',
  gap: '$md',
  borderRadius: '$lg',
  backgroundColor: '$background',
  width: '400px',
  boxShadow: '$slim',
  marginTop: '$xxl',
  marginBottom: '-20px',
  padding: '$md $xl',
  opacity: 1,
  variants: {
    isVisible: {
      true: { 
        animation: `${animations.fadeInDown} 0.4s ease-in-out forwards` 
      }
    },
  },

  '@media (max-width: 768px)': {
    width: '400px',
    marginTop: '$xl',
  },
});

const FilterIcon = styled("img", {
  display: 'flex',
  alignSelf: 'center',
  width: "33px",
  height: "33px",
  pointerEvents: "all",

  '@media (max-width: 768px)': {
    width: "25px",
    height: "25px",
  },
});

export default TechnicianDashboardContent


