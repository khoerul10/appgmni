import { TextInput } from 'react-native';
import Styles from './style';
import { Colors } from 'utils/colors';

const Search = ({ onChangeText, value, onSubmitEditing }) => {
  return (
    <TextInput
      style={ Styles.textInput }
      onChangeText={ onChangeText }
      value={ value }
      onSubmitEditing={ onSubmitEditing }
      placeholderTextColor={ Colors.white }
      placeholder='Search in here...'
    />
  );
};

export default Search;
