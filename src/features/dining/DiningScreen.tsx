import { View, Text, Image } from 'react-native';
import React from 'react';
import { emptyStyles } from '@unistyles/emptyStyles';

const DiningScreen = () => {
  return (
    <View style={emptyStyles.container(false)}>
      <Image
        source={require('@assets/images/coming_soon.jpg')}
        style={emptyStyles.emptyImage}
      />
    </View>
  );
};

export default DiningScreen;
