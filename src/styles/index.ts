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
      textPrimary: '#202224', // Cor do texto principal
      textSecondary: '#6b6f82', // Cor de texto secundário
      subtleBackground: '#f1f4f9', // Fundo sutil para elementos como inputs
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
      primary: 'Nunito Sans, sans-serif', // Fonte principal do projeto
    },
    fontSizes: {
      xl: '32px', // Títulos grandes
      lg: '18px', // Texto padrão
      md: '15px', // Texto menor
      sm: '12px', // Texto menor para legendas ou itens menos destacados
    },
    space: {
      xs: '6px',
      sm: '10px',
      md: '15px',
      lg: '20px',
      xl: '24px',
      xxl: '40px',
      ul: '100px',
      full: '100%', // Útil para largura ou altura completa
    },
    radii: {
      md: '8px', // Usado para inputs e botões
      lg: '24px', // Usado para containers maiores
      rounded: '50%', // Para ícones circulares ou avatares
    },
    shadows: {
      light: '0px 4px 20px rgba(0, 0, 0, 0.1)', // Sombra para elementos elevados
    },
  },
})
