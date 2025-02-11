import { StyleSheet } from 'react-native';
import { Colors } from 'utils/colors';

const Styles = StyleSheet.create({
  contentContainer: {
    flexGrow: 1, // Memastikan konten menyesuaikan tinggi layar
  },
  container: {
    flex: 1,
    marginTop: 20,
    backgroundColor: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
  },
  content: {
    justifyContent: 'flex-start',
  },
  cardPopular: {
    width: 180,
    marginBottom: 10,
    marginRight: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    border: 'none',
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  card: {
    width: '48%',
    marginRight: 5,
    backgroundColor: '#fff',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    border: 'none',
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    marginVertical: 10,
  },
  image: {
    width: '100%',
    height: 100,
    borderBottomWidth: 2,
    borderBottomColor: '#000',
  },
  textView: {
    marginHorizontal: 15,
    paddingBottom: 10,
  },
  title: {
    color: Colors.blue,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'left',
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF5722',
    marginTop: 5,
  },
  address: {
    fontSize: 12,
    color: '#555',
    marginTop: 3,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: 16,
    color: '#555',
  },
});

export default Styles;
