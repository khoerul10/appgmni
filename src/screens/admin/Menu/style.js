import { StyleSheet } from 'react-native';

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    padding: 20,
  },
  headerContainer: {
    marginTop: 30,
    marginBottom: 20,
  },
  illustration: {
    width: 200,
    height: 150,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  menuContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  menuButton: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 20,
    margin: 10,
    width: 165,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  activeButton: {
    backgroundColor: '#6A5ACD',
  },
  menuText: {
    marginTop: 10,
    fontSize: 14,
    color: '#000',
  },
  menuTextActive: {
    marginTop: 10,
    fontSize: 14,
    color: '#FFF',
  },
  icon: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  logoutButton: {
    backgroundColor: '#6A5ACD',
    borderRadius: 10,
    padding: 15,
    marginTop: 30,
    width: '90%',
    alignItems: 'center',
  },
  logoutText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Styles;
