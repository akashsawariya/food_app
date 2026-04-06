import { Colors } from '@unistyles/Constants';
import React from 'react';
import { View, ViewStyle, SafeAreaView, StyleSheet } from 'react-native';

interface CustomSafeAreaViewProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

const CustomSafeAreaView = ({ children, style }: CustomSafeAreaViewProps) => {

    return (
        <View style={[styles.container, style]}>
            <SafeAreaView />
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background
    },
});

export default CustomSafeAreaView;