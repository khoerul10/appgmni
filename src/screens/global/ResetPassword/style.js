import { StyleSheet } from 'react-native';
import { Colors } from 'utils/colors';

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  contentForm: {
    flex: 1,
    flexDirection: 'column',
    flexWrap: 'nowrap',
    backgroundColor: Colors.white,
    padding: 30,
    justifyContent: 'center',
    alignContent: 'center',
  },
  img: {
    resizeMode: 'contain',
    height: 200,
    borderRadius: 6,
    marginTop: 25,
  },
  form: { marginTop: 30 },
  customTextInput: { backgroundColor: Colors.white },
  btnReset: { marginTop: 45 },
});

export default Styles;
