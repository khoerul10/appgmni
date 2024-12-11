import { StyleSheet } from 'react-native';

const Styles = StyleSheet.create({
  contentContainer: {
    flexGrow: 1, // Membuat konten dapat menyesuaikan dengan layar dan bisa di-scroll
  },
  container: {
    flex: 1,
    marginTop: 20,
    backgroundColor: '#fff',
  },
  card: {
    width: '100%',
    marginVertical: 8,
    backgroundColor: '#fff',
    overflow: 'hidden',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  textView: {
    padding: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'left',
    color: '#333',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF5722',
    marginTop: 8,
  },
  address: {
    fontSize: 14,
    color: '#777',
    marginTop: 5,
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
