import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Alert } from 'react-native';
import {
  getFasilitas,
  addFasilitas,
  editFasilitas,
  deleteFasilitas,
} from 'redux-app/kriteria/kriteriaApi';

const useFasilitas = () => {
  const dispatch = useDispatch();
  const fasilitasData = useSelector(state => state.kriteria.fasilitas);
  const loading = useSelector(state => state.kriteria.loading);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [fasilitas, setFasilitas] = useState([]);
  const [inputFasilitas, setInputFasilitas] = useState('');
  const [bobot, setBobot] = useState('');

  useEffect(() => {
    dispatch(getFasilitas());
  }, [dispatch]);

  const handleAddFasilitas = () => {
    if (inputFasilitas.trim() !== '') {
      setFasilitas(prev => [...prev, inputFasilitas]);
      setInputFasilitas('');
    }
  };

  const handleRemoveFasilitas = index => {
    setFasilitas(prev => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    if (fasilitas.length === 0 || !bobot) {
      Alert.alert('Error', 'Fasilitas dan Bobot harus diisi.');
      return;
    }

    const newData = { fasilitas, bobot: parseFloat(bobot) };

    if (editingItem) {
      dispatch(editFasilitas({ id: editingItem.id_fasilitas, data: newData }))
        .then(() => {
          dispatch(getFasilitas());
          setModalVisible(false);
          resetForm();
        })
        .catch(() => Alert.alert('Error', 'Gagal mengedit data.'));
    } else {
      dispatch(addFasilitas(newData))
        .then(() => {
          dispatch(getFasilitas());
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
          dispatch(deleteFasilitas(id))
            .then(() => dispatch(getFasilitas()))
            .catch(() => Alert.alert('Error', 'Gagal menghapus data.'));
        },
      },
    ]);
  };

  const openEditModal = item => {
    setEditingItem(item);
    setFasilitas(item.fasilitas || []); // Pastikan data adalah array
    setBobot(item.bobot.toString());
    setModalVisible(true);
  };

  const resetForm = () => {
    setFasilitas([]);
    setInputFasilitas('');
    setBobot('');
    setEditingItem(null);
  };

  const handleRefresh = () => dispatch(getFasilitas());

  return {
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
  };
};

export default useFasilitas;
