import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  getHarga,
  addHarga,
  editHarga,
  deleteHarga,
} from 'redux-app/kriteria/kriteriaApi';
import { Alert } from 'react-native';

const useHarga = () => {
  const dispatch = useDispatch();
  const hargaData = useSelector(state => state.kriteria.harga);
  const loading = useSelector(state => state.kriteria.loading);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [bobot, setBobot] = useState('');

  useEffect(() => {
    dispatch(getHarga());
  }, [dispatch]);

  const handleSave = () => {
    if (!min || !max || !bobot) {
      Alert.alert('Error', 'Harga Min / Max dan Bobot harus diisi.');
      return;
    }

    const newData = {
      min_harga: min,
      max_harga: max,
      bobot: parseFloat(bobot),
    };

    if (editingItem) {
      dispatch(editHarga({ id: editingItem.harga_id, data: newData }))
        .then(() => {
          dispatch(getHarga());
          setModalVisible(false);
          resetForm();
        })
        .catch(() => Alert.alert('Error', 'Gagal mengedit data.'));
    } else {
      dispatch(addHarga(newData))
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
          dispatch(deleteHarga(id))
            .then(() => dispatch(getHarga()))
            .catch(() => Alert.alert('Error', 'Gagal menghapus data.'));
        },
      },
    ]);
  };

  const openEditModal = item => {
    setEditingItem(item);
    setMin(item?.min_harga?.toString() || '');
    setMax(item?.max_harga?.toString() || '');
    setBobot(item?.bobot?.toString() || '');
    setModalVisible(true);
  };

  const resetForm = () => {
    setMin('');
    setMax('');
    setBobot('');
    setEditingItem(null);
  };

  const handleRefresh = () => dispatch(getHarga());

  return {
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
  };
};

export default useHarga;
