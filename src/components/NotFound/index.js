import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Images from 'constant/Images'; // Ganti dengan path gambar sesuai dengan proyek Anda

const NotFound = () => {
  return (
    <View style={ styles.container }>
      <Image
        source={ Images.iconNotFound } // Gambar atau ikon yang digunakan untuk not found
        style={ styles.image }
      />
      <Text style={ styles.message }>Data Tidak Ditemukan</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f9f9f9',
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  message: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555',
    textAlign: 'center',
  },
});

export default NotFound;
