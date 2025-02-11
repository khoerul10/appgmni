import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Header } from 'components/index';
import styles from './style';
import useHarga from './useHarga';
import PDFDownloadButton from '../PDFDownloadButton';
import { Colors } from 'utils/colors';

const Harga = () => {
  const {
    hargaData,
    loading,
    modalVisible,
    setModalVisible,
    min,
    setMin,
    max,
    setMax,
    bobot,
    setBobot,
    editingItem,
    handleSave,
    handleDelete,
    openEditModal,
    handleRefresh,
  } = useHarga();

  return (
    <View style={ { flex: 1, backgroundColor: '#f9f9f9' } }>
      <Header.Basic title='Harga' />
      <TouchableOpacity
        onPress={ () => setModalVisible(true) }
        style={ styles.addButton }>
        <Text style={ styles.addText }>
          <Icon name='add' size={ 20 } color='white' /> Tambah Harga
        </Text>
      </TouchableOpacity>

      <View style={ styles.tableHeader }>
        <Text style={ styles.tableHeaderCell }>Aksi</Text>
        <Text style={ styles.headerCell }>Min Harga</Text>
        <Text style={ styles.headerCell }>Max Harga</Text>
        <Text style={ styles.headerCell }>Bobot</Text>
      </View>

      <FlatList
        data={ hargaData }
        keyExtractor={ item => item.harga_id.toString() }
        refreshing={ loading }
        onRefresh={ handleRefresh }
        renderItem={ ({ item }) => (
          <View style={ styles.row }>
            <View style={ styles.actionCell }>
              <TouchableOpacity onPress={ () => openEditModal(item) }>
                <Icon
                  name='edit'
                  size={ 20 }
                  color='blue'
                  style={ styles.iconButton }
                />
              </TouchableOpacity>
              <TouchableOpacity onPress={ () => handleDelete(item.harga_id) }>
                <Icon
                  name='delete'
                  size={ 20 }
                  color='red'
                  style={ styles.iconButton }
                />
              </TouchableOpacity>
            </View>
            <Text style={ styles.cell }>{ item.min_harga }</Text>
            <Text style={ styles.cell }>{ item.max_harga }</Text>
            <Text style={ styles.cell }>{ item.bobot }</Text>
          </View>
        ) }
      />

      { /* Modal for Adding/Editing */ }
      <Modal visible={ modalVisible } animationType='slide' transparent>
        <View style={ styles.modalContainer }>
          <View style={ styles.modalContent }>
            <Text style={ styles.modalTitle }>
              { editingItem ? 'Edit Harga' : 'Tambah Harga' }
            </Text>
            <Text style={ { color: Colors.black } }>Harga Min</Text>
            <TextInput
              placeholder='Masukkan Minimal Harga'
              value={ min }
              placeholderTextColor={ Colors.black }
              onChangeText={ setMin }
              keyboardType='numeric'
              style={ styles.input }
            />
            <Text style={ { color: Colors.black } }>Harga Max</Text>
            <TextInput
              placeholder='Max'
              placeholderTextColor={ Colors.black }
              value={ max }
              onChangeText={ setMax }
              keyboardType='numeric'
              style={ styles.input }
            />
            <Text style={ { color: Colors.black } }>Bobot</Text>
            <TextInput
              placeholder='Bobot'
              placeholderTextColor={ Colors.black }
              value={ bobot }
              onChangeText={ setBobot }
              keyboardType='numeric'
              style={ styles.input }
            />
            <View style={ styles.modalActions }>
              <TouchableOpacity
                onPress={ () => setModalVisible(false) }
                style={ styles.cancelButton }>
                <Text style={ styles.buttonText }>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={ handleSave } style={ styles.saveButton }>
                <Text style={ styles.buttonText }>Simpan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <PDFDownloadButton dataName='harga' />
    </View>
  );
};

export default Harga;
