import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { Text } from 'components/index';
import Styles from './style';
import { Colors } from 'utils/colors';
import Images from 'constant/Images';
import { NavigationHelper } from 'helpers/index';
import Icon from 'react-native-vector-icons/FontAwesome5';

const Login = ({ titleOne, titleTwo }) => {
  return (
    <View style={ Styles.container }>
      <View style={ { flex: 1 } }>
        <Text weight='bold' color={ Colors.white } size='xl'>
          { titleOne }
        </Text>
        <Text weight='medium' color={ Colors.white } size='s'>
          { titleTwo }
        </Text>
      </View>
      <View style={ Styles.containerImage }>
        <Image source={ Images.iconKost } style={ Styles.image } />
      </View>
    </View>
  );
};

const Home = ({ titleOne, titleTwo }) => {
  return (
    <View style={ Styles.container }>
      <View
        style={ {
          flex: 1,
          paddingTop: 15,
          flexDirection: 'row',
          alignItems: 'center',
        } }>
        <View
          style={ {
            backgroundColor: Colors.secondBlue,
            width: 55,
            height: 55,
            borderRadius: 10,
            marginRight: 15,
            justifyContent: 'center',
            alignItems: 'center',
          } }>
          <Text size='xl' weight='bold' color={ Colors.white }>
            { titleOne?.substring(1, 0) }
          </Text>
        </View>
        <View>
          <Text weight='semibold' color={ Colors.white } size='m'>
            { titleOne }
          </Text>
          <Text weight='regular' color={ Colors.white } size='xs'>
            { titleTwo }
          </Text>
        </View>
      </View>
    </View>
  );
};

const Basic = ({
  title,
  size,
  child,
  isCamera,
  onPressCamera,
  isEPayment = false,
  statusEPayment,
}) => {
  return (
    <View style={ { backgroundColor: Colors.blue, paddingHorizontal: 20 } }>
      <View style={ Styles.wrapper }>
        { isEPayment ? (
          <TouchableOpacity
            style={ Styles.btnBack }
            activeOpacity={ 0.8 }
            onPress={ () => statusEPayment === 200 && NavigationHelper.goBack() }>
            <Icon name='chevron-left' size={ 20 } color={ Colors.white } />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={ Styles.btnBack }
            activeOpacity={ 0.8 }
            onPress={ () => NavigationHelper.goBack() }>
            <Icon name='chevron-left' size={ 20 } color={ Colors.white } />
          </TouchableOpacity>
        ) }
        { child }
        { isCamera && (
          <TouchableOpacity
            style={ Styles.btnBack }
            activeOpacity={ 0.8 }
            onPress={ onPressCamera }>
            <Icon name='camera' size={ 20 } color={ Colors.white } />
          </TouchableOpacity>
        ) }
      </View>
      <Text weight='semibold' color={ Colors.white } size={ size }>
        { title }
      </Text>
    </View>
  );
};

const Tester = ({ title, size, child, isCamera, onPressCamera }) => {
  return (
    <View style={ { backgroundColor: Colors.blue, paddingHorizontal: 20 } }>
      <View style={ Styles.wrapper }>
        <TouchableOpacity
          style={ Styles.btnBack }
          activeOpacity={ 0.8 }
          onPress={ () => NavigationHelper.goBack() }>
          <Icon name='chevron-left' size={ 20 } color={ Colors.white } />
        </TouchableOpacity>
        { child }
        { isCamera && (
          <TouchableOpacity
            style={ Styles.btnBack }
            activeOpacity={ 0.8 }
            onPress={ onPressCamera }>
            <Icon name='camera' size={ 20 } color={ Colors.white } />
          </TouchableOpacity>
        ) }
        <Text weight='semibold' color={ Colors.white } size={ size }>
          { title }
        </Text>
      </View>
    </View>
  );
};

export default { Login, Home, Basic, Tester };
