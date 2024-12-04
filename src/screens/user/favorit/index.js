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
import Images from 'constant/Images';

const NotFound = () => (
  <View style={ Styles.notFoundContainer }>
    <Text style={ Styles.notFoundText }>Belum ada kos yang diminati</Text>
  </View>
);

const Favorit = () => {
  const { loading, data, error, refreshing, refreshData } = useFavorit();

  const renderItem = ({ item }) => {
    const { kost = {} } = item;
    return (
      <TouchableOpacity
        style={ Styles.card }
        onPress={ () =>
          NavigationHelper.navigate(screenName.DetailKost, item.kost_id)
        }>
        <Image
          source={ kost.thumb_image ? { uri: kost.thumb_image } : Images.iconKost }
          style={ Styles.image }
        />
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
    );
  };

  return loading && !refreshing ? (
    <Loading />
  ) : (
    <View style={ { flex: 1 } }>
      <Header.Basic title='Diminati' size='s' />
      <FlatList
        data={ data }
        keyExtractor={ item => item.id_rekomendasi.toString() }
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
