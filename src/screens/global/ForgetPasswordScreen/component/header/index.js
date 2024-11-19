import { Text } from 'components/index';
import Images from 'constant/Images';
import { View, Image } from 'react-native';
import { Colors } from 'utils/colors';

const HeaderForget = ({ title, comment }) => {
  return (
    <View style={ { alignItems: 'center', marginVertical: 20 } }>
      <View style={ {} }>
        <Image
          source={ Images.iconKost }
          style={ {
            resizeMode: 'contain',
            height: 200,
            borderRadius: 6,
          } }
        />
      </View>
      <Text weight='bold' color={ Colors.black } size='xl'>
        { title }
      </Text>
      <Text weight='medium' color={ Colors.black } size='s'>
        { comment }
      </Text>
    </View>
  );
};

export default HeaderForget;
