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
import Icon from 'react-native-vector-icons/Feather';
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
          } }>
          <TouchableOpacity
            onPress={ () => NavigationHelper.navigate(screenName.Favorit) }>
            <Icon name='heart' size={ 20 } color='#888' style={ Styles.icon } />
          </TouchableOpacity>
        </View>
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
        <Text style={ { fontWeight: '600' } }>Paling Banyak Diminati</Text>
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
              <Text style={ Styles.price }>{ item.harga }</Text>
              <Text style={ Styles.address }>{ item.alamat }</Text>
            </View>
          </TouchableOpacity>
        ) }
      />
      { /* Bagian Terbaru */ }
      <View
        style={ {
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: 'row',
          paddingHorizontal: 12,
          marginBottom: 10,
        } }>
        <Text style={ { fontWeight: '600' } }>Terbaru</Text>
      </View>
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
        ListHeaderComponent={ <FlastlistPopular data={ dataFav } /> }
        renderItem={ ({ item }) => (
          <TouchableOpacity
            style={ [
              Styles.card,
              { marginTop: !dataFav || dataFav.length > 0 ? 10 : 0 },
            ] }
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
              <Text style={ Styles.price }>{ item.harga }</Text>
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
