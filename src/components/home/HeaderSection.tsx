import { View, Text } from 'react-native';
import React from 'react';
import LocationHeader from './LocationHeader';
import Searchbar from './Searchbar';

const HeaderSection = () => {
  return (
    <View>
      <LocationHeader />
      <Searchbar />
    </View>
  );
};

export default HeaderSection;
