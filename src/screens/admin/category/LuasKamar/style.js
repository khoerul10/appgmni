import { StyleSheet } from 'react-native';
import { Colors } from 'utils/colors';

const styles = StyleSheet.create({
  container: { padding: 16 },
  addButton: {
    backgroundColor: Colors.blue,
    padding: 10,
    margin: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  addText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  row: {
    flexDirection: 'row',
    padding: 10,
    borderBottomWidth: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#ddd',
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#bbb',
  },
  actionHeaderCell: {
    flex: 2,
    flexDirection: 'row',
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#333',
  },
  headerCell: {
    flex: 4,
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 14,
    color: '#333',
  },
  cell: {
    flex: 4,
    textAlign: 'center',
    paddingHorizontal: 10,
    fontSize: 14,
    color: '#444',
  },
  actionCell: { flex: 2, flexDirection: 'row', justifyContent: 'space-around' },
  iconButton: { marginHorizontal: 4, padding: 6 },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: 300,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: Colors.black,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    color: Colors.black,
  },
  modalActions: { flexDirection: 'row', justifyContent: 'space-between' },
  cancelButton: { backgroundColor: 'red', padding: 10, borderRadius: 5 },
  saveButton: { backgroundColor: 'green', padding: 10, borderRadius: 5 },
  buttonText: { color: 'white', fontSize: 16 },
});

export default styles;
