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
import useFasilitas from './useFasilitas';
import PDFDownloadButton from '../PDFDownloadButton';
import { Colors } from 'utils/colors';

const Fasilitas = () => {
  const {
    fasilitasData,
    loading,
    modalVisible,
    setModalVisible,
    fasilitas,
    inputFasilitas,
    setInputFasilitas,
    bobot,
    setBobot,
    editingItem,
    handleSave,
    handleDelete,
    openEditModal,
    handleRefresh,
    handleAddFasilitas,
    handleRemoveFasilitas,
    resetForm,
  } = useFasilitas();

  return (
    <View style={ { flex: 1, backgroundColor: '#f9f9f9' } }>
      <Header.Basic title='Fasilitas' />
      <TouchableOpacity
        onPress={ () => {
          resetForm();
          setModalVisible(true);
        } }
        style={ styles.addButton }>
        <Text style={ styles.addText }>
          <Icon name='add' size={ 20 } color='white' /> Tambah Fasilitas
        </Text>
      </TouchableOpacity>

      <View style={ styles.tableHeader }>
        <Text style={ styles.actionHeaderCell }>Aksi</Text>
        <Text style={ styles.headerCell }>Fasilitas</Text>
        <Text style={ styles.headerCell }>Bobot</Text>
      </View>

      <FlatList
        data={ fasilitasData }
        keyExtractor={ item => item.id_fasilitas.toString() }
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
              <TouchableOpacity onPress={ () => handleDelete(item.id_fasilitas) }>
                <Icon
                  name='delete'
                  size={ 20 }
                  color='red'
                  style={ styles.iconButton }
                />
              </TouchableOpacity>
            </View>
            <Text style={ styles.cell }>
              { Array.isArray(item.fasilitas)
                ? item.fasilitas.join(', ')
                : JSON.stringify(item.fasilitas) }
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
              { editingItem ? 'Edit Fasilitas' : 'Tambah Fasilitas' }
            </Text>

            <Text style={ { color: Colors.black } }>Fasilitas</Text>
            <View style={ styles.inputRow }>
              <TextInput
                placeholder='Tambahkan fasilitas'
                placeholderTextColor={ Colors.grey }
                value={ inputFasilitas }
                onChangeText={ setInputFasilitas }
                style={ styles.inputFlex }
              />
              <TouchableOpacity
                onPress={ handleAddFasilitas }
                style={ styles.addFasilitasButton }>
                <Icon name='add-circle' size={ 28 } color='green' />
              </TouchableOpacity>
            </View>

            { /* Menampilkan daftar fasilitas */ }
            <View style={ styles.fasilitasList }>
              { fasilitas.map((item, index) => (
                <View key={ index } style={ styles.fasilitasItem }>
                  <Text style={ styles.fasilitasText }>{ item }</Text>
                  <TouchableOpacity
                    onPress={ () => handleRemoveFasilitas(index) }
                    style={ styles.fasilitasRemoveButton }>
                    <Icon name='close' size={ 16 } color='red' />
                  </TouchableOpacity>
                </View>
              )) }
            </View>

            <Text style={ { color: Colors.black } }>Bobot</Text>
            <TextInput
              placeholder='Bobot'
              value={ bobot }
              onChangeText={ setBobot }
              keyboardType='numeric'
              placeholderTextColor={ Colors.grey }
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

      <PDFDownloadButton dataName='fasilitas' />
    </View>
  );
};

export default Fasilitas;
