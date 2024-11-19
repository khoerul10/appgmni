import React from 'react';
import { TouchableOpacity } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Styles from './style';
import { Colors } from 'utils/colors';

const CheckBox = ({ onPress, checked }) => {
  return (
    <TouchableOpacity
      onPress={ onPress }
      style={ {
        ...Styles.checkboxColor,
        borderWidth: checked ? null : 1,
        borderColor: Colors.davyGrey,
        backgroundColor: checked ? Colors.blue : null,
      } }>
      { checked && <MaterialIcons color={ Colors.white } name='check' size={ 20 } /> }
    </TouchableOpacity>
  );
};

export default CheckBox;
