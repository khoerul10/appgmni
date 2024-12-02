import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Header, Text } from 'components/index';
import Styles from './style';
import { Colors } from 'utils/colors';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import useSetting from 'hooks-app/setting/useSetting';

const Settings = () => {
  const { generalMenu, user } = useSetting();
  // const dispatch = useDispatch();
  // const { user } = useSelector(state => state.auth);

  // const generalMenu = [
  //   {
  //     id: 1,
  //     name: 'Version',
  //     icon: 'code-branch',
  //     version: packageJson.version,
  //   },
  //   {
  //     id: 2,
  //     name: 'Logout',
  //     icon: 'sign-out-alt',
  //     onClick: () => dispatch(logout()),
  //   },
  // ];

  return (
    <View style={ Styles.container }>
      <View style={ Styles.mainContainer }>
        <Header.Home titleOne={ user?.user } titleTwo={ user?.email } />
      </View>
      <View
        style={ { flex: 1, backgroundColor: Colors.whiteGrey, paddingLeft: 20 } }>
        <View
          style={ {
            backgroundColor: Colors.white,
            borderRadius: 15,
            elevation: 1,
            padding: 20,
            top: -40,
            position: 'absolute',
            left: 20,
            right: 20,
          } }>
          <Text mb={ 5 } size='s' weight='semibold'>
            General
          </Text>
          { generalMenu.map((d, i) => (
            <TouchableOpacity
              key={ i }
              onPress={ () => d.onClick() }
              disabled={ !d.onClick }
              activeOpacity={ 0.8 }
              style={ {
                flexDirection: 'row',
                marginVertical: 10,
                justifyContent: 'space-between',
              } }>
              <View style={ { flexDirection: 'row', alignItems: 'center' } }>
                <View
                  style={ {
                    backgroundColor: Colors.fourthBlue,
                    width: 48,
                    height: 48,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 10,
                  } }>
                  <FontAwesome5 name={ d.icon } size={ 20 } color={ Colors.blue } />
                </View>
                <Text ml={ 15 } size='s' weight='medium'>
                  { d.name }
                </Text>
              </View>
              { d.version && (
                <View style={ { justifyContent: 'center' } }>
                  <Text color={ Colors.grey } size='s' weight='semibold'>
                    { d.version }
                  </Text>
                </View>
              ) }
              { d.onClick && (
                <View style={ { justifyContent: 'center' } }>
                  <FontAwesome5
                    name='chevron-right'
                    size={ 20 }
                    color={ Colors.secondGrey }
                  />
                </View>
              ) }
            </TouchableOpacity>
          )) }
        </View>
      </View>
    </View>
  );
};

export default Settings;
