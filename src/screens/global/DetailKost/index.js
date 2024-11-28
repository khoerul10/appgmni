import Header from 'components/Header';
import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

const DetailKost = ({ route }) => {
  const id = route.params;

  console.log('data', id);
  return (
    <>
      <Header.Basic title='Detail Kost' size={ 24 } />
      <ScrollView style={ styles.container }>
        { /* Gambar Kost */ }
        <Image
          source={ { uri: 'https://via.placeholder.com/400x200' } }
          style={ styles.image }
        />

        { /* Nama dan Harga */ }
        <View style={ styles.header }>
          <Text style={ styles.title }>{ id }</Text>
          <Text style={ styles.price }>Rp 2.500.000 / bulan</Text>
        </View>

        { /* Deskripsi */ }
        <Text style={ styles.sectionTitle }>Deskripsi</Text>
        <Text style={ styles.description }>
          Kost mewah yang berlokasi strategis di pusat kota Jakarta. Dekat
          dengan transportasi umum, mall, dan fasilitas publik lainnya.
        </Text>

        { /* Fasilitas */ }
        <Text style={ styles.sectionTitle }>Fasilitas</Text>
        <View style={ styles.facilities }>
          <Text>✓ AC</Text>
          <Text>✓ Wi-Fi</Text>
          <Text>✓ Kamar Mandi Dalam</Text>
          <Text>✓ Dapur Bersama</Text>
        </View>

        { /* Lokasi */ }
        <Text style={ styles.sectionTitle }>Lokasi</Text>
        <Text style={ styles.location }>Jl. Sudirman No.12, Jakarta</Text>

        { /* Tombol */ }
        <View style={ styles.buttonContainer }>
          <TouchableOpacity style={ styles.button }>
            <Text style={ styles.buttonText }>Hubungi Pemilik</Text>
          </TouchableOpacity>
          { /* <TouchableOpacity style={[styles.button, styles.secondaryButton]}>
          <Text style={styles.buttonText}>Booking Sekarang</Text>
        </TouchableOpacity> */ }
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  image: {
    width: '100%',
    height: 200,
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 16,
    color: '#4caf50',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 8,
    marginLeft: 16,
  },
  description: {
    fontSize: 14,
    marginHorizontal: 16,
    marginBottom: 8,
    lineHeight: 20,
  },
  facilities: {
    marginHorizontal: 16,
    marginBottom: 8,
  },
  location: {
    marginHorizontal: 16,
    marginBottom: 8,
    fontSize: 14,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: 16,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    width: '40%',
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#4caf50',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default DetailKost;
