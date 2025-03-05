import React, { useEffect, useState } from 'react'
import { styled, theme } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import { getCompany } from '@/http/routes/company.routes'
import Loading from '../Loading'
import { ICompany } from '@/interfaces/ICompany'
import { animations } from '@/styles/animations'
import { useLocale } from '../Contexts/LocaleContext'
import { Chart } from "react-google-charts";
import { useCompany } from '../Contexts/CompanyContext'
import { OrderTypeEnum, PaymentMethodEnum, RoleEnum } from '@/i18n/enums/DataKeyEnum'
import SelectField from '../SelectField'
import GridContentWrapper from '../GridContentWrapper'
import InputField from '../InputField'

interface UserGraphContentProps {}

const UserGraphContent: React.FC<UserGraphContentProps> = () => {
  const { company, setCompany } = useCompany();
  const { locale } = useLocale();
  const [isLoaded, setIsLoaded] = useState(false);
  
  const [companyData, setCompanyData] = useState<ICompany>();
  const [resizeKey, setResizeKey] = useState(0);
  const [pixelRatio, setPixelRatio] = useState(window.devicePixelRatio);

  const currentYear = new Date().getFullYear();
  const [selectedProductYear, setSelectedProductYear] = useState(currentYear);
  const [selectedServiceYear, setSelectedServiceYear] = useState(currentYear);
  const [selectedRevenueYear, setSelectedRevenueYear] = useState(currentYear);
  const [selectedCostYear, setSelectedCostYear] = useState(currentYear);
  const [selectedAttendantYear, setSelectedAttendantYear] = useState(currentYear);
  const [selectedTechnicianYear, setSelectedTechnicianYear] = useState(currentYear);
  const [productName, setProductName] = useState('');
  const [serviceName, setServiceName] = useState('');

  const [isMobile, setIsMobile] = useState(false);
    
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const loadGraphsData = async () => {
    setIsLoaded(false)
    if (company?.id) {
      getCompany(company.id).then((response) => setCompanyData(response.company)).catch(() => {})
    }
    setIsLoaded(true)
  };

  useEffect(() => {
    const handleResize = () => {
      setResizeKey((prevKey) => prevKey + 1);
    };

    const handlePixelRatioChange = () => {
      const currentPixelRatio = window.devicePixelRatio;
      if (currentPixelRatio !== pixelRatio) {
        setPixelRatio(currentPixelRatio);
        handleResize();
      }
    };

    const mediaQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
    mediaQuery.addEventListener("change", handlePixelRatioChange);
    window.addEventListener("resize", handleResize);
    handleResize()

    return () => {
      mediaQuery.removeEventListener("change", handlePixelRatioChange);
      window.removeEventListener("resize", handleResize);
    };
  }, [pixelRatio, locale]);

  useEffect(() => {
    loadGraphsData();
  }, []);

  function getMostUsedPaymentMethods(companyData: ICompany | undefined) {
    const paymentMethodCount: Record<string, number> = {};
  
    const orders = companyData?.orders || [];
  
    orders.forEach((order) => {
      const paymentMethod = order.paymentMethod;
  
      if (paymentMethod) {
        paymentMethodCount[paymentMethod] = (paymentMethodCount[paymentMethod] || 0) + 1;
      }
    });
  
    const paymentMethodTranslations = {
      [PaymentMethodEnum.PIX]: translate(locale, PaymentMethodEnum.PIX),
      [PaymentMethodEnum.CASH]: translate(locale, PaymentMethodEnum.CASH),
      [PaymentMethodEnum.DEBIT_CARD]: translate(locale, PaymentMethodEnum.DEBIT_CARD),
      [PaymentMethodEnum.CREDIT_CARD]: translate(locale, PaymentMethodEnum.CREDIT_CARD),
      [PaymentMethodEnum.ESTIMATE]: translate(locale, PaymentMethodEnum.ESTIMATE),
      [PaymentMethodEnum.INSTALLMENTS]: translate(locale, PaymentMethodEnum.INSTALLMENTS),
    };
  
    const data: (string | number)[][] = [
      [translate(locale, TranslationKeysEnum.TABLE_COLUMN_PAYMENT_METHOD), translate(locale, TranslationKeysEnum.USAGE_COUNT)],
    ];
  
    Object.entries(paymentMethodCount).forEach(([method, count]) => {
      const translatedMethod = paymentMethodTranslations[method as PaymentMethodEnum] || method;
      data.push([translatedMethod, count]);
    });
  
    return data;
  }

  function getBestSellingProducts(companyData: ICompany | undefined, productName: string) {
    const productSales: Record<string, { description: string; quantity: number }> = {};
    const orderSale = (companyData?.orders || []).filter(order => order.type === OrderTypeEnum.SALE);
  
    orderSale.forEach(order => {
      order.orderItems.forEach(item => {
        if (productSales[item.productId]) {
          productSales[item.productId].quantity += item.quantity;
        } else {
          productSales[item.productId] = {
            description: item.product.description,
            quantity: item.quantity || 0,
          };
        }
      });
    });
  
    const data: (string | number)[][] = [
      ["", translate(locale, TranslationKeysEnum.QUANTITY_SOLD)],
    ];
  
    Object.values(productSales)
      .filter(product => product.description.toLowerCase().includes(productName.toLowerCase()))
      .forEach(product => {
        data.push([product.description, Number(product.quantity || 0)]);
      });
  
    return data;
  }
  
  function getBestSellingServices(companyData: ICompany | undefined, serviceName: string) {
    const serviceSales: Record<string, { description: string; quantity: number }> = {};
    const orderService = (companyData?.orders || []).filter(order => order.type === OrderTypeEnum.SERVICE);
  
    orderService.forEach(order => {
      order.orderItems.forEach(item => {
        if (serviceSales[item.productId]) {
          serviceSales[item.productId].quantity += item.quantity;
        } else {
          serviceSales[item.productId] = {
            description: item.product.description,
            quantity: item.quantity || 0,
          };
        }
      });
    });
  
    const data: (string | number)[][] = [
      ["", translate(locale, TranslationKeysEnum.QUANTITY_SOLD)],
    ];
  
    Object.values(serviceSales)
      .filter(service => service.description.toLowerCase().includes(serviceName.toLowerCase()))
      .forEach(service => {
        data.push([service.description, Number(service.quantity || 0)]);
      });
  
    return data;
  }

  const monthNames = [
    translate(locale, TranslationKeysEnum.MONTH_JANUARY),
    translate(locale, TranslationKeysEnum.MONTH_FEBRUARY),
    translate(locale, TranslationKeysEnum.MONTH_MARCH),
    translate(locale, TranslationKeysEnum.MONTH_APRIL),
    translate(locale, TranslationKeysEnum.MONTH_MAY),
    translate(locale, TranslationKeysEnum.MONTH_JUNE),
    translate(locale, TranslationKeysEnum.MONTH_JULY),
    translate(locale, TranslationKeysEnum.MONTH_AUGUST),
    translate(locale, TranslationKeysEnum.MONTH_SEPTEMBER),
    translate(locale, TranslationKeysEnum.MONTH_OCTOBER),
    translate(locale, TranslationKeysEnum.MONTH_NOVEMBER),
    translate(locale, TranslationKeysEnum.MONTH_DECEMBER),
  ];

  function getMonthlySalesByYear(companyData: ICompany | undefined, selectedProductYear: number) {
    const salesByMonth: Record<number, number> = {}; 
  
    const orderSale = (companyData?.orders || []).filter(order => 
      order.type === OrderTypeEnum.SALE && 
      new Date(order.createdAt).getFullYear() === selectedProductYear
    );
  
    orderSale.forEach(order => {
      const month = new Date(order.createdAt).getMonth(); 
  
      order.orderItems.forEach(item => {
        if (salesByMonth[month]) {
          salesByMonth[month] += item.quantity;
        } else {
          salesByMonth[month] = item.quantity;
        }
      });
    });
  
    const data: (string | number)[][] = [
      [translate(locale, TranslationKeysEnum.MONTH), translate(locale, TranslationKeysEnum.QUANTITY_SOLD)],
    ];
  
    for (let i = 0; i < 12; i++) {
      data.push([monthNames[i], salesByMonth[i] || 0]);
    }
  
    return data;
  }

  function getMonthlyServicesByYear(companyData: ICompany | undefined, selectedServiceYear: number) {
    const servicesByMonth: Record<number, number> = {}; 
  
    const orderService = (companyData?.orders || []).filter(order => 
      order.type === OrderTypeEnum.SERVICE && 
      new Date(order.createdAt).getFullYear() === selectedServiceYear
    );
  
    orderService.forEach(order => {
      const month = new Date(order.createdAt).getMonth(); 
  
      order.orderItems.forEach(item => {
        if (servicesByMonth[month]) {
          servicesByMonth[month] += item.quantity;
        } else {
          servicesByMonth[month] = item.quantity;
        }
      });
    });
  
    const data: (string | number)[][] = [
      [translate(locale, TranslationKeysEnum.MONTH), translate(locale, TranslationKeysEnum.QUANTITY)],
    ];
  
    for (let i = 0; i < 12; i++) {
      data.push([monthNames[i], servicesByMonth[i] || 0]);
    }
  
    return data;
  }

  function getMonthlyRevenueByYear(companyData: ICompany | undefined, selectedRevenueYear: number) {
    const revenueByMonth: Record<number, number> = {};
  
    const orders = (companyData?.orders || []).filter(order =>
      (order.type === OrderTypeEnum.SALE || order.type === OrderTypeEnum.SERVICE) &&
      new Date(order.createdAt).getFullYear() === selectedRevenueYear
    );
  
    orders.forEach(order => {
      const month = new Date(order.createdAt).getMonth();
  
      order.orderItems.forEach(item => {
        const revenue = item.quantity * ((item.registeredProductPrice || 0) - item.discount || 0);
  
        if (revenueByMonth[month]) {
          revenueByMonth[month] += revenue;
        } else {
          revenueByMonth[month] = revenue;
        }
      });
    });
  
    const data: (string | number)[][] = [
      [translate(locale, TranslationKeysEnum.MONTH), translate(locale, TranslationKeysEnum.REVENUE)],
    ];
  
    for (let i = 0; i < 12; i++) {
      data.push([monthNames[i], revenueByMonth[i] || 0]);
    }
  
    return data;
  }  

  function getMonthlyCostByYear(companyData: ICompany | undefined, selectedCostYear: number) {
    const costByMonth: Record<number, number> = {};
  
    const orders = (companyData?.orders || []).filter(order =>
      (order.type === OrderTypeEnum.SALE || order.type === OrderTypeEnum.SERVICE) &&
      new Date(order.createdAt).getFullYear() === selectedCostYear
    );
  
    orders.forEach(order => {
      const month = new Date(order.createdAt).getMonth();
  
      order.orderItems.forEach(item => {
        const cost = item.quantity * (item.registeredProductCost || 0);
  
        if (costByMonth[month]) {
          costByMonth[month] += cost;
        } else {
          costByMonth[month] = cost;
        }
      });
    });
  
    const data: (string | number)[][] = [
      [translate(locale, TranslationKeysEnum.MONTH), translate(locale, TranslationKeysEnum.COST)],
    ];
  
    for (let i = 0; i < 12; i++) {
      data.push([monthNames[i], costByMonth[i] || 0]);
    }
  
    return data;
  }

  function getAttendantRevenueByYear(
    companyData: ICompany | undefined,
    selectedAttendantYear: number
  ) {
    const revenueByEmployee: Record<string, number> = {};
  
    const orders = (companyData?.orders || []).filter(
      (order) =>
        (order.type === OrderTypeEnum.SALE || order.type === OrderTypeEnum.SERVICE) &&
        new Date(order.createdAt).getFullYear() === selectedAttendantYear
    );
  
    orders.forEach((order) => {
      const employeeId = order.employeeId;
      const employee = (companyData?.employees  || []).find((emp) => emp.id === employeeId);
      const employeeName = employee ? employee.name : translate(locale, TranslationKeysEnum.ERROR_UNKNOWN);
  
      let orderRevenue = 0;
  
      order.orderItems.forEach((item) => {
        const revenue = item.quantity * ((item.registeredProductPrice || 0) - item.discount || 0);
  
        orderRevenue += revenue;
      });
  
      if (revenueByEmployee[employeeName]) {
        revenueByEmployee[employeeName] += orderRevenue;
      } else {
        revenueByEmployee[employeeName] = orderRevenue;
      }
    });
  
    const data: (string | number)[][] = [
      [translate(locale, TranslationKeysEnum.EMPLOYEE), translate(locale, TranslationKeysEnum.REVENUE)],
    ];
  
    Object.entries(revenueByEmployee).forEach(([employeeName, revenue]) => {
      data.push([employeeName, revenue]);
    });
  
    return data;
  }

  function getServicesByAttendant(companyData: ICompany | undefined, selectedTechnicianYear: number) {
    const servicesByEmployee: Record<string, number> = {};
  
    const serviceOrders = (companyData?.orders || []).filter(
      (order) =>
        order.type === OrderTypeEnum.SERVICE &&
        new Date(order.createdAt).getFullYear() === selectedTechnicianYear
    );
  
    serviceOrders.forEach((order) => {
      order.orderItems.forEach((item) => {
        const service = item.service;
  
        if (service && service.employeeId) {
          const employee = (companyData?.employees || []).find((emp) => emp.id === service.employeeId);
  
          if (employee) {
            servicesByEmployee[employee.name] = (servicesByEmployee[employee.name] || 0) + 1;
          }
        }
      });
    });
  
    const data: (string | number)[][] = [
      [translate(locale, TranslationKeysEnum.EMPLOYEE), translate(locale, TranslationKeysEnum.SERVICES_BY_EMPLOYEE)],
    ];
  
    Object.entries(servicesByEmployee).forEach(([employeeName, serviceCount]) => {
      data.push([employeeName, serviceCount]);
    });
  
    return data;
  }
  
  const yearRange = 5;
  const yearOptions: { label: string; value: string }[] = Array.from(
    { length: (yearRange * 2) + 1 },
    (_, index) => {
      const year = currentYear - yearRange + index;
      return { label: year.toString(), value: year.toString() };
    }
  );

  function areAllValuesZero(data: (string | number)[][]): boolean {
    return data.slice(1).every(item => item[1] === 0);
  }

  const mostUsedPaymentMethods = getMostUsedPaymentMethods(companyData)
  const bestSellingProducts = getBestSellingProducts(companyData, productName)
  const bestSellingServices = getBestSellingServices(companyData, serviceName)
  const monthlySalesByYear = getMonthlySalesByYear(companyData, selectedProductYear)
  const monthlyServicesByYear = getMonthlyServicesByYear(companyData, selectedServiceYear)
  const monthlyRevenueByYear = getMonthlyRevenueByYear(companyData, selectedRevenueYear)
  const monthlyCostByYear = getMonthlyCostByYear(companyData, selectedCostYear)
  const attendantRevenueByYear = getAttendantRevenueByYear(companyData, selectedAttendantYear)
  const servicesByAttendant = getServicesByAttendant(companyData, selectedTechnicianYear)

  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {
    return (
      <ContentArea key={resizeKey}>
        <DashboardTitle>{translate(locale, TranslationKeysEnum.GRAPHICS_DASHBOARD_TITLE)}</DashboardTitle>
        <BigCardWrapper>
            <BigCardContent>
              <CardTitle onLeft>{translate(locale, TranslationKeysEnum.PAYMENT_METHODS)}</CardTitle>
              { !areAllValuesZero(mostUsedPaymentMethods) ? <CardGraph scaleUp>
                <Chart
                  chartType="PieChart"
                  loader={<Loading isLoading size='md'/>}
                  data={mostUsedPaymentMethods}
                  height={'100%'}
                  width={'100%'}
                  options={{
                    backgroundColor: 'transparent',
                    tooltip: { trigger: 'selection' },
                  }}
                />
              </CardGraph> : <NotFoundWrapper>{translate(locale, TranslationKeysEnum.NO_OPTIONS_FOUND)}</NotFoundWrapper>}
            </BigCardContent>
          </BigCardWrapper>
        <BigCardWrapper>
          <BigCardContent>
            <GridContentWrapper columnQuantity={2}>
              <CardTitle>{translate(locale, TranslationKeysEnum.BEST_SELLING_PRODUCTS)}</CardTitle>
              <MediumWrapper>
                  <InputField
                    marginOff
                    placeholder={isMobile ? translate(locale, TranslationKeysEnum.SEARCH_PLACEHOLDER) : translate(locale, TranslationKeysEnum.SEARCH_PRODUCT_NAME)}
                    value={productName} 
                    onChange={setProductName}
                  />
                  <SearchIcon src="/images/searchIcon.png" alt="Search icon" />
              </MediumWrapper>
            </GridContentWrapper>
            {bestSellingProducts.length > 1 ? <CardGraph scaleDown>
              {!!companyData && 
                <Chart
                  width="100%"
                  height="100%"
                  chartType="Bar"
                  loader={<div>{translate(locale, TranslationKeysEnum.LOADING_CHART)}</div>}
                  data={[
                    bestSellingProducts[0],
                    ...bestSellingProducts
                      .slice(1)
                      .sort((a, b) => (b[1] as number) - (a[1] as number)),
                  ]}
                  rootProps={{ "data-testid": "best-selling-products-chart" }}
                  chartPackages={["corechart", "controls"]}
                  render={({ renderControl, renderChart }) => (
                    <div style={{ display: "flex", height: "100%", flexDirection: "column" }}>
                      <div style={{ display: "flex", scale: "1.2", padding: "0 10%", justifyContent: 'space-between', marginBottom: "25px", marginTop: "10px", marginRight: "20%", fontSize: isMobile ? theme.fontSizes.md.toString() : theme.fontSizes.lg.toString(), fontFamily: theme.fonts.primary.toString() }}>{renderControl(() => true)}</div>
                      <div>{renderChart()}</div>
                    </div>
                  )}
                />
              }
            </CardGraph> : <NotFoundWrapper>{translate(locale, TranslationKeysEnum.NO_OPTIONS_FOUND)}</NotFoundWrapper>}
          </BigCardContent>
        </BigCardWrapper>
        <BigCardWrapper>
          <BigCardContent>
            <GridContentWrapper columnQuantity={2}>
              <CardTitle>{translate(locale, TranslationKeysEnum.BEST_SELLING_SERVICES)}</CardTitle>
              <MediumWrapper>
                <InputField
                  marginOff
                  placeholder={isMobile ? translate(locale, TranslationKeysEnum.SEARCH_PLACEHOLDER) : translate(locale, TranslationKeysEnum.SEARCH_SERVICE_NAME)}
                  value={serviceName} 
                  onChange={setServiceName}
                />
                <SearchIcon src="/images/searchIcon.png" alt="Search icon" />
              </MediumWrapper>
            </GridContentWrapper>
            {bestSellingServices.length > 1 ? <CardGraph scaleDown>
              {!!companyData && 
                <Chart
                  width="100%"
                  height="100%"
                  chartType="Bar"
                  loader={<div>{translate(locale, TranslationKeysEnum.LOADING_CHART)}</div>}
                  data={[
                    bestSellingServices[0],
                    ...bestSellingServices
                      .slice(1)
                      .sort((a, b) => (b[1] as number) - (a[1] as number)),
                  ]}
                  rootProps={{ "data-testid": "best-selling-products-chart" }}
                  chartPackages={["corechart", "controls"]}
                  render={({ renderControl, renderChart }) => (
                    <div style={{ display: "flex", height: "100%", flexDirection: "column" }}>
                      <div style={{ display: "flex", scale: "1.2", padding: "0 10%", justifyContent: 'space-between', marginBottom: "25px", marginTop: "10px", marginRight: "20%", fontSize: isMobile ? theme.fontSizes.md.toString() : theme.fontSizes.lg.toString(), fontFamily: theme.fonts.primary.toString() }}>{renderControl(() => true)}</div>
                      <div>{renderChart()}</div>
                    </div>
                  )}
                />
              }
            </CardGraph> : <NotFoundWrapper>{translate(locale, TranslationKeysEnum.NO_OPTIONS_FOUND)}</NotFoundWrapper>}
          </BigCardContent>
        </BigCardWrapper>
          <BigCardWrapper>
            <BigCardContent>
              <GridContentWrapper columnQuantity={2}>
                <CardTitle>{translate(locale, TranslationKeysEnum.MONTHLY_SALES)}</CardTitle>
                <SmallWrapper>
                  <SelectField
                    marginOff
                    options={yearOptions}
                    value={(selectedProductYear || '').toString()} 
                    onChange={value => setSelectedProductYear(Number(value))}              
                  />
                  <SearchIcon src="/images/searchIcon.png" alt="Search icon" />
                </SmallWrapper>
              </GridContentWrapper>
              { !areAllValuesZero(monthlySalesByYear) ? <CardGraph scaleDown>
                <Chart
                  width="100%"
                  height="100%"
                  chartType="Bar"
                  loader={<div>{translate(locale, TranslationKeysEnum.LOADING_CHART)}</div>}
                  data={monthlySalesByYear}
                  rootProps={{ "data-testid": "monthly-sales-chart" }}
                  chartPackages={["corechart", "controls"]}
                  options={{
                    legend: { position: "bottom" },
                    backgroundColor: "transparent",
                  }}
                  render={({ renderControl, renderChart }) => (
                    <div style={{ display: "flex", height: "100%", flexDirection: "column" }}>
                      <div
                        style={{
                          display: "flex",
                          scale: "1.2",
                          padding: "0 10%",
                          justifyContent: "space-between",
                          marginBottom: "25px",
                          marginTop: "10px",
                          marginRight: "20%",
                          fontSize: isMobile ? theme.fontSizes.md.toString() : theme.fontSizes.lg.toString(),
                          fontFamily: theme.fonts.primary.toString(),
                        }}
                      >
                        {renderControl(() => true)}
                      </div>
                      <div>{renderChart()}</div>
                    </div>
                  )}
                />
              </CardGraph> : <NotFoundWrapper>{translate(locale, TranslationKeysEnum.NO_OPTIONS_FOUND)}</NotFoundWrapper>}
            </BigCardContent>
          </BigCardWrapper>
          <BigCardWrapper>
            <BigCardContent>
              <GridContentWrapper columnQuantity={2}>
                <CardTitle>{translate(locale, TranslationKeysEnum.MONTHLY_SERVICES)}</CardTitle>
                <SmallWrapper>
                  <SelectField
                    marginOff
                    options={yearOptions}
                    value={(selectedServiceYear || '').toString()} 
                    onChange={value => setSelectedServiceYear(Number(value))}              
                  />
                  <SearchIcon src="/images/searchIcon.png" alt="Search icon" />
                </SmallWrapper>
              </GridContentWrapper>
              { !areAllValuesZero(monthlyServicesByYear) ? <CardGraph scaleDown>
                <Chart
                  width="100%"
                  height="100%"
                  chartType="Bar"
                  loader={<div>{translate(locale, TranslationKeysEnum.LOADING_CHART)}</div>}
                  data={monthlyServicesByYear}
                  rootProps={{ "data-testid": "monthly-sales-chart" }}
                  chartPackages={["corechart", "controls"]}
                  options={{
                    legend: { position: "bottom" },
                    backgroundColor: "transparent",
                  }}
                  render={({ renderControl, renderChart }) => (
                    <div style={{ display: "flex", height: "100%", flexDirection: "column" }}>
                      <div
                        style={{
                          display: "flex",
                          scale: "1.2",
                          padding: "0 10%",
                          justifyContent: "space-between",
                          marginBottom: "25px",
                          marginTop: "10px",
                          marginRight: "20%",
                          fontSize: isMobile ? theme.fontSizes.md.toString() : theme.fontSizes.lg.toString(),
                          fontFamily: theme.fonts.primary.toString(),
                        }}
                      >
                        {renderControl(() => true)}
                      </div>
                      <div>{renderChart()}</div>
                    </div>
                  )}
                />
              </CardGraph> : <NotFoundWrapper>{translate(locale, TranslationKeysEnum.NO_OPTIONS_FOUND)}</NotFoundWrapper>}
            </BigCardContent>
          </BigCardWrapper>
          <BigCardWrapper>
            <BigCardContent>
              <GridContentWrapper columnQuantity={2}>
                <CardTitle>{translate(locale, TranslationKeysEnum.REVENUE)}</CardTitle>
                <SmallWrapper>
                  <SelectField
                    marginOff
                    options={yearOptions}
                    value={(selectedRevenueYear || '').toString()} 
                    onChange={value => setSelectedRevenueYear(Number(value))}              
                  />
                  <SearchIcon src="/images/searchIcon.png" alt="Search icon" />
                </SmallWrapper>
              </GridContentWrapper>
              { !areAllValuesZero(monthlyRevenueByYear) ? <CardGraph scaleDown>
                <Chart
                  width="100%"
                  height="100%"
                  chartType="Bar"
                  loader={<div>{translate(locale, TranslationKeysEnum.LOADING_CHART)}</div>}
                  data={monthlyRevenueByYear}
                  rootProps={{ "data-testid": "monthly-sales-chart" }}
                  chartPackages={["corechart", "controls"]}
                  options={{
                    legend: { position: "bottom" },
                    backgroundColor: "transparent",
                  }}
                  formatters={[
                    {
                      type: "NumberFormat",
                      column: 1,
                      options: {
                        pattern: "#,##0.00",
                        decimalSymbol: ",",
                        groupingSymbol: ".",
                      },
                    },
                  ]}
                  render={({ renderControl, renderChart }) => (
                    <div style={{ display: "flex", height: "100%", flexDirection: "column" }}>
                      <div
                        style={{
                          display: "flex",
                          scale: "1.2",
                          padding: "0 10%",
                          justifyContent: "space-between",
                          marginBottom: "25px",
                          marginTop: "10px",
                          marginRight: "20%",
                          fontSize: isMobile ? theme.fontSizes.md.toString() : theme.fontSizes.lg.toString(),
                          fontFamily: theme.fonts.primary.toString(),
                        }}
                      >
                        {renderControl(() => true)}
                      </div>
                      <div>{renderChart()}</div>
                    </div>
                  )}
                />
              </CardGraph> : <NotFoundWrapper>{translate(locale, TranslationKeysEnum.NO_OPTIONS_FOUND)}</NotFoundWrapper>}
            </BigCardContent>
          </BigCardWrapper>
          {!!companyData?.hasCost && <BigCardWrapper>
            <BigCardContent>
              <GridContentWrapper columnQuantity={2}>
                <CardTitle>{translate(locale, TranslationKeysEnum.COST)}</CardTitle>
                <SmallWrapper>
                  <SelectField
                    marginOff
                    options={yearOptions}
                    value={(selectedCostYear || '').toString()} 
                    onChange={value => setSelectedCostYear(Number(value))}              
                  />
                  <SearchIcon src="/images/searchIcon.png" alt="Search icon" />
                </SmallWrapper>
              </GridContentWrapper>
              { !areAllValuesZero(monthlyCostByYear) ? <CardGraph scaleDown>
                <Chart
                  width="100%"
                  height="100%"
                  chartType="Bar"
                  loader={<div>{translate(locale, TranslationKeysEnum.LOADING_CHART)}</div>}
                  data={monthlyCostByYear}
                  rootProps={{ "data-testid": "monthly-sales-chart" }}
                  chartPackages={["corechart", "controls"]}
                  options={{
                    legend: { position: "bottom" },
                    backgroundColor: "transparent",
                  }}
                  formatters={[
                    {
                      type: "NumberFormat",
                      column: 1,
                      options: {
                        pattern: "#,##0.00",
                        decimalSymbol: ",",
                        groupingSymbol: ".",
                      },
                    },
                  ]}
                  render={({ renderControl, renderChart }) => (
                    <div style={{ display: "flex", height: "100%", flexDirection: "column" }}>
                      <div
                        style={{
                          display: "flex",
                          scale: "1.2",
                          padding: "0 10%",
                          justifyContent: "space-between",
                          marginBottom: "25px",
                          marginTop: "10px",
                          marginRight: "20%",
                          fontSize: isMobile ? theme.fontSizes.md.toString() : theme.fontSizes.lg.toString(),
                          fontFamily: theme.fonts.primary.toString(),
                        }}
                      >
                        {renderControl(() => true)}
                      </div>
                      <div>{renderChart()}</div>
                    </div>
                  )}
                />
              </CardGraph> : <NotFoundWrapper>{translate(locale, TranslationKeysEnum.NO_OPTIONS_FOUND)}</NotFoundWrapper>}
            </BigCardContent>
          </BigCardWrapper>}
          <BigCardWrapper>
            <BigCardContent>
              <GridContentWrapper columnQuantity={2}>
                <CardTitle>{translate(locale, TranslationKeysEnum.REVENUE_BY_ATTENDANT)}</CardTitle>
                <SmallWrapper>
                  <SelectField
                    marginOff
                    options={yearOptions}
                    value={(selectedAttendantYear || '').toString()} 
                    onChange={value => setSelectedAttendantYear(Number(value))}              
                  />
                  <SearchIcon src="/images/searchIcon.png" alt="Search icon" />
                </SmallWrapper>
              </GridContentWrapper>
              { !areAllValuesZero(attendantRevenueByYear) ? <CardGraph scaleDown>
                <Chart
                  width="100%"
                  height="100%"
                  chartType="Bar"
                  loader={<div>{translate(locale, TranslationKeysEnum.LOADING_CHART)}</div>}
                  data={[
                    attendantRevenueByYear[0],
                    ...attendantRevenueByYear
                      .slice(1)
                      .sort((a, b) => (b[1] as number) - (a[1] as number)),
                  ]}
                  rootProps={{ "data-testid": "monthly-sales-chart" }}
                  chartPackages={["corechart", "controls"]}
                  options={{
                    legend: { position: "bottom" },
                    backgroundColor: "transparent",
                  }}
                  formatters={[
                    {
                      type: "NumberFormat",
                      column: 1,
                      options: {
                        pattern: "#,##0.00",
                        decimalSymbol: ",",
                        groupingSymbol: ".",
                      },
                    },
                  ]}
                  render={({ renderControl, renderChart }) => (
                    <div style={{ display: "flex", height: "100%", flexDirection: "column" }}>
                      <div
                        style={{
                          display: "flex",
                          scale: "1.2",
                          padding: "0 10%",
                          justifyContent: "space-between",
                          marginBottom: "25px",
                          marginTop: "10px",
                          marginRight: "20%",
                          fontSize: isMobile ? theme.fontSizes.md.toString() : theme.fontSizes.lg.toString(),
                          fontFamily: theme.fonts.primary.toString(),
                        }}
                      >
                        {renderControl(() => true)}
                      </div>
                      <div>{renderChart()}</div>
                    </div>
                  )}
                />
              </CardGraph> : <NotFoundWrapper>{translate(locale, TranslationKeysEnum.NO_OPTIONS_FOUND)}</NotFoundWrapper>}
            </BigCardContent>
          </BigCardWrapper>
          <BigCardWrapper>
            <BigCardContent>
              <GridContentWrapper columnQuantity={2}>
                <CardTitle>{translate(locale, TranslationKeysEnum.SERVICES_BY_EMPLOYEE)}</CardTitle>
                <SmallWrapper>
                  <SelectField
                    marginOff
                    options={yearOptions}
                    value={(selectedTechnicianYear || '').toString()} 
                    onChange={value => setSelectedTechnicianYear(Number(value))}              
                  />
                  <SearchIcon src="/images/searchIcon.png" alt="Search icon" />
                </SmallWrapper>
              </GridContentWrapper>
              { !areAllValuesZero(servicesByAttendant) ? <CardGraph scaleDown>
                <Chart
                  width="100%"
                  height="100%"
                  chartType="Bar"
                  loader={<div>{translate(locale, TranslationKeysEnum.LOADING_CHART)}</div>}
                  data={[
                    servicesByAttendant[0],
                    ...servicesByAttendant
                      .slice(1)
                      .sort((a, b) => (b[1] as number) - (a[1] as number)),
                  ]}
                  rootProps={{ "data-testid": "monthly-sales-chart" }}
                  chartPackages={["corechart", "controls"]}
                  render={({ renderControl, renderChart }) => (
                    <div style={{ display: "flex", height: "100%", flexDirection: "column" }}>
                      <div
                        style={{
                          display: "flex",
                          scale: "1.2",
                          padding: "0 10%",
                          justifyContent: "space-between",
                          marginBottom: "25px",
                          marginTop: "10px",
                          marginRight: "20%",
                          fontSize: isMobile ? theme.fontSizes.md.toString() : theme.fontSizes.lg.toString(),
                          fontFamily: theme.fonts.primary.toString(),
                        }}
                      >
                        {renderControl(() => true)}
                      </div>
                      <div>{renderChart()}</div>
                    </div>
                  )}
                />
              </CardGraph> : <NotFoundWrapper>{translate(locale, TranslationKeysEnum.NO_OPTIONS_FOUND)}</NotFoundWrapper>}
            </BigCardContent>
          </BigCardWrapper>
      </ContentArea>
    )
  }
}

const ContentArea = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  minHeight: '700px',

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

const BigCardWrapper = styled('div', {
  display: 'flex',
  marginTop: '$xl',
  width: '100%',
  height: '55%',
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards`
});

const BigCardContent = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: '$light',
  padding: '$xxl $xxl $xxl $xxl',
  width: '100%',
  height: '100%',
  minHeight: '400px',
  overflow: 'hidden',
});

const CardTitle = styled('h2', {
  display: 'flex',
  alignSelf: 'center',
  paddingRight: '$sm',
  fontSize: '$xxl',
  fontWeight: 600,
  color: '$textPrimary',
  variants: {
    onLeft: {
      true: {
        alignSelf: 'start',
      }
    }
  },

  '@media (max-width: 768px)': {
    fontSize: '$xl',
  },
});

const CardGraph = styled('div', {
  display: 'flex',
  justifyContent: 'center',
  marginTop: '$xl',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  variants: {
    zoom: {
      true: {
        '&:hover': {
          animation: `${animations.scaleUp} 0.3s forwards`,
        },
        '&:not(:hover)': {
          animation: `${animations.scaleDown} 0.3s forwards`,
        },
      }
    },
    scaleDown: {
      true: {
        transform: 'scale(0.9)'
      }
    },
    scaleUp: {
      true: {
        transform: 'scale(1.3)'
      }
    },
  }
});

const SmallWrapper = styled('div', {
  display: 'flex',
  alignItems: 'center',
  justifySelf: 'end', 
  width: '160px',
  marginRight: '$xxl'
});

const MediumWrapper = styled('div', {
  display: 'flex',
  alignItems: 'center',
  justifySelf: 'end', 
  width: '270px',
  marginRight: '$xxl',

  '@media (max-width: 768px)': {
    width: '160px',
  },
});

const NotFoundWrapper = styled('span', {
  display: 'flex',
  height: '100%',
  color: '$mutedText',
  justifyContent: 'center',
  alignItems: 'center'
}); 

const SearchIcon = styled('img', {
  width: '20px',
  height: '20px',
  marginLeft: '$sm',
  marginBottom: '6px',
});

export default UserGraphContent


