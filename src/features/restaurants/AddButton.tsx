import { View, Text, TouchableOpacity } from 'react-native'
import React, { memo, useCallback, useRef } from 'react'
import { foodStyles } from '@unistyles/foodStyles';
import CustomText from '@components/global/CustomText';
import { Colors } from '@unistyles/Constants';
import AnimatedNumbers from "react-native-animated-numbers"
import ScalePress from '@components/ui/ScalePress';
import Icon from '@components/global/Icon';
import { RFValue } from 'react-native-responsive-fontsize';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '@states/reduxHook';
import { addItemsToCart, removeCustomizableItem, removeItemFromCart, selectRestaurantCart, selectRestaurantCartItem } from '@states/reducers/CartSlice';
import CustomModal from '@components/modal/CustomModal';
import AddItemModal from '@components/modal/AddItemModal';
import RepeatItemModal from '@components/modal/RepeatItemModal';
import RemoveItemModal from '@components/modal/RemoveItemModal';


const AddButton = ({ item, restaurant }: { item: any; restaurant: any }) => {
    const dispatch = useDispatch()
    // const cart = null
    const modalRef = useRef<any>(null)

    const openAddModal = () => {
        modalRef?.current?.openModal(
            <AddItemModal
                item={item}
                onClose={() => modalRef?.current.closeModal()}
                restaurant={restaurant}
            />
        )
    }

    const openRepeatModal = () => {
        modalRef?.current?.openModal(
            <RepeatItemModal
                item={item}
                onOpenModal={openAddModal}
                onClose={() => modalRef?.current.closeModal()}
                restaurant={restaurant}
            />
        )
    }

    const openRemovalModal = () => {
        modalRef?.current?.openModal(
            <RemoveItemModal
                item={item}
                onClose={() => modalRef?.current.closeModal()}
                restaurant={restaurant}
            />
        )
    }

    const cart = useAppSelector(selectRestaurantCartItem(restaurant?.id, item?.id)
    )
    const addCartHandler = useCallback(() => {
        if (item?.isCustomizable) {
            if (cart != null) {
                openRepeatModal()
                return
            }
            openAddModal()
        } else {
            dispatch(addItemsToCart({
                restaurant: restaurant,
                item: { ...item, Customization: [] }
            }))
        }
    }, [useDispatch, item, restaurant, cart])


    const removeCartHandler = useCallback(() => {
        if (item?.isCustomizable) {
            if (cart?.Customizations && cart?.Customizations?.length > 1) {
                openRepeatModal()
                return;
            }
            dispatch(
                removeCustomizableItem({
                    restaurant_id: restaurant?.id, // Ensure name matches reducer
                    customizationId: cart?.Customizations![0]?.id, // Passing string ID
                    itemId: item?.id
                })
            )

        } else {
            dispatch(removeItemFromCart({ restaurant_id: restaurant?.id, itemId: item?.id }))
        }
    }, [useDispatch, item, restaurant, cart])

    return (
        <>
            <CustomModal ref={modalRef} />
            <View style={foodStyles.addButtonContainer(cart !== null)}>
                {
                    cart ? (
                        <View style={foodStyles.selectedContainer}>
                            <ScalePress onPress={removeCartHandler}>
                                <Icon iconFamily='Ionicons' name="remove-outline" size={RFValue(13)} />
                            </ScalePress>
                            <AnimatedNumbers includeComma={false} animationDuration={300} animateToNumber={cart?.quantity} fontStyle={foodStyles.animatedCount} />
                            <ScalePress onPress={addCartHandler}>
                                <Icon iconFamily='Ionicons' name="add-circle-outline" size={RFValue(13)} />
                            </ScalePress>
                        </View>
                    ) : (
                        <TouchableOpacity onPress={addCartHandler} style={foodStyles.noSelectionContainer} activeOpacity={0.6} accessibilityLabel="Add item to cart">
                            <CustomText fontFamily='Okra-Bold' variant="h5" color={Colors.primary}>ADD</CustomText>
                            <CustomText variant='h5' color={Colors.primary} style={foodStyles.plusSmallIcon}>+</CustomText>
                        </TouchableOpacity>
                    )}

            </View>
            {item?.isCustomizable && (
                <CustomText fontFamily='Okra-Medium' style={foodStyles.customizeText}>
                    Customizable
                </CustomText>
            )}
        </>
    )
}

export default memo(AddButton)