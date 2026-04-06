import React from 'react';
import { View, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import CustomText from '@components/global/CustomText';
import Icon from '@components/global/Icon';
import { RFValue } from 'react-native-responsive-fontsize';
import { filterStyles } from '@unistyles/filterStyles';
import { Colors } from '@unistyles/Constants';

type SortingAndFiltersProps = {
    menuTitle: string;
    options: Record<string, any>
};

const SortingAndFilters = ({ menuTitle, options }: SortingAndFiltersProps) => {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={filterStyles.filterBar}
        >
            <TouchableOpacity style={filterStyles.filterItem}>
                <View style={{ transform: [{ rotate: '90deg' }] }}>
                    <Icon name="filter-outline" iconFamily='Ionicons' size={16} color={Colors.text} />
                </View>
                <CustomText fontSize={11} fontFamily='Okra-Medium'>{menuTitle}</CustomText>
                <Icon name="caret-down" iconFamily='Ionicons' size={16} color={Colors.text} />
            </TouchableOpacity>

            {options?.map((i: string, index: number) => {
                return (
                    <TouchableOpacity key={index} style={filterStyles.filterItem}>
                        <CustomText fontFamily='Okra-Medium' fontSize={11}>{i}</CustomText>
                    </TouchableOpacity>
                )
            })}
        </ScrollView>
    );
};

export default SortingAndFilters;
