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
    flex: 3,
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 14,
    color: '#333',
  },
  cell: { flex: 3, paddingHorizontal: 10, fontSize: 14, color: '#444' },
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
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  inputLabel: {
    color: Colors.black,
  },
  inputFlex: {
    flex: 1, // Mengambil sisa ruang yang tersedia
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    color: Colors.black,
  },
  addFasilitasButton: {
    padding: 5, // Cukup untuk membungkus ikon
  },

  modalActions: { flexDirection: 'row', justifyContent: 'space-between' },
  cancelButton: { backgroundColor: 'red', padding: 10, borderRadius: 5 },
  saveButton: { backgroundColor: 'green', padding: 10, borderRadius: 5 },
  buttonText: { color: 'white', fontSize: 16 },
  fasilitasList: {
    flexDirection: 'row', // Menampilkan item secara horizontal
    flexWrap: 'wrap', // Agar item yang tidak muat berpindah ke baris baru
    gap: 8, // Jarak antar item
    marginBottom: 10,
  },
  fasilitasItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginVertical: 5,
    marginLeft: 5,
    alignSelf: 'flex-start', // Agar sesuai ukuran isi
  },
  fasilitasText: {
    fontSize: 14,
    color: '#333',
    marginRight: 5, // Memberikan jarak antara teks dan ikon
  },
  fasilitasRemoveButton: {
    padding: 2, // Padding kecil untuk responsivitas
  },
});

export default styles;
