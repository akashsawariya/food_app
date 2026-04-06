import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { selectRestaurantCartItem } from '@states/reducers/CartSlice'
import { modelStyles } from '@unistyles/modelStyles'
import CustomText from '@components/global/CustomText'
import { Colors } from '@unistyles/Constants'
import MiniFoodCart from '@features/restaurants/MiniFoodCart'

interface RepeatItemModalProps {
    item: any,
    restaurant: any,
    onOpenAddModal: () => void,
    closeModal: () => void
}

const RepeatItemModal = ({ item, restaurant, onOpenAddModal, closeModal }: RepeatItemModalProps) => {
    const cartItem = useSelector(selectRestaurantCartItem(restaurant?.id, item?.id))

    useEffect(() => {
        if (!cartItem) {
            closeModal()
        }
    }, [cartItem])
    return (
        <View>
            <View style={modelStyles.noShadowFooterContainer}>
                <View style={modelStyles.flexRowGap}>
                    <CustomText fontFamily='Okra-Medium' fontSize={13}>
                        Repeat last used customization?
                    </CustomText>
                </View>
            </View>

            <ScrollView contentContainerStyle={modelStyles.scrollContainerWhiteBackground}>
                {cartItem?.customizations?.map((cus, index) => {
                    return (
                        <MiniFoodCart item={item} cus={cus} key={index} restaurant={restaurant} />
                    )
                })}
            </ScrollView>

            <View style={modelStyles.noShadowFooterContainer}>
                <TouchableOpacity onPress={onOpenAddModal}>
                    <CustomText fontFamily='Okra-Bold' color={Colors.active} fontSize={11}>
                        + Add new customization
                    </CustomText>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default RepeatItemModal