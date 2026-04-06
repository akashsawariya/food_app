import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import CustomText from '@components/global/CustomText'
import Icon from '@components/global/Icon'
import { RFValue } from 'react-native-responsive-fontsize'

type BackToTopButtonProps = {
    onPress: () => void;
  };


const BackToTopButton = ({ onPress }: BackToTopButtonProps) => {
  return (
    <TouchableOpacity
        onPress={onPress}
        style={{flexDirection:"row",alignItems:"center",gap:6}}
    >
        <Icon name="arrow-up-circle-outline" iconFamily='Ionicons' color='#fff' size={RFValue(12)}/>
        <CustomText variant='h6' style={{color:"#fff"}} fontFamily='Okra-Bold'>
            Back to top
        </CustomText>
    </TouchableOpacity>
  )
}

export default BackToTopButton