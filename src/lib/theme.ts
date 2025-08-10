import { extendTheme, type ThemeConfig } from '@chakra-ui/react';

const config: ThemeConfig = {
  initialColorMode: 'dark',
  useSystemColorMode: false,
};

const theme = extendTheme({
  config,
  colors: {
    brand: {
      50: '#f5f3ff',
      100: '#ede9fe',
      200: '#ddd6fe',
      300: '#c4b5fd',
      400: '#a78bfa',
      500: '#8b5cf6',
      600: '#7c3aed',
      700: '#6d28d9',
      800: '#5b21b6',
      900: '#4c1d95',
    },
    accent: {
      purple: '#8b5cf6',
      blue: '#3b82f6',
      cyan: '#06b6d4',
      green: '#10b981',
      yellow: '#f59e0b',
      pink: '#ec4899',
    },
    glass: {
      light: 'rgba(255, 255, 255, 0.1)',
      medium: 'rgba(255, 255, 255, 0.15)',
      dark: 'rgba(0, 0, 0, 0.1)',
    },
  },
  fonts: {
    heading: `'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif`,
    body: `'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif`,
    mono: `'JetBrains Mono', SFMono-Regular, Menlo, Monaco, Consolas, monospace`,
  },
  fontSizes: {
    xs: '0.75rem',
    sm: '0.875rem',
    md: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem',
    '7xl': '4.5rem',
  },
  space: {
    px: '1px',
    0.5: '0.125rem',
    1: '0.25rem',
    1.5: '0.375rem',
    2: '0.5rem',
    2.5: '0.625rem',
    3: '0.75rem',
    3.5: '0.875rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    7: '1.75rem',
    8: '2rem',
    9: '2.25rem',
    10: '2.5rem',
    12: '3rem',
    14: '3.5rem',
    16: '4rem',
    20: '5rem',
    24: '6rem',
    28: '7rem',
    32: '8rem',
    36: '9rem',
    40: '10rem',
    44: '11rem',
    48: '12rem',
    52: '13rem',
    56: '14rem',
    60: '15rem',
    64: '16rem',
    72: '18rem',
    80: '20rem',
    96: '24rem',
  },
  radii: {
    none: '0',
    sm: '0.375rem',
    base: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    full: '9999px',
  },
  shadows: {
    xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    sm: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    base: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    md: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    lg: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    xl: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '2xl': '0 35px 60px -15px rgba(0, 0, 0, 0.3)',
    glow: '0 0 20px rgba(139, 92, 246, 0.6)',
    'glow-sm': '0 0 10px rgba(139, 92, 246, 0.4)',
    'glow-lg': '0 0 30px rgba(139, 92, 246, 0.8)',
    glass: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 'medium',
        borderRadius: 'lg',
        transition: 'all 0.2s ease',
        _hover: {
          transform: 'translateY(-2px)',
          shadow: 'lg',
        },
        _active: {
          transform: 'translateY(0)',
          shadow: 'base',
        },
      },
      variants: {
        solid: {
          bg: 'brand.500',
          color: 'white',
          _hover: {
            bg: 'brand.600',
            shadow: 'glow-sm',
          },
        },
        gradient: {
          bgGradient: 'linear(to-r, brand.400, accent.blue)',
          color: 'white',
          _hover: {
            bgGradient: 'linear(to-r, brand.500, accent.blue)',
            shadow: 'glow',
          },
        },
        glass: (props: any) => ({
          bg: props.colorMode === 'dark' ? 'glass.light' : 'glass.dark',
          backdropFilter: 'blur(10px)',
          border: '1px solid',
          borderColor: props.colorMode === 'dark' ? 'whiteAlpha.200' : 'blackAlpha.200',
          _hover: {
            bg: props.colorMode === 'dark' ? 'glass.medium' : 'glass.dark',
            borderColor: props.colorMode === 'dark' ? 'whiteAlpha.300' : 'blackAlpha.300',
          },
        }),
      },
    },
    Card: {
      baseStyle: (props: any) => ({
        container: {
          borderRadius: 'xl',
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          bg: props.colorMode === 'dark' ? 'gray.800' : 'white',
          border: '1px solid',
          borderColor: props.colorMode === 'dark' ? 'whiteAlpha.100' : 'gray.200',
          _hover: {
            shadow: props.colorMode === 'dark' ? 'glass' : 'lg',
            borderColor: props.colorMode === 'dark' ? 'whiteAlpha.300' : 'gray.300',
          },
        },
      }),
      variants: {
        glass: (props: any) => ({
          container: {
            bg: props.colorMode === 'dark' ? 'glass.light' : 'glass.dark',
            backdropFilter: 'blur(20px)',
            border: '1px solid',
            borderColor: props.colorMode === 'dark' ? 'whiteAlpha.200' : 'blackAlpha.100',
          },
        }),
        gradient: {
          container: {
            bgGradient: 'linear(135deg, brand.500, accent.blue)',
            color: 'white',
            border: 'none',
          },
        },
      },
    },
    Badge: {
      baseStyle: {
        borderRadius: 'full',
        px: 3,
        py: 1,
        fontSize: 'xs',
        fontWeight: 'semibold',
        textTransform: 'uppercase',
      },
      variants: {
        solid: {
          bg: 'brand.500',
          color: 'white',
        },
        subtle: {
          bg: 'brand.100',
          color: 'brand.800',
        },
        gradient: {
          bgGradient: 'linear(to-r, brand.400, accent.blue)',
          color: 'white',
        },
      },
    },
    Input: {
      variants: {
        filled: (props: any) => ({
          field: {
            bg: props.colorMode === 'dark' ? 'whiteAlpha.100' : 'gray.100',
            borderRadius: 'lg',
            _hover: {
              bg: props.colorMode === 'dark' ? 'whiteAlpha.200' : 'gray.200',
            },
            _focus: {
              bg: props.colorMode === 'dark' ? 'whiteAlpha.300' : 'gray.100',
              borderColor: 'brand.500',
            },
          },
        }),
      },
    },
    Tabs: {
      variants: {
        enclosed: {
          tablist: {
            borderBottom: 'none',
          },
          tab: {
            borderRadius: 'lg lg 0 0',
            fontWeight: 'medium',
            _selected: {
              color: 'brand.500',
              borderColor: 'brand.500',
              borderBottomColor: 'transparent',
            },
          },
        },
      },
    },
  },
  styles: {
    global: (props: any) => ({
      body: {
        bg: props.colorMode === 'dark' ? 'gray.900' : 'gray.50',
        color: props.colorMode === 'dark' ? 'gray.100' : 'gray.900',
      },
      '*::selection': {
        bg: 'brand.500',
        color: 'white',
      },
      '::-webkit-scrollbar': {
        width: '8px',
        height: '8px',
      },
      '::-webkit-scrollbar-track': {
        bg: props.colorMode === 'dark' ? 'gray.800' : 'gray.100',
      },
      '::-webkit-scrollbar-thumb': {
        bg: props.colorMode === 'dark' ? 'whiteAlpha.300' : 'gray.400',
        borderRadius: 'full',
      },
      '::-webkit-scrollbar-thumb:hover': {
        bg: props.colorMode === 'dark' ? 'whiteAlpha.400' : 'gray.500',
      },
    }),
  },
});

export default theme;