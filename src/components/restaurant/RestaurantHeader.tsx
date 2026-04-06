import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { restaurantHeaderStyles } from '@unistyles/restuarantStyles'
import { goBack } from '@utils/NavigationUtils'
import Icon from '@components/global/Icon'
import CustomText from '@components/global/CustomText'

const RestaurantHeader = ({ title }: { title: string }) => {
    return (
        <View style={restaurantHeaderStyles.headerContainer}>
            <View style={restaurantHeaderStyles.flexRowGap}>
                <TouchableOpacity onPress={() => goBack()}>
                    <Icon name="chevron-back-outline" iconFamily='Ionicons' size={24} />
                </TouchableOpacity>
                <View>
                    <CustomText fontFamily='Okra-Medium' fontSize={9.5} style={restaurantHeaderStyles.title}>{title}</CustomText>
                    <CustomText fontFamily='Okra-Bold' fontSize={11}>Recommened for you</CustomText>
                </View>
            </View>
            <TouchableOpacity onPress={() => { }}>
                <Icon name="ellipsis-vertical-sharp" iconFamily="Ionicons" size={24} />
            </TouchableOpacity>
        </View>
    )
}

export default RestaurantHeader