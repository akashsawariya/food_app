import {
  View,
  Text,
  SectionList,
  NativeSyntheticEvent,
  NativeScrollEvent,
  ViewToken,
} from 'react-native';
import React, { useRef, useState } from 'react';
import ExploreList from '@components/list/ExploreList';
import RestaurantsList from '@components/list/RestaurantsList';
import { useSharedState } from '@features/tabs/SharedContext';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { homeStyles } from '@unistyles/homeStyles';
import { restaurantStyles } from '@unistyles/restuarantStyles';
import BackToTopButton from '@components/ui/BackToTopButton';
import { filtersOption } from '@utils/dummyData';
import SortingAndFilters from '@components/home/SortingAndFilters';

const sectionedData = [
  { title: 'Explore', data: [{}], renderItem: () => <ExploreList /> },
  { title: 'Restaurants', data: [{}], renderItem: () => <RestaurantsList /> },
];
const MainList = () => {
  const { scrollYGlobal, scrollToTop, scrollY } = useSharedState();
  const previousScrollYTopButton = useRef<number>(0);
  const prevScrollY = useRef(0);
  const sectionListRef = useRef<SectionList>(null);

  const [isRestaurantVisible, setIsRestaurantVisible] = useState(false);
  const [isNearEnd, setisNearEnd] = useState(false);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const currectScrollY = event?.nativeEvent?.contentOffset?.y;
    const isScrollingDown = currectScrollY > prevScrollY?.current;

    scrollY.value = isScrollingDown
      ? withTiming(1, { duration: 300 })
      : withTiming(0, { duration: 300 });

    scrollYGlobal.value = currectScrollY;
    prevScrollY.current = currectScrollY;

    const containerHeight = event.nativeEvent.contentSize.height;
    const layoutHeight = event?.nativeEvent?.layoutMeasurement?.height;
    const offset = event?.nativeEvent?.contentOffset?.y;

    setisNearEnd(offset + layoutHeight >= containerHeight - 500);
  };

  const handleScrollToTop = async () => {
    scrollToTop();
    sectionListRef.current?.scrollToLocation({
      sectionIndex: 0,
      itemIndex: 0,
      animated: true,
      viewPosition: 0,
    });
  };

  const backToTopStyle = useAnimatedStyle(() => {
    const isScrollingUp =
      scrollYGlobal?.value < previousScrollYTopButton.current &&
      scrollYGlobal.value > 180;

    const opacity = withTiming(
      isScrollingUp && (isRestaurantVisible || isNearEnd) ? 1 : 0,
      { duration: 300 },
    );

    const translateY = withTiming(
      isScrollingUp && (isRestaurantVisible || isNearEnd) ? 0 : 10,
      { duration: 300 },
    );

    previousScrollYTopButton.current = scrollYGlobal.value;

    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  const viewabilityConfig = {
    viewAreaCoveragePercentThreshold: 80,
  };

  const onViewableItemsChanged = ({
    viewableItems,
  }: {
    viewableItems: Array<ViewToken>;
  }) => {
    const restaurantsVisible = viewableItems.some(
      item => item?.section?.title === "Restaurants" && item?.isViewable,
    );
    setIsRestaurantVisible(restaurantsVisible);
  };

  console.log("Hello 12345")
  return (
    <>
      <Animated.View style={[restaurantStyles.backToTopButton, backToTopStyle]}>
        <BackToTopButton onPress={handleScrollToTop} />
      </Animated.View>
      <SectionList
        overScrollMode='always'
        onScroll={handleScroll}
        ref={sectionListRef}
        scrollEventThrottle={16}
        bounces={false}
        nestedScrollEnabled
        sections={sectionedData}
        showsVerticalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={restaurantStyles.listContainer}
        stickySectionHeadersEnabled={true}
        viewabilityConfig={viewabilityConfig}
        onViewableItemsChanged={onViewableItemsChanged}
        renderSectionHeader={({ section }: any) => {
          if (section.title !== 'Restaurants') {
            return null;
          }

          return (
            <Animated.View style={[(isRestaurantVisible || isNearEnd) ? restaurantStyles.shadowBottom : {}]}>
              <SortingAndFilters menuTitle="Sort" options={filtersOption} />
            </Animated.View>
          );
        }}
      />
    </>
  );
};

export default MainList;
