import { View, Text, Platform, FlatList } from 'react-native';
import React from 'react';
import { useRoute } from '@react-navigation/native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { restaurantHeaderStyles } from '@unistyles/restuarantStyles';
import CustomSafeAreaView from '@components/global/CustomSafeAreaView';
import SortingAndFilters from '@components/home/SortingAndFilters';
import { restaurantItemsData, restaurantsItemfiltersOption } from '@utils/dummyData';
import RestaurantHeader from '@components/restaurant/RestaurantHeader';
import DottedLine from '@components/ui/DottedLine';
import FoodCard from './FoodCard';

const RestaurantScreen = () => {
  const router = useRoute() as any;
  const restaurant = router?.params?.item;
  const insets = useSafeAreaInsets()

  const renderItem = ({ item }: any) => {
    return (
      <FoodCard item={item} restaurant={restaurant} />
    )
  }

  return (
    <>
      <View style={{ height: Platform.OS === 'android' ? insets.top : 0 }} />
      <CustomSafeAreaView>
        <RestaurantHeader title={restaurant?.name} />
        <View style={restaurantHeaderStyles.sortingContainer}>
          <SortingAndFilters menuTitle='Filter' options={restaurantsItemfiltersOption} />
        </View>
        <FlatList
          data={restaurantItemsData}
          renderItem={renderItem}
          scrollEventThrottle={16}
          keyExtractor={item => item?.id}
          ItemSeparatorComponent={() => (
            <View style={restaurantHeaderStyles.mainPadding}>
              <DottedLine />
            </View>
          )}
          contentContainerStyle={restaurantHeaderStyles.scrollContainer}
        />
      </CustomSafeAreaView>
    </>
  );
};

export default RestaurantScreen;
