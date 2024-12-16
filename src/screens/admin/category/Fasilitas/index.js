import { Header } from 'components/index';
import useFasilitas from 'hooks-app/kategori/fasilitas/useFasilitas';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from 'utils/colors';

const Fasilitas = () => {
  const { data, refetch } = useFasilitas();

  const handleAdd = () => {
    // tambah fasilitas
  };

  const handleEdit = id => {
    alert(`Edit Fasilitas ID: ${id}`);
  };

  const handleDelete = async id => {
    try {
      // Lakukan permintaan API untuk menghapus data (simulasi)
      await deleteFasilitas(id); // Pastikan fungsi deleteFasilitas ada
      alert(`Deleted Fasilitas ID: ${id}`);
      refetch(); // Perbarui data setelah penghapusan
    } catch (error) {
      alert('Gagal menghapus data.');
    }
  };

  const renderItem = ({ item }) => (
    <View style={ styles.row }>
      <View style={ styles.actionCell }>
        <TouchableOpacity onPress={ () => handleEdit(item.id_fasilitas) }>
          <Icon name='edit' size={ 20 } color='blue' style={ styles.iconButton } />
        </TouchableOpacity>
        <TouchableOpacity onPress={ () => handleDelete(item.id_fasilitas) }>
          <Icon name='delete' size={ 20 } color='red' style={ styles.iconButton } />
        </TouchableOpacity>
      </View>
      <Text style={ styles.cell }>{ JSON.parse(item.fasilitas).join(' , ') }</Text>
      <Text style={ styles.cell }>{ item.bobot }</Text>
    </View>
  );

  return (
    <View style={ { flex: 1, backgroundColor: '#f9f9f9' } }>
      <Header.Basic title='Fasilitas' />
      <View style={ styles.container }>
        <TouchableOpacity
          activeOpacity={ 0.8 }
          onPress={ handleAdd }
          style={ styles.addButton }>
          <Text style={ styles.addText }>
            <Icon name='add' size={ 20 } color='white' /> Tambah Fasilitas
          </Text>
        </TouchableOpacity>
        <View>
          <View style={ styles.tabelHeader }>
            <Text style={ styles.actionHeader }>Actions</Text>
            <Text style={ styles.rowHeader }>Fasilitas</Text>
            <Text style={ styles.rowHeader }>Bobot</Text>
          </View>
          { data.length === 0 ? (
            <Text style={ styles.noDataText }>
              Tidak ada Fasilitas ditemukan.
            </Text>
          ) : (
            <FlatList
              data={ data }
              keyExtractor={ item => item.id_fasilitas.toString() }
              renderItem={ renderItem }
              style={ { maxHeight: '80%' } }
            />
          ) }
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f9f9f9',
  },
  addButton: {
    backgroundColor: Colors.blue,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  addText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  tabelHeader: {
    flexDirection: 'row',
    paddingVertical: 12,
    backgroundColor: '#e0e0e0',
    borderBottomWidth: 2,
    borderBottomColor: '#bbb',
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  cell: {
    flex: 4,
    paddingHorizontal: 10,
    fontSize: 14,
    color: '#444',
  },
  rowHeader: {
    flex: 4,
    paddingHorizontal: 10,
    fontWeight: 'bold',
    fontSize: 16,
    color: '#444',
  },
  actionHeader: {
    flex: 2,
    paddingHorizontal: 10,
    fontWeight: 'bold',
    fontSize: 16,
    color: '#444',
  },
  actionCell: {
    flex: 2,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  iconButton: {
    marginHorizontal: 4,
    padding: 6,
    borderRadius: 4,
  },
  noDataText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#888',
    paddingVertical: 20,
  },
});

export default Fasilitas;
