import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Colors } from 'utils/colors';
import Styles from './style';
import { Text } from 'components/index';

const Button = ({ disabled, onPress, loading, mode, style, text }) => {
  return (
    <TouchableOpacity
      activeOpacity={ 0.8 }
      onPress={ onPress }
      disabled={ disabled }
      style={ [
        Styles.button,
        {
          backgroundColor: loading ? Colors.disabled : Colors.white,
        },
        mode && Styles[mode],
        style,
      ] }>
      <Text
        weight='semibold'
        size='s'
        color={ mode === 'outlined' ? Colors.blue : Colors.white }>
        { text }
      </Text>
    </TouchableOpacity>
  );
};

export default Button;
