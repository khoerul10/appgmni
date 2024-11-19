import React, { useState } from 'react';
import { TextInput, View, TouchableOpacity } from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import { Colors } from 'utils/colors';
import { Text } from 'components/index';
import Styles from './style';

const CustomTextInput = React.forwardRef(
  (
    {
      placeholder,
      autoFocus,
      isNumber,
      isPassword,
      editable = true,
      onChangeText,
      type,
      style,
      icon,
      value,
      label,
      onPress,
      styleContainer,
      onSubmitEditing,
      isKeyboard,
      blurOnSubmit,
      unit,
      unitName,
      ...props
    },
    ref,
  ) => {
    const [state, setState] = useState({
      hide: true,
    });

    return (
      <View style={ [Styles.container, styleContainer] }>
        <Text weight='medium' mb={ 2 }>
          { label }
        </Text>
        <View style={ Styles.wrapInput }>
          <TextInput
            ref={ ref }
            value={ value }
            editable={ editable }
            placeholder={ placeholder }
            autoFocus={ autoFocus }
            onChangeText={ onChangeText }
            onSubmitEditing={ onSubmitEditing }
            blurOnSubmit={ blurOnSubmit }
            style={ [
              editable ? Styles.input(icon) : Styles.inputDisable(icon),
              Styles[type || 'default'],
              style,
            ] }
            keyboardType={ isNumber ? 'phone-pad' : 'default' }
            secureTextEntry={ isPassword ? state.hide : false }
            { ...props }
          />
          { isPassword && (
            <TouchableOpacity
              activeOpacity={ 0.8 }
              onPress={ () => setState({ ...state, hide: !state.hide }) }
              style={ Styles.hideButton }>
              <Feather
                color={ Colors.black }
                name={ state.hide ? 'eye-off' : 'eye' }
                size={ 20 }
              />
            </TouchableOpacity>
          ) }
        </View>
      </View>
    );
  },
);

export default CustomTextInput;
