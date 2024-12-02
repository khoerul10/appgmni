import React, { useCallback, useState } from 'react';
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

const NotFound = () => {
  return (
    <View style={ Styles.notFoundContainer }>
      <Text style={ Styles.notFoundText }>Tidak ada Kost ditemukan</Text>
    </View>
  );
};

const FlastlistPopular = ({ data }) => {
  return (
    <View>
      <View
        style={ {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexDirection: 'row',
          paddingHorizontal: 12,
          marginTop: 15,
        } }>
        <Text style={ { fontWeight: '600' } }>Paling banyak Diminati</Text>
      </View>
      <FlatList
        horizontal={ true }
        style={ { paddingVertical: 10 } }
        showsHorizontalScrollIndicator={ false }
        contentContainerStyle={ { paddingHorizontal: 10 } }
        data={ data }
        keyExtractor={ item => item.nama_kost }
        renderItem={ ({ item }) => (
          <TouchableOpacity
            style={ Styles.cardPopular }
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
      />
      <View
        style={ {
          display: 'flex',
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

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const { loadingListKost, data, error } = useKost(searchTerm);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleSearch = () => {
    setSearchTerm(searchQuery);
  };

  // Fungsi untuk menangani penyegaran
  const onRefresh = useCallback(() => {
    setIsRefreshing(true);

    // Simulasi pengambilan data (gantikan dengan API call jika diperlukan)
    setTimeout(() => {
      setIsRefreshing(false);
    }, 2000);
  }, []);

  return (
    <FlatList
      data={ data }
      numColumns={ 2 }
      keyExtractor={ item => item.nama_kost }
      columnWrapperStyle={ {
        justifyContent: 'space-between',
        paddingHorizontal: 12,
      } }
      contentContainerStyle={ {
        paddingBottom: 100,
        // marginTop: 10,
        backgroundColor: '#fff',
      } }
      refreshControl={
        <RefreshControl
          refreshing={ isRefreshing }
          onRefresh={ onRefresh }
          colors={ [Colors.blue] }
        />
      }
      ListHeaderComponent={
        <>
          <Header.Search
            value={ searchQuery }
            onSubmitEditing={ handleSearch }
            onChangeText={ setSearchQuery }
          />
          { /* <View style={Styles.inputContainer}>
            <Icon name="search" size={20} color="#888" style={Styles.icon} />
            <TextInput
              style={Styles.textInput}
              placeholder="Cari Kost..."
              value={searchQuery}
              placeholderTextColor="#888"
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
            />
          </View> */ }
          { !searchQuery && <FlastlistPopular data={ data } /> }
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
  );
};

export default Search;
