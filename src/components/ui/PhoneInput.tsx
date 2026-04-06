import { View, Text, Pressable, TextInput } from 'react-native';
import React from 'react';
import { phoneStyles } from '@unistyles/phoneStyles';
import Icon from '@components/global/Icon';
import { Colors } from '@unistyles/Constants';
import CustomText from '@components/global/CustomText';

interface PhoneInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
}

const PhoneInput = ({
  value,
  onChangeText,
  onBlur,
  onFocus,
}: PhoneInputProps) => {
  return (
    <View style={phoneStyles.container}>
      <Pressable style={phoneStyles.countryPickerContainer}>
        <CustomText variant="h2">🇮🇳</CustomText>
        <Icon
          iconFamily="Ionicons"
          name="caret-down-sharp"
          color={Colors.lightText}
          size={18}
        />
      </Pressable>

      <View style={phoneStyles.phoneInputContainer}>
        <CustomText fontFamily="Okra-Bold">+91</CustomText>
        <TextInput
          placeholder="Enter Mobile Number"
          keyboardType="phone-pad"
          maxLength={10}
          value={value}
          placeholderTextColor={Colors.lightText}
          onChangeText={onChangeText}
          onBlur={onBlur}
          onFocus={onFocus}
          style={phoneStyles.input}
        />
      </View>
    </View>
  );
};

export default PhoneInput;
