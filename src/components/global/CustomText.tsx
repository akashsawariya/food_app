import { View, Text, TextStyle, Platform } from 'react-native'
import React, { FC } from 'react'
import { RFValue } from 'react-native-responsive-fontsize';
import { StyleSheet } from 'react-native-unistyles';
import { Colors } from '@unistyles/Constants';

type Variant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'h7'
type PlatformType = 'android' | 'ios'

interface CustomTextProps {
    variant?: Variant;
    fontFamily?:
    "Okra-Bold" |
    "Okra-Regular" |
    "Okra-Black" |
    "Okra-Light" |
    "Okra-Medium";
    fontSize?: number;
    color?: string;
    style?: TextStyle | TextStyle[];
    children?: React.ReactNode;
    numberofLines?: number;
    onLayout?: (event: any) => void
}


const fontSizeMap: Record<Variant, Record<PlatformType, number>> = {
    h1: { android: 24, ios: 22 },
    h2: { android: 22, ios: 20 },
    h3: { android: 20, ios: 18 },
    h4: { android: 18, ios: 16 },
    h5: { android: 16, ios: 15 },
    h6: { android: 14, ios: 13 },
    h7: { android: 12, ios: 11 },
}

const CustomText: FC<CustomTextProps> = ({
    variant, fontFamily = "Okra-Regular", fontSize, style, color, children, numberofLines, onLayout, ...props
}: CustomTextProps) => {

    let computedFontSize: number = Platform.OS === "android" ? RFValue(fontSize || 12) : RFValue(fontSize || 10)

    if (variant && fontSizeMap[variant]) {
        const defaultSize = fontSizeMap[variant][Platform.OS as PlatformType]
        computedFontSize = RFValue(fontSize || defaultSize)
    }

    const fontFamilyStyle = {
        fontFamily
    }

    return (
        <Text onLayout={onLayout} style={[styles.text, { color: color || Colors.text, fontSize: computedFontSize }, fontFamilyStyle, style]} numberOfLines={numberofLines !== undefined ? numberofLines : undefined} {...props} >{children}</Text>
    )
}

const styles = StyleSheet.create({
    text: {
        textAlign: "left"
    }
})

export default CustomText