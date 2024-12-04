import React from 'react';
import { View, Image, TouchableOpacity, TextInput } from 'react-native';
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
        <Text weight='bold' color={ Colors.blue } size='xl'>
          { titleOne }
        </Text>
        <Text weight='medium' color={ Colors.blue } size='s'>
          { titleTwo }
        </Text>
      </View>
      <View style={ Styles.containerImage }>
        <Image source={ Images.iconKost } style={ Styles.image } />
      </View>
    </View>
  );
};

const Home = ({ titleOne, titleTwo, img, child }) => {
  return (
    <View style={ Styles.container }>
      <View
        style={ {
          flex: 1,
          padding: 15,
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
          { img ? (
            <Text size='xl' weight='bold' color={ Colors.white }>
              { titleOne?.substring(1, 0) }
            </Text>
          ) : (
            <Text size='xl' weight='bold' color={ Colors.white }>
              img
            </Text>
          ) }
        </View>
        <View>
          <Text weight='semibold' color={ Colors.white } size='m'>
            { titleOne }
          </Text>
          <Text weight='regular' color={ Colors.grey } size='xs'>
            { titleTwo }
          </Text>
        </View>
      </View>
      { child }
    </View>
  );
};

const Basic = ({ title, size, onPress, child }) => {
  return (
    <View style={ { backgroundColor: Colors.blue, paddingHorizontal: 15 } }>
      <View style={ Styles.wrapper }>
        <View style={ Styles.titleContainer }>
          <TouchableOpacity
            style={ Styles.btnBack }
            activeOpacity={ 0.8 }
            onPress={ !onPress ? () => NavigationHelper.goBack() : onPress }>
            <Icon name='chevron-left' size={ 20 } color={ Colors.white } />
          </TouchableOpacity>
          <Text
            weight='semibold'
            color={ Colors.white }
            size={ size }
            style={ Styles.titleText }>
            { title }
          </Text>
        </View>
        { child }
      </View>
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

const Search = ({ value, onChangeText, onSubmitEditing, child }) => {
  return (
    <View style={ { backgroundColor: Colors.blue, paddingHorizontal: 15 } }>
      <View style={ Styles.wrapper }>
        <View style={ Styles.inputContainer }>
          <TextInput
            style={ Styles.textInput }
            placeholder='Cari Kost...'
            value={ value }
            placeholderTextColor='#888'
            onChangeText={ onChangeText }
            onSubmitEditing={ onSubmitEditing }
          />
          <Icon name='search' size={ 20 } color='#888' style={ Styles.icon } />
        </View>
        { child }
      </View>
    </View>
  );
};

export default { Login, Home, Basic, Tester, Search };
