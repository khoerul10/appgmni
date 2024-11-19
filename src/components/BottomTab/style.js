import { StyleSheet } from 'react-native';
import { Colors } from 'utils/colors';

const Styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: 'row',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    borderRadius: 10,
  },
  tabActive: {
    justifyContent: 'center',
    height: 45,
    width: 80,
    borderRadius: 10,
    alignItems: 'center',
  },
});

export default Styles;
