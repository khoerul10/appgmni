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
import useHome from 'hooks-app/home/useHome';
import Images from 'constant/Images';
import { useSelector } from 'react-redux';

const NotFound = () => {
  return (
    <View style={ Styles.notFoundContainer }>
      <Text style={ Styles.notFoundText }>Tidak ada Kost ditemukan</Text>
    </View>
  );
};

const HeaderCompont = () => {
  const { user } = useSelector(state => state.auth);

  return (
    <Header.Home
      titleOne={ user.name }
      titleTwo={ user.email }
      child={
        <View
          style={ {
            justifyContent: 'center',
            alignItems: 'flex-end', // Untuk memastikan ikon berada di kanan
            flex: 1, // Agar mengisi ruang yang tersedia di sisi kanan
          } }
        />
      }
    />
  );
};

const FlastlistPopular = ({ data }) => {
  if (!data || data.length === 0) {
    return null;
  } // Tidak render jika data kosong

  return (
    <View>
      { /* Bagian Paling Banyak Diminati */ }
      <View
        style={ {
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: 'row',
          paddingHorizontal: 12,
          marginTop: 15,
        } }>
        <Text style={ { fontWeight: '600', color: Colors.black } }>
          Paling Banyak Diminati
        </Text>
      </View>
      <FlatList
        horizontal
        style={ { paddingVertical: 10, paddingLeft: 10, paddingRight: 30 } }
        showsHorizontalScrollIndicator={ false }
        contentContainerStyle={ { paddingHorizontal: 10 } }
        data={ data }
        keyExtractor={ item => item.kost_id }
        renderItem={ ({ item }) => (
          <TouchableOpacity
            style={ Styles.cardPopular }
            onPress={ () =>
              NavigationHelper.navigate(screenName.DetailKost, item.kost_id)
            }>
            <Image
              source={
                item?.thumb_image ? { uri: item.thumb_image } : Images.iconKost
              }
              style={ Styles.image }
            />
            <View style={ Styles.textView }>
              <Text style={ Styles.title }>{ item.nama_kost }</Text>
              <Text
                style={ {
                  color: item.status === 'tersedia' ? Colors.tosca : Colors.red,
                } }>
                { item.status }
              </Text>
              <Text style={ Styles.price }>
                Rp. { item?.harga ? item.harga.toLocaleString('id-ID') : '0' }
              </Text>
              <Text style={ Styles.address }>{ item.alamat }</Text>
            </View>
          </TouchableOpacity>
        ) }
      />
    </View>
  );
};

const Home = () => {
  const { loadingListKost, data, dataFav, error, onRefresh } = useHome();

  return (
    <View style={ { flex: 1 } }>
      <HeaderCompont title />
      <FlatList
        data={ data }
        numColumns={ 2 }
        keyExtractor={ item => item.kost_id }
        columnWrapperStyle={ {
          justifyContent: 'space-between',
          paddingHorizontal: 20,
        } }
        contentContainerStyle={ {
          paddingBottom: 100,
          backgroundColor: '#fff',
        } }
        refreshControl={
          <RefreshControl
            refreshing={ loadingListKost }
            onRefresh={ onRefresh }
            colors={ [Colors.blue] }
          />
        }
        ListHeaderComponent={
          <View
            style={ {
              justifyContent: 'space-between',
              alignItems: 'center',
              flexDirection: 'row',
              paddingHorizontal: 12,
              marginTop: 10,
            } }>
            <Text style={ { fontWeight: '600', color: Colors.black } }>
              Terbaru
            </Text>
          </View>
        }
        ListFooterComponent={ <FlastlistPopular data={ dataFav } /> }
        renderItem={ ({ item }) => (
          <TouchableOpacity
            style={ [Styles.card] }
            onPress={ () =>
              NavigationHelper.navigate(screenName.DetailKost, item.kost_id)
            }>
            <Image
              source={
                item.thumb_image ? { uri: item.thumb_image } : Images.iconKost
              }
              style={ Styles.image }
            />
            <View style={ Styles.textView }>
              <Text style={ Styles.title }>{ item.nama_kost }</Text>
              <Text
                style={ {
                  color: item.status === 'tersedia' ? Colors.tosca : Colors.red,
                } }>
                { item.status }
              </Text>
              <Text style={ Styles.price }>
                Rp. { item?.harga ? item.harga.toLocaleString('id-ID') : '0' }
              </Text>
              <Text style={ Styles.address }>{ item.alamat }</Text>
            </View>
          </TouchableOpacity>
        ) }
        ListEmptyComponent={ <NotFound /> }
      />
    </View>
  );
};

export default Home;
