import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from 'utils/colors';
import useKost from 'hooks-app/kost/useKost';
import { Header } from 'components/index';
import PDFDownloadButton from '../category/PDFDownloadButton';

const Kost = () => {
  const { data, handleAdd, handleDelete, handleView, isRefreshing, onRefresh } =
    useKost();

  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = query => {
    setSearchQuery(query);
  };

  // Refresh handler

  // Filter data based on search query
  const filteredData = data.filter(item =>
    item.nama_kost.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const renderItem = ({ item }) => (
    <View style={ styles.Card }>
      <Image
        source={ { uri: item.thumb_image } } // Placeholder gambar avatar
        style={ styles.avatar }
      />
      <View style={ styles.textContainer }>
        <TouchableOpacity onPress={ () => handleView(item.kost_id) }>
          <Text style={ styles.name }>{ item.nama_kost }</Text>
          <Text style={ styles.harga }>
            Harga: { item.harga.toLocaleString('id-ID') }
          </Text>
        </TouchableOpacity>
      </View>
      { /* Close Button */ }
      <TouchableOpacity
        onPress={ () => handleDelete(item.kost_id) }
        style={ styles.closeButton }>
        <Icon name='delete' size={ 20 } color={ Colors.white } />
      </TouchableOpacity>
    </View>
  );

  // Component to show when no data is available
  const renderEmpty = () => (
    <View style={ styles.noDataContainer }>
      <Text style={ styles.noDataText }>Kost tidak ditemukan</Text>
    </View>
  );

  return (
    <View style={ { flex: 1, backgroundColor: 'white' } }>
      <Header.Basic
        title='Kost'
        size={ 36 }
        child={
          <TouchableOpacity
            activeOpacity={ 0.8 }
            onPress={ handleAdd }
            style={ styles.addButton }>
            <Icon name='add' size={ 20 } color={ Colors.blue } />
          </TouchableOpacity>
        }
      />
      <TextInput
        style={ styles.searchBar }
        placeholder='Cari Kost...'
        placeholderTextColor={ Colors.grey }
        value={ searchQuery }
        onChangeText={ handleSearch }
      />
      <FlatList
        data={ filteredData }
        keyExtractor={ item => item.kost_id.toString() }
        renderItem={ renderItem }
        ListEmptyComponent={ renderEmpty } // Display the empty message when no data matches
        refreshControl={
          <RefreshControl refreshing={ isRefreshing } onRefresh={ onRefresh } />
        }
        contentContainerStyle={ styles.list }
      />
      <PDFDownloadButton dataName='kost' />
    </View>
  );
};

const styles = StyleSheet.create({
  addButton: {
    backgroundColor: Colors.white,
    padding: 5,
    borderRadius: 8,
    alignItems: 'center',
  },
  searchBar: {
    height: 40,
    borderColor: '#ddd',
    color: Colors.black,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    margin: 10,
    // backgroundColor: Colors.white,
  },
  list: {
    padding: 10,
    backgroundColor: '#f9f9f9',
  },
  Card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginBottom: 10,
    borderRadius: 8,
    paddingRight: 10,
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  textContainer: {
    flex: 1,
    marginLeft: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  harga: {
    fontSize: 14,
    color: '#666',
  },
  checkbox: {
    marginRight: 20,
  },
  closeButton: {
    backgroundColor: Colors.red,
    padding: 5,
    borderRadius: 20,
    alignItems: 'center',
    top: 0,
    right: 0,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  noDataText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.grey,
  },
});

export default Kost;
