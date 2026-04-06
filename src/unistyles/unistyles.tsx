import { StyleSheet } from 'react-native-unistyles';
import { Colors, darkWeatherColors, Fonts, lightColors } from './Constants';
import { RFValue } from 'react-native-responsive-fontsize';
import { Dimensions } from 'react-native';

export const RV = (number: number) => RFValue(number)

export const defaultTheme = {
    colors: Colors,
    margins: {
        sm: RV(4),
        md: RV(8),
        lg: RV(16),
        xl: RV(24),
    },
    device: {
        width: Dimensions.get('screen').width,
        height: Dimensions.get('screen').height,
    },
    fonts: Fonts,
    fontSize: {
        xxs: RV(10),
        xs: RV(12),
        sm: RV(14),
        md: RV(16),
        lg: RV(18),
        xl: RV(20),
        xxl: RV(24),
        xxxl: RV(28),
        base: RV(16),
    },
    border: {
        xl: 50,
        sm: 15,
        md: 10,
        xs: 10,
        lg: 12,
        full: 200
    }
} as const;

// --- LIGHT THEME ---
export const lightTheme = {
    ...defaultTheme,
    colors: {
        ...Colors,
        background: '#fff',
        text: '#222',
        card: '#F4F6FC',
        gradient: lightColors, // Your light array
    }
}

// --- DARK THEME ---
export const darkTheme = {
    ...defaultTheme,
    colors: {
        ...Colors,
        background: '#121212', // Dark background
        text: '#ffffff',       // White text
        card: '#18171C',       // Darker secondary
        gradient: darkWeatherColors, // Your dark array
    }
}

declare module 'react-native-unistyles' {
    export interface UnistylesThemes {
        light: typeof lightTheme,
        dark: typeof darkTheme
    }
}

StyleSheet.configure({
    themes: {
        light: lightTheme,
        dark: darkTheme,
    },
    settings: {
        adaptiveThemes: true, // Auto-switches based on Phone Settings
    }
});
