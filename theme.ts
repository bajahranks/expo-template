import { lightColors, darkColors } from '~/constants/Colors';

const sharedColors = {
  azureRadiance: '#007AFF',
  limedSpruce: '#38434D',
  cornflowerBlue: '#6366F1',
  astral: '#2E78B7',
} as const;

export const lightTheme = {
  colors: {
    ...sharedColors,
    ...lightColors,
    typography: '#000000',
  },
  margins: {
    sm: 2,
    md: 4,
    lg: 8,
    xl: 12,
  },
  gap: (v: number) => v * 8
} as const;

export const darkTheme = {
  colors: {
    ...sharedColors,
    ...darkColors,
    typography: '#ffffff',
  },
  margins: {
    sm: 2,
    md: 4,
    lg: 8,
    xl: 12,
  },
  gap: (v: number) => v * 8
} as const;
