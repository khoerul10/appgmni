import React, { useEffect, useState } from 'react';
import { LogBox, StatusBar, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import screenRouters from './config/screen';
import { NavigationHelper } from './helpers';
import { createStackNavigator } from '@react-navigation/stack';
import screenName from 'config/screenName';
import { Colors } from 'utils/colors';
import { useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';

const Stack = createStackNavigator();
LogBox.ignoreAllLogs(); // Ignore all log notifications

const Router = () => {
  const [currentRouteName, setCurrentRouteName] = useState(screenName.SPLASH);
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    if (user?.accessToken) {
      NavigationHelper.replace(screenName.MAIN);
    }
    // else {
    //   NavigationHelper.replace(screenName.LOGIN);
    // }
  }, [user]);

  return (
    <SafeAreaView style={ styles.container }>
      <NavigationContainer
        ref={ NavigationHelper.navigationRef }
        onReady={ () =>
          (NavigationHelper.routeNameRef.current =
            NavigationHelper.navigationRef.current.getCurrentRoute().name)
        }
        onStateChange={ async() => {
          const previousRouteName = NavigationHelper.routeNameRef.current;
          const _currentRouteName =
            NavigationHelper.navigationRef.current.getCurrentRoute().name;

          if (previousRouteName !== _currentRouteName) {
            setCurrentRouteName(_currentRouteName);
          }

          NavigationHelper.routeNameRef.current = _currentRouteName;
        } }>
        <StatusBar
          translucent
          barStyle='light-content'
          backgroundColor={ Colors.blue }
        />
        <Stack.Navigator
          screenOptions={ {
            animationEnabled: true,
          } }
          initialRouteName={ currentRouteName }
          headerMode='none'>
          { screenRouters.map((route, index) => (
            <Stack.Screen
              key={ index }
              name={ route.name }
              component={ route.component }
              options={ route.options }
            />
          )) }
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blue, // Sesuaikan warna jika diperlukan
  },
});

export default Router;
