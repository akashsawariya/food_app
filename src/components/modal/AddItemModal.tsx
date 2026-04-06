import { View, Text, Image, TouchableOpacity, ScrollView, SafeAreaView } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addCustomizableItem } from '@states/reducers/CartSlice';
import { modelStyles } from '@unistyles/modelStyles';
import CustomText from '@components/global/CustomText';
import Icon from '@components/global/Icon';
import { Colors } from '@unistyles/Constants';
import DottedLine from '@components/ui/DottedLine';
import ScalePress from '@components/ui/ScalePress';
import { RFValue } from 'react-native-responsive-fontsize';
import AnimatedNumber from 'react-native-animated-numbers';
import { homeStyles } from '@unistyles/homeStyles';

interface AddItemModalProps {
    item: any;
    restaurant: any;
    onClose: () => void;
}

function transformSelectedOptions(
    selectedOption: any,
    customizationOptions: any,
) {
    return Object.entries(selectedOption).map(([type, index]) => {
        const customization = customizationOptions?.find(
            (option: any) => option.type === type,
        );

        if (!customization || !customization?.options[index as number]) {
            throw new Error(`Invalid customization type or index for ${type}`);
        }

        return {
            type,
            selectedOption: customization?.options[index as number],
        };
    });
}

const AddItemModal = ({ item, restaurant, onClose }: AddItemModalProps) => {
    const dispatch = useDispatch();
    const [data, setData] = useState({
        quantity: 1,
        price: item?.price,
        selectedOption: {} as Record<string, number>,
    });

    useEffect(() => {
        // const defaultSelectionOption: Record<string, number> = {}
        // let initialPrice = item?.price || 0

        // item?.customizationOptions?.forEach((customization: any) => {
        //     const defaultOptionIndex =  customization?.options?.findIndex((option:any) => option?.price === 0); // Fallback to first if no default marked

        //     // if not found, fallback to first option
        //     const selectedIndex = defaultOptionIndex === -1 ? 0 : defaultOptionIndex

        //     if (defaultOptionIndex !== -1) {
        //         defaultSelectionOption[customization.type] = defaultOptionIndex;
        //         initialPrice += customization?.options[defaultOptionIndex]?.price || 0
        //     }
        // })

        const defaultSelectionOption: Record<string, number> = {};
        let initialPrice = item?.price || 0;

        item?.customizationOptions?.forEach((customization: any) => {
            const defaultOptionIndex = customization?.options?.findIndex(
                (option: any) => option?.price === 0,
            );

            // if not found, fallback to first option
            const selectedIndex = defaultOptionIndex === -1 ? 0 : defaultOptionIndex;

            defaultSelectionOption[customization.type] = selectedIndex;

            initialPrice += customization?.options?.[selectedIndex]?.price || 0;
        });

        setData(prevData => ({
            ...prevData,
            selectedOption: defaultSelectionOption,
            price: initialPrice,
        }));

        console.log('Default Selection:', defaultSelectionOption);
        console.log('Initial Price:', initialPrice);
    }, [item]);

    const calcultePrice = (
        quantity: number,
        selectedOptions: Record<string, number>,
    ) => {
        const basePrice = item?.price || 0;
        let customizationPrice = 0;

        Object.keys(selectedOptions).forEach(type => {
            const optionIndex = selectedOptions[type];
            const optionPrice =
                item?.customizationOptions?.find((c: any) => c.type === type)
                    ?.options?.[optionIndex]?.price || 0;
            customizationPrice += optionPrice;
        });
        return (basePrice + customizationPrice) * quantity;
    };

    const selectOptionHandler = (type: string, index: number) => {
        setData(prevData => {
            const updateSelectedOption = {
                ...prevData.selectedOption,
                [type]: index,
            };
            const updatePrice = calcultePrice(
                prevData?.quantity,
                updateSelectedOption,
            );

            return {
                ...prevData,
                selectedOption: updateSelectedOption,
                price: updatePrice,
            };
        });
    };

    const addCartHandler = () => {
        setData(prevData => ({
            ...prevData,
            quantity: prevData?.quantity + 1,
            price: calcultePrice(prevData?.quantity + 1, prevData?.selectedOption),
        }));
    };

    const removeCartHandler = () => {
        if (data?.quantity > 1) {
            setData(prevData => ({
                ...prevData,
                quantity: prevData.quantity - 1,
                price: calcultePrice(prevData?.quantity - 1, prevData?.selectedOption),
            }));
        } else {
            onClose();
        }
    };

    const addItemIntoCart = async () => {
        const customizationOptions = transformSelectedOptions(
            data?.selectedOption,
            item?.customizationOptions,
        ).sort((a, b) => a.type.localeCompare(b.type));

        const customizedData = {
            restaurant: restaurant,
            item: item,
            customization: {
                quantity: data?.quantity,
                price: data?.price,
                customizationOption: customizationOptions,
            },
        };

        dispatch(addCustomizableItem(customizedData));

        onClose();
    };

    return (
        <View>
            <View style={modelStyles.headerContainer}>
                <View style={modelStyles.flexRowGap}>
                    <Image
                        source={{ uri: item?.image }}
                        style={modelStyles.headerImage}
                    />
                    <CustomText fontFamily="Okra-Medium" fontSize={12}>
                        {item?.name}
                    </CustomText>
                </View>
                <View style={modelStyles.flexRowGap}>
                    <TouchableOpacity style={modelStyles.icon}>
                        <Icon
                            name="bookmark-outline"
                            iconFamily="Ionicons"
                            color={Colors.primary}
                            size={16}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity style={modelStyles.icon}>
                        <Icon
                            name="share-outline"
                            iconFamily="Ionicons"
                            color={Colors.primary}
                            size={16}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView contentContainerStyle={modelStyles.scrollContainer}>
                {item?.customizationOptions?.map(
                    (customization: any, index: number) => {
                        return (
                            <View style={modelStyles.subContainer} key={index}>
                                <CustomText fontFamily="Okra-Medium">
                                    {customization?.type}
                                </CustomText>
                                <CustomText fontFamily="Okra-Medium" variant="h7" color="#888">
                                    {customization?.required
                                        ? 'Required * Select any 1 option'
                                        : `Add on your ${customization?.type}`}
                                </CustomText>
                                <DottedLine />

                                {customization?.options?.map((option: any, i: number) => {
                                    return (
                                        <TouchableOpacity key={i} style={modelStyles.optionContainer} onPress={() => selectOptionHandler(customization?.type, i)}>
                                            <CustomText fontFamily="Okra-Medium" fontSize={11}>
                                                {option?.name}
                                            </CustomText>
                                            {/* <Icon
                                                name={
                                                    data?.selectedOption[customization.type] === i
                                                        ? 'radiobox-marked'
                                                        : 'radiobox-blank'
                                                }
                                                iconFamily="MaterialCommunityIcons"
                                                color={
                                                    data?.selectedOption[customization.type] === i
                                                        ? Colors.active
                                                        : '#888'
                                                }
                                                size={16}
                                            /> */}

                                            <View style={modelStyles.flexRowGap}>
                                                <CustomText fontFamily="Okra-Medium" fontSize={11}>
                                                    ₹{option?.price}
                                                </CustomText>
                                                <Icon
                                                    name={
                                                        data?.selectedOption[customization.type] === i
                                                            ? 'radio-button-on'
                                                            : 'radio-button-off'
                                                    }
                                                    iconFamily="Ionicons"
                                                    color={
                                                        data?.selectedOption[customization.type] === i
                                                            ? Colors.active
                                                            : '#888'
                                                    }
                                                    size={16}
                                                />
                                            </View>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        );
                    },
                )}
            </ScrollView>

            <View style={modelStyles.footerContainer}>
                <View style={modelStyles.selectedContainer}>
                    <ScalePress onPress={removeCartHandler}>
                        <Icon iconFamily='Ionicons' name="remove" color={Colors.active} size={RFValue(13)} />
                    </ScalePress>
                    <AnimatedNumber includeComma={false} animationDuration={300} animateToNumber={data?.quantity} fontStyle={modelStyles.animatedCount} />
                    <ScalePress onPress={addCartHandler}>
                        <Icon iconFamily='Ionicons' name="add-sharp" color={Colors.active} size={RFValue(13)} />
                    </ScalePress>
                </View>
                <TouchableOpacity style={modelStyles.addButtonContainer} onPress={addItemIntoCart}>
                    <CustomText color="#fff" fontFamily='Okra-Medium' variant='h5'>Add Item - ₹{data?.price}</CustomText>
                </TouchableOpacity>
                <SafeAreaView />
            </View>
        </View>
    );
};

export default AddItemModal;
