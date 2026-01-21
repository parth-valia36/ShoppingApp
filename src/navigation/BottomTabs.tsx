/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useCartStore } from '@/store/cartStore';
import { HomeScreen } from '@/screens/HomeScreen';
import {
  HeartIcon,
  HomeIcon,
  OptionsIcon,
  ShoppingBagIcon,
  UserIcon,
} from '@/assets/svgs/Tabs';
import CategoryScreen from '@/screens/CategoryScreen';
import WishListScreen from '@/screens/WishListScreen';
import UserScreen from '@/screens/UserScreen';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CartScreen from '@/screens/CartScreen';

const Tab = createBottomTabNavigator();

const TabIcon = ({ route, focused }: { route: any; focused: boolean }) => {
  switch (route.name) {
    case 'Home':
      return <HomeIcon fill={focused ? '#BE8AFF' : 'white'} />;
    case 'Category':
      return <OptionsIcon fill={focused ? '#BE8AFF' : 'white'} />;
    case 'Cart':
      return <ShoppingBagIcon fill={focused ? '#BE8AFF' : 'white'} />;
    case 'WishList':
      return <HeartIcon fill={focused ? '#BE8AFF' : 'white'} />;
    case 'Account':
      return <UserIcon fill={focused ? '#BE8AFF' : 'white'} />;
    default:
      return null;
  }
};
export const BottomTabs = () => {
  const count = useCartStore(s => s.totalCount);
  const topInset = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        headerShown: false,
        tabBarStyle: [styles.tabBar, { height: 50 + topInset.bottom }],
        tabBarIcon: ({ focused }) => (
          <TabIcon route={route} focused={focused} />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Category" component={CategoryScreen} />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarBadge: count ? count : undefined,
        }}
      />
      <Tab.Screen name="WishList" component={WishListScreen} />
      <Tab.Screen name="Account" component={UserScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: { backgroundColor: '#000', paddingTop: 16 },
});
