/**
 * ELM Theme Configuration
 * Colors extracted from the ELM logo
 * 
 * Logo Colors:
 * - Purple: #8B5CF6 (main purple from logo)
 * - Blue: #3B82F6 (cyan/blue from logo)
 * - Orange: #F97316 (orange accent from logo)
 * - Navy: #1E293B (dark navy from "elm" text)
 */

export const theme = {
  colors: {
    // Primary Brand Colors
    primary: {
      purple: '#8B5CF6',
      purpleLight: '#A78BFA',
      purpleDark: '#7C3AED',
      purpleHover: '#7C3AED',
    },
    
    secondary: {
      blue: '#3B82F6',
      blueLight: '#60A5FA',
      blueDark: '#2563EB',
      cyan: '#06B6D4',
    },
    
    accent: {
      orange: '#F97316',
      orangeLight: '#FB923C',
      orangeDark: '#EA580C',
    },
    
    // Neutral Colors
    navy: {
      50: '#F8FAFC',
      100: '#F1F5F9',
      200: '#E2E8F0',
      300: '#CBD5E1',
      400: '#94A3B8',
      500: '#64748B',
      600: '#475569',
      700: '#334155',
      800: '#1E293B', // Main navy from logo
      900: '#0F172A',
    },
    
    // UI Colors
    background: {
      main: '#FFFFFF',
      secondary: '#F8FAFC',
      dark: '#1E293B',
      gradient: 'linear-gradient(135deg, #8B5CF6 0%, #3B82F6 100%)',
    },
    
    text: {
      primary: '#1E293B',
      secondary: '#64748B',
      light: '#94A3B8',
      white: '#FFFFFF',
    },
    
    // Status Colors
    status: {
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
    },
  },
  
  // Gradient Utilities
  gradients: {
    primary: 'from-purple-500 to-blue-500',
    primaryLight: 'from-purple-50 to-blue-50',
    accent: 'from-orange-500 to-purple-500',
    dark: 'from-navy-800 to-navy-900',
  },
  
  // Spacing
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
  },
  
  // Border Radius
  radius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    '2xl': '1.5rem',
    full: '9999px',
  },
  
  // Shadows
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
    '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  },
};

// Tailwind CSS class utilities based on theme
export const tw = {
  // Background colors
  bg: {
    primary: 'bg-[#8B5CF6]',
    primaryHover: 'hover:bg-[#7C3AED]',
    secondary: 'bg-[#3B82F6]',
    accent: 'bg-[#F97316]',
    navy: 'bg-[#1E293B]',
    navyLight: 'bg-[#334155]',
  },
  
  // Text colors
  text: {
    primary: 'text-[#8B5CF6]',
    secondary: 'text-[#3B82F6]',
    accent: 'text-[#F97316]',
    navy: 'text-[#1E293B]',
    gray: 'text-[#64748B]',
  },
  
  // Border colors
  border: {
    primary: 'border-[#8B5CF6]',
    secondary: 'border-[#3B82F6]',
    gray: 'border-[#E2E8F0]',
  },
  
  // Button styles
  button: {
    primary: 'bg-[#8B5CF6] hover:bg-[#7C3AED] text-white',
    secondary: 'bg-[#3B82F6] hover:bg-[#2563EB] text-white',
    accent: 'bg-[#F97316] hover:bg-[#EA580C] text-white',
    outline: 'border-2 border-[#8B5CF6] text-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-white',
  },
  
  // Gradient backgrounds
  gradient: {
    primary: 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]',
    primaryBr: 'bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6]',
    secondary: 'bg-gradient-to-br from-[#3B82F6] to-[#06B6D4]',
    light: 'bg-gradient-to-br from-purple-50 to-blue-50',
    accent: 'bg-gradient-to-r from-[#F97316] to-[#8B5CF6]',
  },
};

export default theme;
