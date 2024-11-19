import { Colors } from 'utils/colors';

const { StyleSheet } = require('react-native');

const Styles = StyleSheet.create({
  textInput: {
    flex: 1,
    backgroundColor: Colors.secondBlue,
    color: Colors.white,
    fontSize: 13,
    paddingVertical: 8,
    paddingHorizontal: 17,
    marginHorizontal: 17,
    borderRadius: 13,
    fontFamily: 'Poppins-Medium',
  },
});

export default Styles;
