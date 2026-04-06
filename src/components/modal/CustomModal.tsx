import { View, Text, StyleSheet, Platform, Modal, TouchableOpacity } from 'react-native'
import React, { forwardRef, useImperativeHandle, useState } from 'react'
import { screenHeight, screenWidth } from '@unistyles/Constants'
import { restaurantHeaderStyles } from '@unistyles/restuarantStyles';
import { BlurView } from "@react-native-community/blur";
import Icon from '@components/global/Icon';


const CustomModal = forwardRef((props, ref) => {
    // const insets = useSafeAreaInsets()
    const [visible, setVisible] = useState(false)
    const [content, setContent] = useState(null)

    useImperativeHandle(ref, () => ({
        openModal: (data: any) => {
            setContent(data)
            setVisible(true)
        },
        closeModal: () => {
            setVisible(false)
        }
    }));
    return (
        <Modal
            transparent
            visible={visible}
            animationType='slide'
            onRequestClose={() => setVisible(false)}
        >
            {/* {
                Platform.OS === 'ios' && (
                    <BlurView style={styles.absolute} blurType='light' blurAmount={40} />
                )
            } */}
            {/* <BlurView
                style={styles.absolute}
                blurType="light"
                blurAmount={10}
                reducedTransparencyFallbackColor="white"
            /> */}
            <View style={styles.modalContainer}>
                <View style={[styles.contentContiner, {
                    // paddingBottom: insets.bottom, // Fills the bottom gap
                    // backgroundColor: '#fff',      // Ensures the color matches your modal
                    // borderTopLeftRadius: 20,      // Move radius here for better look
                    // borderTopRightRadius: 20
                }]}>
                    <TouchableOpacity onPress={() => setVisible(false)} style={styles.closeIcon}>
                        <Icon iconFamily='Ionicons' name="close" size={24} color='#fff' />
                    </TouchableOpacity>

                    {
                        content ? (
                            <View style={styles.modalContent}>
                                {content}
                            </View>
                        ) : (

                            <View>
                                <Text style={styles.placeholderText}>
                                    No Content Provided
                                </Text>
                            </View>
                        )
                    }
                </View>
            </View>
        </Modal>
    )
});


const styles = StyleSheet.create({
    modalContent: {
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        overflow: 'hidden',
        backgroundColor: "#fff",
        // backgroundColor: "red",
        maxHeight: screenHeight * 0.7,
        minHeight: 150,
        width: "100%",
        zIndex: 999
    },
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end'

    },
    contentContiner: {
        width: "100%",
        maxHeight: screenHeight * 0.7,
        // backgroundColor: "red",
        minHeight: 150,
        borderRadius: 10,
        paddingBottom: 100,      // Add extra padding at the bottom
        marginBottom: -100,
    },
    placeholderText: {
        textAlign: 'center',
        color: '#666',
        fontFamily: 'Okra-Medium'
    },
    closeIcon: {
        position: "absolute",
        top: -60,
        justifyContent: "center",
        alignSelf: "center",
        borderRadius: 200,
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 10,
        zIndex: 1
    },
    absolute: {
        position: "absolute",
        width: "100%",
        height: "100%"
    }
})

export default CustomModal