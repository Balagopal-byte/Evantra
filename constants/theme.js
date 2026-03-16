export const COLORS = {
  // Primary palette
  primary: '#7C3AED',
  primaryLight: '#A78BFA',
  primaryDark: '#5B21B6',

  // Accent
  accent: '#F472B6',
  accentLight: '#FBCFE8',

  // Background - deep dark
  background: '#0F0A1E',
  surface: '#1A1333',
  surfaceLight: '#241D3D',
  card: '#1E1738',

  // Text
  text: '#FFFFFF',
  textSecondary: '#A0A0B8',
  textMuted: '#6B6B80',

  // Categories
  technical: '#3B82F6',
  cultural: '#EC4899',
  workshop: '#10B981',
  sports: '#F59E0B',
  business: '#8B5CF6',

  // Status
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',

  // Utility
  border: '#2D2650',
  overlay: 'rgba(15, 10, 30, 0.85)',
  white: '#FFFFFF',
  black: '#000000',
};

export const CATEGORIES = ['All', 'Technical', 'Cultural', 'Workshop', 'Sports', 'Business'];

export const CATEGORY_COLORS = {
  Technical: COLORS.technical,
  Cultural: COLORS.cultural,
  Workshop: COLORS.workshop,
  Sports: COLORS.sports,
  Business: COLORS.business,
};

export const SHADOWS = {
  small: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  large: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const FONTS = {
  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 18,
    xl: 22,
    xxl: 28,
    hero: 34,
  },
  weights: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    heavy: '800',
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 100,
};
