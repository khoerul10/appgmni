import React from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  Image,
  RefreshControl,
} from 'react-native';
import Styles from './style';
import { Colors } from 'utils/colors';
import { NavigationHelper } from 'helpers/index';
import screenName from 'config/screenName';
import Header from 'components/Header';
import { Loading } from 'components/index';
import useFavorit from 'hooks-app/kost/useFavorit';
import Icon from 'react-native-vector-icons/MaterialIcons';

const NotFound = () => (
  <View style={ Styles.notFoundContainer }>
    <Text style={ Styles.notFoundText }>Belum ada kos yang diminati</Text>
  </View>
);

const Favorit = () => {
  const { loading, data, error, refreshing, refreshData, deleteFavorit } =
    useFavorit();

  const handleDelete = id => {
    // Panggil fungsi untuk menghapus favorit berdasarkan id
    deleteFavorit(id);
  };

  const renderItem = ({ item }) => {
    const { kost = {} } = item;
    return (
      <View style={ Styles.card }>
        <TouchableOpacity
          style={ Styles.cardContent }
          onPress={ () =>
            NavigationHelper.navigate(screenName.DetailKost, item.kost_id)
          }>
          <Image source={ { uri: kost.thumb_image } } style={ Styles.image } />
          <View style={ Styles.textView }>
            <Text style={ Styles.title }>
              { kost.nama_kost || 'Nama Kost Tidak Tersedia' }
            </Text>
            <Text style={ Styles.price }>
              { kost.harga || 'Harga Tidak Tersedia' }
            </Text>
            <Text style={ Styles.address }>
              { kost.alamat || 'Alamat Tidak Tersedia' }
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          style={ Styles.deleteIcon }
          onPress={ () => handleDelete(item.id_rekomendasi) }>
          <Icon name='delete' size={ 24 } color={ Colors.red } />
        </TouchableOpacity>
      </View>
    );
  };

  return loading && !refreshing ? (
    <Loading />
  ) : (
    <View style={ { flex: 1 } }>
      <Header.Basic title='Minat Saya' size='s' />
      <FlatList
        data={ data }
        keyExtractor={ item => item.id_rekomendasi }
        contentContainerStyle={ {
          paddingBottom: 100,
          paddingHorizontal: 16,
          flexGrow: 1,
        } }
        refreshControl={
          <RefreshControl
            refreshing={ refreshing }
            onRefresh={ refreshData }
            colors={ [Colors.blue] }
          />
        }
        renderItem={ renderItem }
        ListEmptyComponent={ <NotFound /> }
      />
    </View>
  );
};

export default Favorit;
