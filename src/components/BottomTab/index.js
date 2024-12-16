import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Styles from './style';
import { NavigationHelper } from 'helpers/index';
import Home from 'screens/global/Home';
import Search from 'screens/global/Search';
import Settings from 'screens/global/Settings';
import { Colors } from 'utils/colors';
import Icon from 'react-native-vector-icons/Feather';
import { Animated, TouchableOpacity } from 'react-native';
import Favorit from 'screens/global/favorit';
// import {useSelector} from 'react-redux';
// import Menu from 'screens/admin/Menu';

const BottomTab = createBottomTabNavigator();
const bottomTabScreenOptions = { unmountOnBlur: true };

const bottomTabScreens = [
  { name: 'Home', component: Home, icon: 'home' },
  { name: 'Search', component: Search, icon: 'search' },
  { name: 'Minat Saya', component: Favorit, icon: 'heart' },
  { name: 'Settings', component: Settings, icon: 'settings' },
  // tambahak menu jika user.role adalah admin
];

// const {user} = useSelector(state => state.auth); // Ambil informasi user dari state
// if (user.role === 'admin') {
//   bottomTabScreens.push({
//     name: 'Menu',
//     component: Menu, // Pastikan `AdminPanel` sudah diimport
//     icon: 'shield',
//   });
// }

const TabIcon = ({ focused, icon, onPress }) => {
  const animatedValue = new Animated.Value(1);

  const handlePressIn = () => {
    Animated.timing(animatedValue, {
      toValue: 0.4,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const handlePress = () => {
    onPress();
  };

  const backgroundColor = focused ? Colors.titanWhite : Colors.white;
  const opacity = animatedValue;

  const scale = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.9, 1],
  });

  const transform = [{ scale }];

  return (
    <TouchableOpacity
      activeOpacity={ 1 }
      onPressIn={ handlePressIn }
      onPressOut={ handlePressOut }
      onPress={ handlePress }>
      <Animated.View
        style={ [Styles.tabActive, { backgroundColor, opacity, transform }] }>
        <Icon name={ icon } size={ 20 } color={ focused ? Colors.blue : '#bbb' } />
      </Animated.View>
    </TouchableOpacity>
  );
};

const BottomTabNav = () => {
  return (
    <BottomTab.Navigator
      lazy={ true }
      initialRouteName='Home'
      tabBarOptions={ {
        keyboardHidesTabBar: false,
        showLabel: false,
        style: Styles.container,
      } }>
      { bottomTabScreens.map((screen, index) => (
        <BottomTab.Screen
          key={ index }
          name={ screen.name }
          component={ screen.component }
          options={ {
            ...bottomTabScreenOptions,
            tabBarIcon: ({ focused, color }) => (
              <TabIcon
                focused={ focused }
                icon={ screen.icon }
                color={ color }
                onPress={ () => NavigationHelper.navigate(screen.name) }
              />
            ),
          } }
        />
      )) }
    </BottomTab.Navigator>
  );
};

export default BottomTabNav;
