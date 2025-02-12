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
import useHasilSPK from 'hooks-app/spk/useHasilSPK';
import Images from 'constant/Images';

const NotFound = () => (
  <View style={ Styles.notFoundContainer }>
    <Text style={ Styles.notFoundText }>Tidak ada Kost ditemukan</Text>
  </View>
);

const HasilSPK = ({ route }) => {
  const { filter = {} } = route.params || {};
  const { loading, data, error, refreshing, setRefreshing } = useHasilSPK({
    filter,
  });

  const onRefresh = () => setRefreshing(true);

  const handleSearch = () => {
    NavigationHelper.navigate(screenName.MAIN);
  };

  return loading && !refreshing ? (
    <Loading />
  ) : (
    <View style={ { flex: 1 } }>
      <Header.Basic title='Hasil SPK' size='xl' onPress={ handleSearch } />
      { error ? (
        <View style={ Styles.errorContainer }>
          <Text style={ Styles.errorText }>Gagal memuat data: { error }</Text>
        </View>
      ) : (
        <FlatList
          data={ data }
          keyExtractor={ (item, index) =>
            item?.kost_id?.toString() || index.toString()
          }
          contentContainerStyle={ {
            paddingBottom: 100,
            paddingHorizontal: 16,
            flexGrow: 1,
          } }
          refreshControl={
            <RefreshControl
              refreshing={ refreshing }
              onRefresh={ onRefresh }
              colors={ [Colors.blue] }
            />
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
                <Text style={ { color: Colors.black } }>
                  spk: { parseFloat(item.presentase.toFixed(1)) }%
                </Text>
                <Text
                  style={ {
                    color:
                      item.status === 'tersedia' ? Colors.tosca : Colors.red,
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
      ) }
    </View>
  );
};

export default HasilSPK;
