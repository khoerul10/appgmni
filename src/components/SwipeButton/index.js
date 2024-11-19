import { View, TouchableOpacity } from 'react-native';
import { Text } from '..';
import Icon from 'react-native-vector-icons/Entypo';
import Styles from './styles';
import { Colors } from 'utils/colors';

const SwipeButton = ({ title, placeholder, onPress }) => {
  return (
    <View style={ Styles.container }>
      <Text weight='semibold' mb={ 5 }>{ title }</Text>
      <TouchableOpacity activeOpacity={ 0.5 } onPress={ onPress } style={ Styles.wrapContainer }>
        <Text size='xxs'>{ placeholder }</Text>
        <Icon color={ Colors.davyGrey } name='chevron-thin-down' size={ 15 } />
      </TouchableOpacity>
    </View>
  );
};

export default SwipeButton;
