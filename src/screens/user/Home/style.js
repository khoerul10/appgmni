import { StyleSheet } from 'react-native';
import { Colors } from 'utils/colors';

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blue,
  },
  mainContainer: {
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 20,
    height: 170,
  },
  btnMenu: backgroundColor => ({
    backgroundColor: backgroundColor,
    width: 130,
    height: 100,
    padding: 12,
    borderRadius: 15,
    justifyContent: 'space-between',
    marginRight: 10,
  }),
  viewMenu: {
    backgroundColor: Colors.white,
    height: 40,
    width: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  cardWork: {
    backgroundColor: Colors.white,
    height: 80,
    borderRadius: 15,
    elevation: 1,
    flexDirection: 'row',
    padding: 15,
    top: -40,
    position: 'absolute',
    left: 20,
    right: 20,
  },
  containerFlex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  containerSummary: {
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Styles;
