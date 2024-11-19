import { StyleSheet } from 'react-native';

const Styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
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
    marginTop: 20,
    height: 90,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  wrapperIcon: {
    width: '20%',
    justifyContent: 'center',
  },
  btnBack: {
    backgroundColor: '#3670b2',
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Styles;
