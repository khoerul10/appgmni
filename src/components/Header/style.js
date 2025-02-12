import { StyleSheet } from 'react-native';
import { Colors } from 'utils/colors';

const Styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.blue,
  },
  mainContainer: {
    padding: 32,
  },
  containerImage: {
    width: 120,
  },
  image: {
    resizeMode: 'contain',
    width: undefined,
    height: 80,
    borderRadius: 6,
  },
  wrapper: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 10,
    height: 60,
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  wrapperSearch: {
    padding: 10,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
  },
  wrapperIcon: {
    width: '100%',
    justifyContent: 'center',
  },
  btnBack: {
    backgroundColor: '#3670b2',
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  titleText: {
    flexShrink: 1, // Memastikan teks tidak meluap jika terlalu panjang
    fontSize: 16,
    textTransform: 'uppercase',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    marginHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 10,
  },
  icon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.black,
  },
});

export default Styles;
