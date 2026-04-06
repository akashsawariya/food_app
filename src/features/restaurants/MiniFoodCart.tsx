import { View, Text, Image, TouchableOpacity } from 'react-native'
import React, { memo, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addCustomizableItem, removeCustomizableItem, selectRestaurantCartItem } from '@states/reducers/CartSlice';
import EditItemModal from './EditItemModal';
import CustomModal from '@components/modal/CustomModal';
import { modelStyles } from '@unistyles/modelStyles';
import CustomText from '@components/global/CustomText';

interface MiniFoodCartProps {
    item: any;
    cus: any;
    restaurant: any;
}

const MiniFoodCart = ({ item, cus, restaurant }: MiniFoodCartProps) => {
    const dispatch = useDispatch()
    const cartItem = useSelector(selectRestaurantCartItem(restaurant?.id, item?.id))
    const modalRef = useRef<any>(null);

    const openEditModal = () => {
        modalRef?.current?.openModal(
            <EditItemModal item={item} cus={cus} restaurant={restaurant} onClose={() => modalRef?.current?.closeModal()} />
        )
    }

    const addCartHandler = (cus: any) => {
        const data = {
            restaurant: restaurant,
            item: item,
            customization: {
                quantity: 1,
                price: cus?.price,
                customizationOptions: cus?.customizationOptions
            }
        }

        dispatch(addCustomizableItem(data))
    }

    const removeCartHandler = (cus: any) => {
        dispatch(
            removeCustomizableItem({
                restaurant_id: restaurant?.id,
                customizationId: cus?.id,
                itemId: item?.id
            })
        )
    }

    return (
        <>
            <CustomModal ref={modalRef} />
            <View style={modelStyles.flexRowItemBaseline}>
                <View style={modelStyles.flexRowGapBaseline}>
                    <Image style={modelStyles.vegIcon} source={cartItem?.isVeg ? require('@assets/icons/veg.png') : require('@assets/icons/non_veg.png')} />
                    <View >

                        <CustomText fontFamily='Okra-Bold'>{cartItem?.name}</CustomText>
                        <CustomText fontFamily='Okra-Medium'>{cartItem?.price}</CustomText>
                        <CustomText style={modelStyles.selectedOptions}>
                            {cus?.customization?.map((i: any, idx: number) => {
                                return (
                                    <CustomText key={idx} fontFamily='Okra-Medium' fontSize={9}>
                                        {i?.selectedOption?.name}
                                    </CustomText>
                                )
                            })}
                        </CustomText>

                        <TouchableOpacity style={modelStyles.flexRow} onPress={openEditModal}>
                            <CustomText fontFamily='Okra-Medium' color="#444" fontSize={9}>
                                Edit
                            </CustomText>

                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </>
    )
}

export default memo(MiniFoodCart)