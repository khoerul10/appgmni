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
import useJarak from './useJarak';
import PDFDownloadButton from '../PDFDownloadButton';
import { Colors } from 'utils/colors';

const Jarak = () => {
  const {
    jarakData,
    loading,
    modalVisible,
    setModalVisible,
    jarak,
    setJarak,
    bobot,
    setBobot,
    satuan,
    setSatuan,
    editingItem,
    handleSave,
    handleDelete,
    openEditModal,
  } = useJarak();

  return (
    <View style={ { flex: 1, backgroundColor: '#f9f9f9' } }>
      <Header.Basic title='Jarak' />
      <TouchableOpacity
        onPress={ () => setModalVisible(true) }
        style={ styles.addButton }>
        <Text style={ styles.addText }>
          <Icon name='add' size={ 20 } color='white' /> Tambah Jarak
        </Text>
      </TouchableOpacity>

      <View style={ styles.tableHeader }>
        <Text style={ styles.actionHeaderCell }>Aksi</Text>
        <Text style={ styles.headerCell }>Jarak</Text>
        <Text style={ styles.headerCell }>Bobot</Text>
      </View>

      <FlatList
        data={ jarakData }
        keyExtractor={ item => item.id_jarak.toString() }
        refreshing={ loading }
        onRefresh={ () => dispatch(getJarak()) }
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
              <TouchableOpacity onPress={ () => handleDelete(item.id_jarak) }>
                <Icon
                  name='delete'
                  size={ 20 }
                  color='red'
                  style={ styles.iconButton }
                />
              </TouchableOpacity>
            </View>
            <Text style={ styles.cell }>
              { item.jarak } { item.satuan }
            </Text>
            <Text style={ styles.cell }>{ item.bobot }</Text>
          </View>
        ) }
      />

      { /* Modal for Adding/Editing */ }
      <Modal visible={ modalVisible } animationType='slide' transparent>
        <View style={ styles.modalContainer }>
          <View style={ styles.modalContent }>
            <Text style={ styles.modalTitle }>
              { editingItem ? 'Edit Jarak' : 'Tambah Jarak' }
            </Text>

            { /* Label dan Input untuk Jarak */ }
            <Text style={ styles.inputLabel }>Jarak</Text>
            <TextInput
              placeholder='Masukkan Jarak'
              placeholderTextColor={ Colors.grey }
              value={ jarak }
              onChangeText={ setJarak }
              keyboardType='numeric'
              style={ styles.input }
            />

            { /* Dropdown Pilihan Satuan */ }
            <Text style={ styles.inputLabel }>Satuan</Text>
            <View style={ styles.dropdown }>
              <TouchableOpacity
                onPress={ () => setSatuan('meter') }
                style={ [
                  styles.dropdownItem,
                  satuan === 'meter' && styles.selected,
                ] }>
                <Text
                  style={
                    satuan === 'meter'
                      ? styles.selectedText
                      : styles.selectedDefault
                  }>
                  Meter
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={ () => setSatuan('kilometer') }
                style={ [
                  styles.dropdownItem,
                  satuan === 'kilometer' && styles.selected,
                ] }>
                <Text
                  style={
                    satuan === 'kilometer'
                      ? styles.selectedText
                      : styles.selectedDefault
                  }>
                  Kilometer
                </Text>
              </TouchableOpacity>
            </View>

            { /* Label dan Input untuk Bobot */ }
            <Text style={ styles.inputLabel }>Bobot</Text>
            <TextInput
              placeholder='Masukkan Bobot'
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

      <PDFDownloadButton dataName='jarak' />
    </View>
  );
};

export default Jarak;
