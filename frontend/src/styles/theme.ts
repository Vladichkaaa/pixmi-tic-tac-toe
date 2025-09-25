export interface Theme {
  name: 'light' | 'dark';
  colors: {
    primary: string;
    accent: string;
    background: string;
    text: string;
    boardBackground: string;
    cellBackground: string;
    cellBorder: string;
    buttonBackground: string;
    buttonText: string;
    buttonHover: string;
  };
  fonts: {
    main: string;
    sizes: {
      small: string;
      medium: string;
      large: string;
      xlarge: string;
    };
  };
  breakpoints: {
    mobile: string;
    tablet: string;
    desktop: string;
    wide: string;
  };
}

export const lightTheme: Theme = {
  name: 'light',
  colors: {
    primary: '#FFB3D9',
    accent: '#FF69B4',
    background: '#FFF0F5',
    text: '#2D1B2E',
    boardBackground: '#FFFFFF',
    cellBackground: '#FFEEF8',
    cellBorder: '#FF69B4',
    buttonBackground: '#FF69B4',
    buttonText: '#FFFFFF',
    buttonHover: '#FF1493',
  },
  fonts: {
    main: '"Press Start 2P", cursive',
    sizes: {
      small: '12px',
      medium: '16px',
      large: '24px',
      xlarge: '32px',
    },
  },
  breakpoints: {
    mobile: '320px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1440px',
  },
};

export const darkTheme: Theme = {
  name: 'dark',
  colors: {
    primary: '#8B3A62',
    accent: '#D63384',
    background: '#1A0D14',
    text: '#F8BBD9',
    boardBackground: '#2D1B2E',
    cellBackground: '#3D2B3E',
    cellBorder: '#D63384',
    buttonBackground: '#D63384',
    buttonText: '#FFFFFF',
    buttonHover: '#B02A5B',
  },
  fonts: {
    main: '"Press Start 2P", cursive',
    sizes: {
      small: '12px',
      medium: '16px',
      large: '24px',
      xlarge: '32px',
    },
  },
  breakpoints: {
    mobile: '320px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1440px',
  },
};
