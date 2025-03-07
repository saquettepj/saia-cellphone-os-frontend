import { createStitches } from '@stitches/react'

export const {
  config,
  theme,
  styled,
  css,
  globalCss,
  keyframes,
  getCssText,
  createTheme
} = createStitches({
  theme: {
    colors: {
      background: '#ffffff', // Cor de fundo principal
      primaryColor: '#4880ff', // Cor principal do projeto
      secondaryColor: '#568aff', // Cor secundaria do projeto
      primaryColorLight: '#e3e9f3', // Cor principal ligeiramente mais cinza
      textPrimary: '#202224', // Cor do texto principal
      textSecondary: '#6b6f82', // Cor de texto secundário
      subtleBackground: '#f1f4f9', // Fundo sutil para elementos como inputs
      subtleTransparentBackground: 'rgba(241, 244, 249, 0.7)', // Fundo sutil para elementos como inputs
      borderColor: '#d8d8d8', // Cor da borda de inputs e botões
      linkColor: '#5a8cff', // Cor para links
      mutedText: '#a6a6a6', // Cor de texto desabilitado ou placeholder
      shadowLight: 'rgba(0, 0, 0, 0.029)', // Sombra leve para elementos elevados
      error: '#ef3826', // Cor de erro
      tableRed: '#ff6b6b', // Cor de fundo para o texto 'red'
      tableYellow: '#ffcb42', // Cor de fundo para o texto 'yellow'
      tableGreen: '#32d295', // Cor de fundo para o texto 'green'
    },
    fonts: {
      primary: 'Nunito Sans, sans-serif',
    },
    fontSizes: {
      xxl: '32px', // Títulos muito grandes
      xl: '22px', // Títulos grandes
      lg: '18px', // Texto padrão
      md: '16px', // Texto menor
      sm: '14px', // Texto menor para legendas ou itens menos destacados
    },
    space: {
      xs: '6px',
      sm: '10px',
      md: '15px',
      lg: '20px',
      xl: '24px',
      xxl: '40px',
      xxxl: '55px',
      ul: '100px',
    },
    radii: {
      md: '8px', // Usado para inputs e botões
      lg: '24px', // Usado para containers maiores
      rounded: '50%', // Para ícones circulares ou avatares
    },
    shadows: {
      light: '1px 6px 5px 5px rgba(0, 0, 0, 0.1)', // Sombra para elementos elevados
      slim: '1px 1px 1px 1px rgba(0, 0, 0, 0.05)', // Sombra minima
    },
  },
  media: {
    md: '(max-width: 768px)', // Mobile
    lg: '(max-width: 1800px)', // Telas menores que Full HD
  },
})
