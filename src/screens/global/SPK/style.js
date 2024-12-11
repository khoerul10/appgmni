import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6', // Warna latar belakang lembut modern
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700', // Lebih tebal untuk kesan premium
    color: '#1F2937', // Warna abu-abu gelap modern
    marginBottom: 20,
  },
  filterOption: {
    marginBottom: 16, // Jarak antar FilterOption
    backgroundColor: '#FFFFFF', // Warna putih bersih modern
    borderRadius: 12, // Radius untuk tampilan lebih halus
    padding: 16,
    shadowColor: '#374151', // Warna bayangan abu-abu gelap modern
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4, // Bayangan untuk Android
  },
  button: {
    marginTop: 24,
    backgroundColor: '#2563EB', // Warna biru modern (kaya)
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#1D4ED8', // Bayangan biru untuk tombol
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonText: {
    color: '#FFFFFF', // Warna teks putih
    fontSize: 18,
    fontWeight: '600', // Semi-bold untuk tombol
  },
  errorText: {
    fontSize: 12,
    color: '#DC2626', // Warna merah modern
    marginTop: 4,
  },
});

export default styles;
