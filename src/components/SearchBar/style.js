import { StyleSheet } from 'react-native';
import { Colors } from 'utils/colors';

const Styles = StyleSheet.create({
  container: backgroundColor => {
    const hasShadow = backgroundColor === Colors.white;

    return {
      fontSize: 11,
      paddingHorizontal: 40,
      flex: 1,
      marginRight: 15,
      borderRadius: hasShadow ? 20 : 10,
      height: 35,
      backgroundColor: backgroundColor,
      ...(hasShadow
        ? {
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 0.22,
          shadowRadius: 2.22,
          elevation: 3,
        }
        : {}),
    };
  },
  btnIcon: {
    width: 35,
    height: 35,
    backgroundColor: Colors.green,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Styles;
