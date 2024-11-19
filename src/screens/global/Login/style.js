import { StyleSheet } from 'react-native';
import { Colors } from 'utils/colors';

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blue,
  },
  mainContainer: {
    padding: 32,
  },
  containerForm: {
    backgroundColor: Colors.white,
    flex: 1,
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    padding: 32,
  },
  containerForgetPass: {
    marginTop: 10,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
  },
  containerVersion: {
    position: 'absolute',
    bottom: 0,
    display: 'flex',
    width: '100%',
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Styles;
