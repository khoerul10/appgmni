import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  getKeamanan,
  addKeamanan,
  editKeamanan,
  deleteKeamanan,
} from 'redux-app/kriteria/kriteriaApi';
import { Alert } from 'react-native';

const useKeamanan = () => {
  const dispatch = useDispatch();
  const keamananData = useSelector(state => state.kriteria.keamanan);
  const loading = useSelector(state => state.kriteria.loading);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [keamanan, setKeamanan] = useState('');
  const [bobot, setBobot] = useState('');

  useEffect(() => {
    dispatch(getKeamanan());
  }, [dispatch]);

  const handleSave = () => {
    if (!keamanan || !bobot) {
      Alert.alert('Error', 'Keamanan dan Bobot harus diisi.');
      return;
    }

    const newData = { keamanan, bobot: parseFloat(bobot) };

    if (editingItem) {
      dispatch(editKeamanan({ id: editingItem.id_keamanan, data: newData }))
        .then(() => {
          dispatch(getKeamanan());
          setModalVisible(false);
          resetForm();
        })
        .catch(() => Alert.alert('Error', 'Gagal mengedit data.'));
    } else {
      dispatch(addKeamanan(newData))
        .then(() => {
          setModalVisible(false);
          resetForm();
        })
        .catch(() => Alert.alert('Error', 'Gagal menambahkan data.'));
    }
  };

  const handleDelete = id => {
    Alert.alert('Konfirmasi', 'Apakah Anda yakin ingin menghapus?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        onPress: () => {
          dispatch(deleteKeamanan(id))
            .then(() => dispatch(getKeamanan()))
            .catch(() => Alert.alert('Error', 'Gagal menghapus data.'));
        },
      },
    ]);
  };

  const openEditModal = item => {
    setEditingItem(item);
    setKeamanan(item.keamanan);
    setBobot(item.bobot.toString());
    setModalVisible(true);
  };

  const resetForm = () => {
    setKeamanan('');
    setBobot('');
    setEditingItem(null);
  };

  return {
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
  };
};

export default useKeamanan;
