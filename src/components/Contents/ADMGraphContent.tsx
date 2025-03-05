import React, { useEffect, useState } from 'react'
import { styled, theme } from '@/styles'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { ILocale, translate } from '@/i18n/translate'
import { getCompanies } from '@/http/routes/company.routes'
import Loading from '../Loading'
import { ICompany } from '@/interfaces/ICompany'
import { animations } from '@/styles/animations'
import { useLocale } from '../Contexts/LocaleContext'
import { Chart } from "react-google-charts";
import { returnDictionaryOfEnumNames } from '@/utils/returnDictionaryOfNames'
import { stateAbbreviationToName } from '@/utils/stateAbbreviationToName'
import { AccountPayTypeEnum } from '@/i18n/enums/DataKeyEnum'

interface ADMGraphContentProps {}

const ADMGraphContent: React.FC<ADMGraphContentProps> = () => {
  const { locale } = useLocale();
  const [companiesData, setCompaniesData] = useState<ICompany[]>([]);
  const [resizeKey, setResizeKey] = useState(0);
  const [pixelRatio, setPixelRatio] = useState(window.devicePixelRatio);

  const [isLoaded, setIsLoaded] = useState(false);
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
    getCompanies().then((response) => setCompaniesData(response.companies)).catch(() => {})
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

    return () => {
      mediaQuery.removeEventListener("change", handlePixelRatioChange);
      window.removeEventListener("resize", handleResize);
    };
  }, [pixelRatio]);

  useEffect(() => {
    loadGraphsData();
  }, []);
  
  const getGeoData = (locale: ILocale, companies: ICompany[]) => {
    const dataGeo = [];
    let optionsGeo: Record<string, any> = {};
  
    const countLocations = companies.reduce((acc, company: ICompany) => {
      const address = company.address;
  
      if (locale === "pt") {
        const stateAbbreviation = address?.state || '';
        const stateName = stateAbbreviationToName[stateAbbreviation] || "";
        if (stateName) acc[stateName] = (acc[stateName] || 0) + 1;
      } else {
        const country = address?.country || '';
        acc[country] = (acc[country] || 0) + 1;
      }
  
      return acc;
    }, {} as Record<string, number>);
  
    if (locale === "pt") {
      dataGeo.push(
        [translate(locale, TranslationKeysEnum.STATE), translate(locale, TranslationKeysEnum.QUANTITY)]
      );
      Object.entries(countLocations).forEach(([state, count]) => {
        dataGeo.push([state, count]);
      });
  
      optionsGeo = {
        region: "BR",
        resolution: "provinces",
        colorAxis: { colors: [theme.colors.tableGreen, theme.colors.tableYellow, theme.colors.tableRed] },
        backgroundColor: "transparent",
        datalessRegionColor: theme.colors.primaryColorLight,
        defaultColor: theme.colors.background,
      };
    } else {
      dataGeo.push(
        [translate(locale, TranslationKeysEnum.COUNTRY), translate(locale, TranslationKeysEnum.QUANTITY)]
      );
      Object.entries(countLocations).forEach(([country, count]) => {
        dataGeo.push([country, count]);
      });
  
      optionsGeo = {
        colorAxis: { colors: [theme.colors.tableGreen, theme.colors.tableYellow, theme.colors.tableRed] },
        backgroundColor: "transparent",
        datalessRegionColor: theme.colors.primaryColorLight,
        defaultColor: theme.colors.background,
      };
    }
  
    return { dataGeo, optionsGeo };
  };
  
  const { dataGeo, optionsGeo } = getGeoData(locale, companiesData)

  function countCompaniesByPayType(data: ICompany[]) {
    const payTypeCount = data.reduce((acc, company) => {
      const payType = company.payType || TranslationKeysEnum.WITHOUT_SUBSCRIPTION_PLAN;
      acc[payType] = (acc[payType] || 0) + 1;
      return acc;
    }, {} as Record<AccountPayTypeEnum | TranslationKeysEnum, number>);
  
    const formattedData = [
      [translate(locale, TranslationKeysEnum.SUBSCRIPTION_PLAN), translate(locale, TranslationKeysEnum.NUMBER_OF_COMPANIES)],
      ...Object.entries(payTypeCount).map(([payType, count]) => [
        translate(locale, TranslationKeysEnum[payType as keyof typeof TranslationKeysEnum] || payType),
        count,
      ]),
    ];
  
    return formattedData;
  }

  function countCompaniesWithNfePlan(data: ICompany[]) {
    const counts = data.reduce(
      (acc, company) => {
        if (company.withNfe) {
          acc.withNfe += 1;
        } else {
          acc.withoutNfe += 1;
        }
        return acc;
      },
      { withNfe: 0, withoutNfe: 0 }
    );
  
    const formattedData = [
      [translate(locale, TranslationKeysEnum.SUBSCRIPTION_PLAN), translate(locale, TranslationKeysEnum.NUMBER_OF_COMPANIES)],
      [translate(locale, TranslationKeysEnum.WITH_NFCE), counts.withNfe],
      [translate(locale, TranslationKeysEnum.WITHOUT_NFCE), counts.withoutNfe],
    ];
  
    return formattedData;
  }
  

  function organizeData(locale: ILocale, companies: any[]) {
    const { months } = returnDictionaryOfEnumNames();
  
    const groupedData = companies.reduce((acc, company) => {
      const createdAt = new Date(company.createdAt);
      const month = createdAt.getMonth();
      acc[month] = (acc[month] || 0) + 1;
      return acc;
    }, {} as Record<number, number>);
  
    const data = [
      [
        translate(locale, TranslationKeysEnum.MONTH),
        translate(locale, TranslationKeysEnum.COMPANIES_CREATED)
      ],
    ];
  
    for (let month = 0; month < 12; month++) {
      data.push([translate(locale, months[month]), groupedData[month] || 0]);
    }
  
    return data;
  }

  const createAtGraphData = organizeData(locale, companiesData);


  if (!isLoaded) {
    return <Loading isLoading={!isLoaded} size='lg'/>
  } else {
    return (
      <ContentArea key={resizeKey}>
        <DashboardTitle>{translate(locale, TranslationKeysEnum.GRAPHICS_DASHBOARD_TITLE)}</DashboardTitle>
        <BigCardWrapper>
          <BigCardContent>
            <CardTitle>{translate(locale, TranslationKeysEnum.COMPANIES_LOCATION)}</CardTitle>
            <CardGraph scaleDown={isMobile}>
              <Chart
                chartType="GeoChart"
                height={'100%'}
                data={dataGeo}
                options={optionsGeo}
              />
            </CardGraph>
          </BigCardContent>
        </BigCardWrapper>
        <HorizontalCardWrapper>
          <CardContent>
            <CardTitle>{translate(locale, TranslationKeysEnum.PLAN_TYPES)}</CardTitle>
            <CardGraph scaleUp={!isMobile}>
              <Chart
                  chartType="PieChart"
                  data={countCompaniesByPayType(companiesData)}
                  height={'100%'}
                  width={'100%'}
                  options={{backgroundColor: 'transparent'}}
                />
            </CardGraph>
          </CardContent>
          <CardContent>
            <CardTitle>{translate(locale, TranslationKeysEnum.COMPANIES_CREATED)}</CardTitle>
            <CardGraph scaleDown>
            <Chart
                chartType="Bar"
                data={createAtGraphData}
                height={'100%'}
                width={'100%'}
                options={{backgroundColor: 'transparent', legend: {position: 'none'}}}
              />
            </CardGraph>
          </CardContent>
          <CardContent>
            <CardTitle>{translate(locale, TranslationKeysEnum.PLANS_WITH_NFCE)}</CardTitle>
            <CardGraph scaleUp={!isMobile}>
              <Chart
                  chartType="PieChart"
                  data={countCompaniesWithNfePlan(companiesData)}
                  height={'100%'}
                  width={'100%'}
                  options={{backgroundColor: 'transparent'}}
                />
            </CardGraph>
          </CardContent>
        </HorizontalCardWrapper>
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
    height: 'unset',
    minHeight: 'unset',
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
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards`,

  '@media (max-width: 768px)': {
    flexDirection: 'column',
    height: 'unset',
  },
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

  '@media (max-width: 768px)': {
    flexDirection: 'column',
    minHeight: 'unset',
  },
});

const HorizontalCardWrapper = styled('div', {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'start',
  justifyContent: 'space-between',
  gap: '$xl',
  borderRadius: '$lg',
  marginTop: '$xl',
  width: '100%',
  height: '45%',
  minHeight: '300px',
  animation: `${animations.fadeInDown} 0.4s ease-in-out forwards`,

  '@media (max-width: 768px)': {
    flexDirection: 'column',
    height: 'unset', 
  },
});

const CardContent = styled('div', {
  display: 'flex',
  flexDirection: 'column',
  borderRadius: '$lg',
  backgroundColor: '$background',
  boxShadow: '$light',
  width: '100%',
  height: '100%',
  padding: '$xxl $xxl $xxl $xxl',
  overflow: 'hidden',
});

const CardTitle = styled('h2', {
  display: 'flex',
  paddingRight: '$sm',
  fontSize: '$xxl',
  fontWeight: 600,
  color: '$textPrimary',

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

export default ADMGraphContent


