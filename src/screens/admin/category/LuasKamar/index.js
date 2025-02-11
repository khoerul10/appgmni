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
import useLuasKamar from './useLuasKamar';
import PDFDownloadButton from '../PDFDownloadButton';
import { Colors } from 'utils/colors';

const LuasKamar = () => {
  const {
    luasKamarData,
    loading,
    modalVisible,
    setModalVisible,
    panjang,
    setPanjang,
    lebar,
    setLebar,
    luas,
    setLuas,
    bobot,
    setBobot,
    editingItem,
    handleSave,
    handleDelete,
    openEditModal,
  } = useLuasKamar();

  const handlePanjangChange = value => {
    setPanjang(value);
    setLuas((parseFloat(value) * parseFloat(lebar)).toString() || '');
  };

  const handleLebarChange = value => {
    setLebar(value);
    setLuas((parseFloat(panjang) * parseFloat(value)).toString() || '');
  };

  return (
    <View style={ { flex: 1, backgroundColor: '#f9f9f9' } }>
      <Header.Basic title='Luas Kamar' />
      <TouchableOpacity
        onPress={ () => setModalVisible(true) }
        style={ styles.addButton }>
        <Text style={ styles.addText }>
          <Icon name='add' size={ 20 } color='white' /> Tambah Luas Kamar
        </Text>
      </TouchableOpacity>

      <View style={ styles.tableHeader }>
        <Text style={ styles.actionHeaderCell }>Aksi</Text>
        <Text style={ styles.headerCell }>Panjang</Text>
        <Text style={ styles.headerCell }>Lebar</Text>
        <Text style={ styles.headerCell }>Luas</Text>
        <Text style={ styles.headerCell }>Bobot</Text>
      </View>

      <FlatList
        data={ luasKamarData }
        keyExtractor={ item => item.id_luas.toString() }
        refreshing={ loading }
        onRefresh={ () => dispatch(getLuasKamar()) }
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
              <TouchableOpacity onPress={ () => handleDelete(item.id_luas) }>
                <Icon
                  name='delete'
                  size={ 20 }
                  color='red'
                  style={ styles.iconButton }
                />
              </TouchableOpacity>
            </View>
            <Text style={ styles.cell }>{ item.panjang }</Text>
            <Text style={ styles.cell }>{ item.lebar }</Text>
            <Text style={ styles.cell }>{ item.luas }</Text>
            <Text style={ styles.cell }>{ item.bobot }</Text>
          </View>
        ) }
      />

      { /* Modal for Adding/Editing */ }
      <Modal visible={ modalVisible } animationType='slide' transparent>
        <View style={ styles.modalContainer }>
          <View style={ styles.modalContent }>
            <Text style={ styles.modalTitle }>
              { editingItem ? 'Edit Luas Kamar' : 'Tambah Luas Kamar' }
            </Text>
            <Text style={ { color: Colors.black } }>Panjang</Text>
            <TextInput
              placeholder='Panjang'
              placeholderTextColor={ Colors.grey }
              value={ panjang }
              onChangeText={ handlePanjangChange }
              keyboardType='numeric'
              style={ styles.input }
            />
            <Text style={ { color: Colors.black } }>Lebar</Text>
            <TextInput
              placeholder='Lebar'
              placeholderTextColor={ Colors.grey }
              value={ lebar }
              onChangeText={ handleLebarChange }
              keyboardType='numeric'
              style={ styles.input }
            />
            <Text style={ { color: Colors.black } }>Luas</Text>
            <TextInput
              placeholder='Luas'
              // placeholderTextColor={Colors.grey}
              value={ luas }
              editable={ false }
              style={ { backgroundColor: '#ddd', color: Colors.secondGrey } }
            />
            <Text style={ { color: Colors.black } }>Bobot</Text>
            <TextInput
              placeholder='Bobot'
              placeholderTextColor={ Colors.grey }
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

      <PDFDownloadButton dataName='luas' />
    </View>
  );
};

export default LuasKamar;
