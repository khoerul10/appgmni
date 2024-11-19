import React from 'react';
import { TextInput, View, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { Colors } from 'utils/colors';
import Styles from './style';

const SearchBar = ({ onPress, value, editable, placeholder, autoFocus, onChangeText, onSubmitEditing, blurOnSubmit, background, type, nameIcon, colorIcon, ...props }) => {
  return (
    <View style={ { flexDirection: 'row', alignItems: 'center' } }>
      <View style={ { position: 'absolute', zIndex: 1, left: 18 } }>
        <Icon name='search' size={ 18 } color={ Colors.davyGrey } />
      </View>
      <TextInput
        value={ value }
        editable={ editable }
        placeholder={ placeholder }
        autoFocus={ autoFocus }
        onChangeText={ onChangeText }
        onSubmitEditing={ onSubmitEditing }
        blurOnSubmit={ blurOnSubmit }
        style={ Styles.container(background) }
        { ...props }
      />
      <TouchableOpacity onPress={ onPress } style={ type === 'camera' && Styles.btnIcon }>
        <Icon name={ nameIcon } size={ 18 } color={ colorIcon } />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;
