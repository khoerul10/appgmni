import screenName from 'config/screenName';
import { NavigationHelper } from 'helpers/index';
import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import * as Animatable from 'react-native-animatable';

const SplashScreen = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      NavigationHelper.replace(screenName.LOGIN); // Ganti 'Login' dengan nama screen login Anda
    }, 2000);

    return () => clearTimeout(timer); // Bersihkan timer saat komponen unmount
  }, []);

  return (
    <View style={ styles.container }>
      { /* Animasi Logo */ }
      { /* <Animatable.Image
        animation="bounceIn"
        duration={1500}
        source={require('./assets/logo.png')} // Ganti dengan path logo Anda
        style={styles.logo}
        resizeMode="contain"
      /> */ }

      { /* Animasi Judul */ }
      <Animatable.Text animation='zoomIn' delay={ 500 } style={ styles.title }>
        Get Kost
      </Animatable.Text>

      { /* Animasi Subjudul */ }
      <Animatable.Text
        animation='fadeInUp'
        delay={ 1000 }
        style={ styles.subtitle }>
        Temukan Kost Impianmu
      </Animatable.Text>

      { /* Animasi Deskripsi */ }
      <Animatable.Text
        animation='fadeInUp'
        delay={ 1500 }
        style={ styles.description }>
        Mudah, Cepat, dan Sesuai dengan Kebutuhanmu
      </Animatable.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4c669f', // Warna gradien awal
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#ddd',
    textAlign: 'center',
    marginTop: 10,
  },
});

export default SplashScreen;
