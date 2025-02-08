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
import useKeamanan from './useKeamanan';

const Keamanan = () => {
  const {
    keamananData,
    loading,
    modalVisible,
    setModalVisible,
    keamanan,
    setKeamanan,
    bobot,
    setBobot,
    editingItem,
    handleSave,
    handleDelete,
    openEditModal,
  } = useKeamanan();

  return (
    <View style={ { flex: 1, backgroundColor: '#f9f9f9' } }>
      <Header.Basic title='Keamanan' />
      <View style={ styles.container }>
        <TouchableOpacity
          onPress={ () => setModalVisible(true) }
          style={ styles.addButton }>
          <Text style={ styles.addText }>
            <Icon name='add' size={ 20 } color='white' /> Tambah Keamanan
          </Text>
        </TouchableOpacity>

        <FlatList
          data={ keamananData }
          keyExtractor={ item => item.id_keamanan.toString() }
          refreshing={ loading }
          onRefresh={ () => dispatch(getKeamanan()) }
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
                <TouchableOpacity
                  onPress={ () => handleDelete(item.id_keamanan) }>
                  <Icon
                    name='delete'
                    size={ 20 }
                    color='red'
                    style={ styles.iconButton }
                  />
                </TouchableOpacity>
              </View>
              <Text style={ styles.cell }>{ item.keamanan }</Text>
              <Text style={ styles.cell }>{ item.bobot }</Text>
            </View>
          ) }
        />
      </View>

      { /* Modal for Adding/Editing */ }
      <Modal visible={ modalVisible } animationType='slide' transparent>
        <View style={ styles.modalContainer }>
          <View style={ styles.modalContent }>
            <Text style={ styles.modalTitle }>
              { editingItem ? 'Edit Keamanan' : 'Tambah Keamanan' }
            </Text>
            <TextInput
              placeholder='Keamanan'
              value={ keamanan }
              onChangeText={ setKeamanan }
              style={ styles.input }
            />
            <TextInput
              placeholder='Bobot'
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
    </View>
  );
};

export default Keamanan;
