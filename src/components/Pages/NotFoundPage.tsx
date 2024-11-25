import React from 'react'
import { TranslationKeysEnum } from '@/i18n/enums/TranslationKeysEnum'
import { translate } from '@/i18n/translate'
import { styled } from '@/styles'
import BackgroundImage from '../BackgroundImage'
import Box from '../Box'
import { useRouter } from 'next/router'
import CustomButton from '../CustomButton'
import { useLocale } from '../Contexts/LocaleContext'

const NotFoundPage: React.FC = () => {
  const { locale } = useLocale();
  const router = useRouter()

  const handleBackToDashboard = () => {
    const token = localStorage.getItem('authToken')
    if (token) {
      router.push('/')
    } else {
      router.push('/')
    }
  }

  return (
    <PageWrapper>
      <ContentContainer>
        <BackgroundImage src='/images/backgroundLoginImage.png' />
        <Box>
          <ErrorImage
            loading="lazy"
            src='/images/404Image.png'
            alt="404 Error"
          />
          <ErrorMessage>{translate(locale, TranslationKeysEnum.NOT_FOUND_MESSAGE)}</ErrorMessage>
          <CustomButton 
            text={translate(locale, TranslationKeysEnum.BACK_TO_DASHBOARD)} 
            size="xl" 
            variant="primary" 
            onClick={handleBackToDashboard} 
          />
        </Box>
      </ContentContainer>
    </PageWrapper>
  )
}

const PageWrapper = styled('main', {
  backgroundColor: '$background',
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  fontFamily: '$primary',
  fontWeight: 700,
})

const ContentContainer = styled('div', {
  backgroundColor: '$primaryColor',
  display: 'flex',
  width: '100%',
  height: '100%',
  flexDirection: 'column',
  position: 'relative',
  minHeight: '1070px',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '168px $xxl',
})

const ErrorImage = styled('img', {
  aspectRatio: '1.31',
  objectFit: 'contain',
  objectPosition: 'center',
  width: '100%',
  margin: '0 $sm',
})

const ErrorMessage = styled('h1', {
  color: '$textPrimary',
  fontSize: '25px',
  fontFamily: '$primary',
  letterSpacing: '-0.11px',
  marginTop: '$ul',
  textAlign: 'center'
})

export default NotFoundPage
