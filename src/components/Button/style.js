import { Colors } from 'utils/colors';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { StyleSheet } from 'react-native';

const Styles = StyleSheet.create({
  button: {
    marginVertical: 5,
    paddingVertical: 9,
    paddingHorizontal: wp(8),
    borderRadius: wp(2),
    alignItems: 'center',
    justifyContent: 'center',
  },
  default: {
    backgroundColor: Colors.blue,
    borderRadius: 10,
  },
  finish: {
    backgroundColor: Colors.tosca,
    borderRadius: 10,
  },
  link: {
    borderWidth: 0,
    backgroundColor: Colors.white,
  },
  outlined: {
    borderWidth: 1,
    borderRadius: 10,
    backgroundColor: Colors.white,
    borderColor: Colors.blue,
  },
});

export default Styles;
