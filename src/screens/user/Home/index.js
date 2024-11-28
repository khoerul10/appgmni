import React from 'react';
import { View, Button } from 'react-native';
import { Header } from 'components/index';
import Styles from './style';
import useHome from 'hooks-app/home/useHome';
import screenName from 'config/screenName';
import { NavigationHelper } from 'helpers/index';

const Home = () => {
  const { user } = useHome();

  // Fungsi untuk navigasi ke halaman SPK
  const navigateToSPK = () => {
    NavigationHelper.navigate(screenName.Spk); // Pindah ke halaman SPK menggunakan NavigationHelper
  };

  return (
    <View style={ Styles.container }>
      <View style={ Styles.mainContainer }>
        <Header.Home titleOne={ user.user.email } titleTwo={ user.user.username } />
      </View>

      { /* Tombol Gunakan SPK */ }
      <Button title='Gunakan SPK' onPress={ navigateToSPK } />
    </View>
  );
};

export default Home;
