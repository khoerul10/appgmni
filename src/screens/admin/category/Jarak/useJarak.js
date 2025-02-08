import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  getJarak,
  addJarak,
  editJarak,
  deleteJarak,
} from 'redux-app/kriteria/kriteriaApi';
import { Alert } from 'react-native';

const useJarak = () => {
  const dispatch = useDispatch();
  const jarakData = useSelector(state => state.kriteria.jarak);
  const loading = useSelector(state => state.kriteria.loading);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [jarak, setJarak] = useState('');
  const [bobot, setBobot] = useState('');
  const [satuan, setSatuan] = useState('meter'); // Default satuan

  useEffect(() => {
    dispatch(getJarak());
  }, [dispatch]);

  const handleSave = () => {
    if (!jarak || !bobot) {
      Alert.alert('Error', 'Jarak dan Bobot harus diisi.');
      return;
    }

    const newData = { jarak, bobot: parseFloat(bobot), satuan };

    if (editingItem) {
      dispatch(editJarak({ id: editingItem.id_jarak, data: newData }))
        .then(() => {
          dispatch(getJarak());
          setModalVisible(false);
          resetForm();
        })
        .catch(() => Alert.alert('Error', 'Gagal mengedit data.'));
    } else {
      dispatch(addJarak(newData))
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
          dispatch(deleteJarak(id))
            .then(() => dispatch(getJarak()))
            .catch(() => Alert.alert('Error', 'Gagal menghapus data.'));
        },
      },
    ]);
  };

  const openEditModal = item => {
    setEditingItem(item);
    setJarak(item.jarak.toString());
    setBobot(item.bobot.toString());
    setSatuan(item.satuan || 'meter');
    setModalVisible(true);
  };

  const resetForm = () => {
    setJarak('');
    setBobot('');
    setSatuan('meter');
    setEditingItem(null);
  };

  return {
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
  };
};

export default useJarak;
