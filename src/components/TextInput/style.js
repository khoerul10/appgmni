import { StyleSheet } from 'react-native';
import { Colors } from 'utils/colors';

const Styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  input: icon => ({
    backgroundColor: Colors.grey,
    fontFamily: 'Poppins-Medium',
    color: Colors.black,
    paddingRight: 50,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    fontSize: 12,
    height: 40,
    flex: 1,
    paddingLeft: icon ? 60 : 20,
    borderBottomWidth: 2,
    borderColor: Colors.whiteGrey,
  }),
  inputDisable: icon => ({
    borderColor: Colors.grey,
    backgroundColor: Colors.grey,
    fontFamily: 'Poppins-Medium',
    color: Colors.grey,
    paddingRight: 25,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    // borderWidth: 1,
    borderBottomWidth: 1,
    fontSize: 12,
    height: 48,
    flex: 1,
    paddingLeft: icon ? 60 : 25,
  }),
  wrapInput: {
    flexDirection: 'row',
  },
  default: {
    borderRadius: 10,
  },
  hideButton: {
    position: 'absolute',
    right: 18,
    top: 10,
  },
});

export default Styles;
