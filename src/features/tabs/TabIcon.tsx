import Delivery from '@assets/tabicons/delivery.png';
import DeliveryFocused from '@assets/tabicons/delivery_focused.png';
import Reorder from '@assets/tabicons/reorder.png';
import ReorderFocused from '@assets/tabicons/reorder_focused.png';
import Live from '@assets/tabicons/live.png';
import LiveFocused from '@assets/tabicons/live_focused.png';
import Dining from '@assets/tabicons/dining.png';
import DiningFocused from '@assets/tabicons/dining_focused.png';

import CustomText from '@components/global/CustomText';
import { Colors } from '@unistyles/Constants';
import { FC, memo } from 'react';
import { Image, TextStyle, View, ViewStyle } from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import { useAppSelector } from '@states/reduxHook';

interface TabProps {
  name: string;
}

interface IconProp {
  name: string;
}

interface TabIconProps {
  focused: boolean;
}
const iconWrapper: ViewStyle = {
  width: 24,
  height: 24,
  alignItems: 'center',
  justifyContent: 'center',
};

const styles = {
  width: RFValue(18),
  height: RFValue(18),
  // width: 18,
  // height: 18,
};

const tabStyles: ViewStyle = {
  // flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
};

const textStyleInActive: TextStyle = {
  textAlign: 'center',
  marginTop: 4,
  color: Colors.lightText,
  fontSize: RFValue(9.5),
};

const textStyleActive: TextStyle = {
  textAlign: 'center',
  marginTop: 4,
  color: Colors.active,
  fontSize: RFValue(9.5),
};

const TabIcon: FC<TabProps> = memo(({ name }) => {
  console.log('TABICON', name);
  return (
    <View style={tabStyles}>
      <Image
        source={
          name === 'Delivery'
            ? Delivery
            : name === 'Dining'
            ? Dining
            : name === 'Reorder'
            ? Reorder
            : Live
        }
        style={styles}
      />
      <CustomText style={textStyleActive}>{name}</CustomText>
    </View>
  );
});

const TabIconFocused: FC<TabProps> = memo(({ name }) => {
  const isVegMode = useAppSelector(state => state.user.isVegMode);

  return (
    <View style={tabStyles}>
      <Image
        source={
          name === 'Delivery'
            ? DeliveryFocused
            : name === 'Dining'
            ? DiningFocused
            : name === 'Reorder'
            ? ReorderFocused
            : LiveFocused
        }
        style={[
          styles,
          {
            tintColor:
              name === 'Live'
                ? undefined
                : isVegMode
                ? Colors.active
                : Colors.primary,
          },
        ]}
      />
      <CustomText style={textStyleActive}>{name}</CustomText>
    </View>
  );
});

export const DeliveryTabIcon = ({ focused }: TabIconProps) => {
  return focused ? (
    <TabIconFocused name="Delivery" />
  ) : (
    <TabIcon name="Delivery" />
  );
};
export const DiningTabIcon = ({ focused }: TabIconProps) => {
  return focused ? <TabIconFocused name="Dining" /> : <TabIcon name="Dining" />;
};
export const ReorderTabIcon = ({ focused }: TabIconProps) => {
  return focused ? (
    <TabIconFocused name="Reorder" />
  ) : (
    <TabIcon name="Reorder" />
  );
};
export const LiveTabIcon = ({ focused }: TabIconProps) => {
  return focused ? <TabIconFocused name="Live" /> : <TabIcon name="Live" />;
};
