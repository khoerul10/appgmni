import React, { useState } from 'react';
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  Image,
  RefreshControl,
} from 'react-native';
import useKost from 'hooks-app/kost/useKost';
import Styles from './style';
import { Colors } from 'utils/colors';
import { NavigationHelper } from 'helpers/index';
import screenName from 'config/screenName';
import Header from 'components/Header';
import { Loading } from 'components/index';
import Images from 'constant/Images';

const NotFound = () => {
  return (
    <View style={ Styles.notFoundContainer }>
      <Text style={ Styles.notFoundText }>Tidak ada Kost ditemukan</Text>
    </View>
  );
};

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const {
    loadingListKost,
    data,
    error,
    handleSearch,
    refreshing,
    setRefreshing,
  } = useKost();

  const onSearchSubmit = () => {
    handleSearch(searchQuery); // Jalankan pencarian dengan query saat Enter ditekan
  };

  const onRefresh = () => {
    setRefreshing(true);
    handleSearch(searchQuery); // Jalankan ulang pencarian pada pull-to-refresh
    setRefreshing(false);
  };

  return loadingListKost && !refreshing ? (
    <Loading />
  ) : (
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
        // flex: 1,
        backgroundColor: '#fff',
      } }
      refreshControl={
        <RefreshControl
          refreshing={ refreshing } // Use the refreshing state
          onRefresh={ onRefresh } // Updated refresh function
          colors={ [Colors.blue] }
        />
      }
      ListHeaderComponent={
        <>
          <Header.Search
            value={ searchQuery }
            onSubmitEditing={ onSearchSubmit } // Jalankan pencarian saat Enter ditekan
            onChangeText={ setSearchQuery } // Perbarui query di state
          />
          <View style={ { paddingHorizontal: 16 } }>
            <Text style={ { fontSize: 16, color: Colors.grey } }>
              Apakah Anda ingin menggunakan Sistem SPK?
            </Text>
            <TouchableOpacity
              style={ {
                backgroundColor: Colors.blue,
                padding: 10,
                marginTop: 5,
                borderRadius: 5,
              } }
              onPress={ () => NavigationHelper.navigate(screenName.Spk) }>
              <Text style={ { color: '#fff', textAlign: 'center' } }>
                Gunakan SPK
              </Text>
            </TouchableOpacity>

            <Text
              style={ {
                fontSize: 20,
                fontWeight: 'bold',
                marginTop: 10,
                color: Colors.black,
              } }>
              List Kost
            </Text>
          </View>
        </>
      }
      renderItem={ ({ item }) => (
        <TouchableOpacity
          style={ Styles.card }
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
              Rp { item?.harga ? item?.harga.toLocaleString('id-ID') : '0' } /
              bulan
            </Text>
            <Text style={ Styles.address }>{ item.alamat }</Text>
          </View>
        </TouchableOpacity>
      ) }
      ListEmptyComponent={ <NotFound /> }
    />
  );
};

export default Search;
