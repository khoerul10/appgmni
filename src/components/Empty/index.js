import { View, Image } from 'react-native';
import Images from 'constant/Images';
import { Text } from '..';

const dataEmpty = () => {
  return (
    <View style={ { justifyContent: 'center', alignItems: 'center' } }>
      <Image
        source={ Images.iconKost }
        style={ { width: 250, height: 250 } }
        resizeMode='cover'
      />
      <Text size='xs' weight='semibold'>
        Mohon maaf, data tidak tersedia
      </Text>
    </View>
  );
};

export default dataEmpty;
