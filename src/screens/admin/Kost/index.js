import { Header } from 'components/index';
import screenName from 'config/screenName';
import { NavigationHelper } from 'helpers/index';
import useKost from 'hooks-app/kost/useKost';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Kost = () => {
  const { data } = useKost();
  const [filter, setFilter] = useState(data);

  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = query => {
    setSearchQuery(query);
  };

  const handleAdd = kost_id => {
    NavigationHelper.navigate(screenName.KostAdd);
  };

  const handleView = kost_id => {
    // alert(`Edit Kost ID: ${kost_id}`);
    NavigationHelper.navigate(screenName.DetailKost, kost_id);
  };

  const handleEdit = kost_id => {
    alert(`Edit Kost ID: ${kost_id}`);
  };

  const handleDelete = kost_id => {
    const filteredData = filter.filter(item => item.kost_id !== kost_id);
    setFilter(filteredData);
    alert(`Deleted Kost ID: ${kost_id}`);
  };

  const filteredData = data.filter(item =>
    item.nama_kost.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={ styles.row }
      onPress={ () => handleView(item.kost_id) } // Pindahkan onPress ke sini
      activeOpacity={ 0.8 }>
      <View style={ styles.actionCell }>
        <Icon name='edit' size={ 20 } color='red' />
        <Icon name='delete' size={ 20 } color='red' />
      </View>
      <Text style={ styles.cell }>{ item.nama_kost }</Text>
      <Text style={ styles.cell }>{ item.harga }</Text>
      <Text style={ styles.cell }>{ item.alamat }</Text>
      <Text style={ styles.cell }>{ item.status }</Text>
    </TouchableOpacity>
  );

  return (
    <View style={ { flex: 1, backgroundColor: '#f9f9f9' } }>
      <Header.Basic title='Kost' />
      <View style={ styles.container }>
        <TouchableOpacity activeOpacity={ 0.8 } onPress={ handleAdd }>
          <Text style={ styles.addText }>
            <Icon name='add' size={ 20 } color='blue' />
            Tambah Kost
          </Text>
        </TouchableOpacity>
        <TextInput
          style={ styles.searchBar }
          placeholder='Cari Kost...'
          value={ searchQuery }
          onChangeText={ handleSearch }
        />
        <ScrollView horizontal>
          <View>
            <View style={ styles.tabelHeader }>
              <Text style={ styles.actionHeader }>Actions</Text>
              <Text style={ styles.rowHeader }>Nama Kost</Text>
              <Text style={ styles.rowHeader }>Harga</Text>
              <Text style={ styles.rowHeader }>Alamat</Text>
              <Text style={ styles.rowHeader }>Status</Text>
            </View>
            <ScrollView style={ { maxHeight: '80%' } }>
              { filteredData.length === 0 ? (
                <Text style={ styles.noDataText }>Tidak ada kost ditemukan.</Text>
              ) : (
                <FlatList
                  data={ filteredData }
                  keyExtractor={ item => item.kost_id.toString() }
                  renderItem={ renderItem }
                />
              ) }
            </ScrollView>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f9f9f9',
  },
  searchBar: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 16,
    backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  tabelHeader: {
    flexDirection: 'row',
    paddingVertical: 12,
    backgroundColor: '#e0e0e0',
    borderBottomWidth: 2,
    borderBottomColor: '#bbb',
  },
  cell: {
    flex: 4, // Sama dengan rowHeader
    width: 200, // Sama dengan rowHeader
    fontWeight: 'normal', // Opsional, jika ingin menyesuaikan fontWeight
    paddingHorizontal: 10, // Sama dengan rowHeader
    borderLeftWidth: 1,
    borderLeftColor: '#ddd',
  },
  rowHeader: {
    flex: 4,
    width: 200,
    fontWeight: 'bold',
    fontSize: 16,
    color: '#444',
    paddingHorizontal: 10,
  },
  actionHeader: {
    flex: 1,
    width: 100,
    fontWeight: 'bold',
    fontSize: 16,
    color: '#444',
    paddingHorizontal: 10,
  },
  actionCell: {
    flex: 1,
    width: 100,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  iconButton: {
    marginHorizontal: 4,
    padding: 6,
    borderRadius: 4,
  },
  noDataText: {
    textAlign: 'left',
    fontSize: 16,
    color: '#888',
    paddingTop: 20,
  },
});

export default Kost;
