import { StyleSheet } from 'react-native';
import { Colors } from 'utils/colors';

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignContent: 'center',
  },
  contentScreen: {
    flexDirection: 'column',
    flexWrap: 'nowrap',
    padding: 30,
  },
  // screen input email
  customTextInput: { backgroundColor: Colors.white },
  // screen input otp
  textInputOtp: {
    backgroundColor: Colors.white,
    color: Colors.black,
    borderWidth: 1,
    borderColor: Colors.grey,
    borderRadius: 10,
    width: 40,
    marginHorizontal: 5,
    textAlign: 'center',
    fontSize: 20,
  },
  errorOtp: {
    marginTop: 10,
    alignItems: 'center',
  },
  buttonOtp: { marginTop: 25 },
  resend: {
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
  },
  // screen reset
  buttonReset: { marginTop: 35 },
});

export default Styles;
