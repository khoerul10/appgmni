import React, { useState } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Images from 'constant/Images';
import useKost from 'hooks-app/kost/useKost';
import { Loading } from 'components/index';
import { NavigationHelper } from 'helpers/index';
import screenName from 'config/screenName';

const NotFound = () => {
  return (
    <View style={ styles.notFoundContainer }>
      <Text style={ styles.notFoundText }>Tidak ada Kost ditemukan</Text>
    </View>
  );
};

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const { loadingListKost, data, error } = useKost(searchTerm);

  const handleSearch = () => {
    setSearchTerm(searchQuery);
  };

  return (
    <View style={ styles.container }>
      <Text style={ styles.titleHeader }>Cari Kost</Text>

      <View style={ styles.searchContainer }>
        <TextInput
          style={ styles.searchInput }
          placeholder='Cari Kost...'
          value={ searchQuery }
          onChangeText={ setSearchQuery }
          onSubmitEditing={ handleSearch }
        />
        <TouchableOpacity
          onPress={ handleSearch }
          style={ { backgroundColor: 'red', borderRadius: 10 } }>
          <Icon name='search' size={ 24 } style={ styles.searchIcon } />
        </TouchableOpacity>
      </View>

      { loadingListKost ? (
        <Loading />
      ) : data && data.length > 0 ? (
        <FlatList
          data={ data }
          keyExtractor={ item => item.id }
          renderItem={ ({ item }) => (
            <View style={ styles.card }>
              <TouchableOpacity
                onPress={ () =>
                  NavigationHelper.navigate(
                    screenName.DetailKost,
                    item.nama_kost,
                  )
                } // Navigasi ke DetailKost
              >
                <Image
                  source={
                    item.thumb_image ? { uri: item.thumb_image } : Images.iconKost
                  }
                  style={ styles.image }
                />
                <View style={ styles.textView }>
                  <Text style={ styles.title }>{ item.nama_kost }</Text>
                  <Text style={ styles.price }>{ item.harga }</Text>
                  <Text style={ styles.address }>{ item.alamat }</Text>
                </View>
              </TouchableOpacity>
            </View>
          ) }
          numColumns={ 2 }
          showsVerticalScrollIndicator={ false }
        />
      ) : (
        <NotFound />
      ) }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    marginBottom: 50,
  },
  titleHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    marginTop: 50,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 15,
    marginBottom: 15,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    // borderColor: '#ccc',
    // borderWidth: 1,
    borderRadius: 20,
    paddingLeft: 15,
  },
  searchIcon: {
    padding: 10,
  },
  card: {
    width: '48%',
    margin: 5,
    backgroundColor: '#fff',
    borderTopEndRadius: 20,
    borderTopStartRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 100,
    borderBottomWidth: 2,
    borderBottomColor: '#000',
  },
  textView: {
    marginHorizontal: 15,
    paddingBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'left',
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF5722',
    marginTop: 5,
  },
  address: {
    fontSize: 12,
    color: '#555',
    marginTop: 3,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: 16,
    color: '#555',
  },
});

export default Search;
