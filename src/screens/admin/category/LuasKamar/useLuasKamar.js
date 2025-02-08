import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  getLuasKamar,
  addLuasKamar,
  editLuasKamar,
  deleteLuasKamar,
} from 'redux-app/kriteria/kriteriaApi';
import { Alert } from 'react-native';

const useLuasKamar = () => {
  const dispatch = useDispatch();
  const luasKamarData = useSelector(state => state.kriteria.luasKamar);
  const loading = useSelector(state => state.kriteria.loading);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [panjang, setPanjang] = useState('');
  const [lebar, setLebar] = useState('');
  const [luas, setLuas] = useState('');
  const [bobot, setBobot] = useState('');

  useEffect(() => {
    dispatch(getLuasKamar());
  }, [dispatch]);

  const handleSave = () => {
    if (!panjang || !lebar || !bobot) {
      Alert.alert('Error', 'Jarak dan Bobot harus diisi.');
      return;
    }

    const newData = { panjang, lebar, luas, bobot: parseFloat(bobot) };

    if (editingItem) {
      dispatch(editLuasKamar({ id: editingItem.id_luas, data: newData }))
        .then(() => {
          dispatch(getLuasKamar());
          setModalVisible(false);
          resetForm();
        })
        .catch(() => Alert.alert('Error', 'Gagal mengedit data.'));
    } else {
      dispatch(addLuasKamar(newData))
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
          dispatch(deleteLuasKamar(id))
            .then(() => dispatch(getLuasKamar()))
            .catch(() => Alert.alert('Error', 'Gagal menghapus data.'));
        },
      },
    ]);
  };

  const openEditModal = item => {
    setEditingItem(item);
    setPanjang(item.panjang.toString());
    setLebar(item.lebar.toString());
    setLuas(item.luas.toString());
    setBobot(item.bobot.toString());
    setModalVisible(true);
  };

  const resetForm = () => {
    setPanjang('');
    setLebar('');
    setLuas('');
    setBobot('');
    setEditingItem(null);
  };
  const handleRefresh = () => dispatch(getLuasKamar());

  return {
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
    handleRefresh,
  };
};

export default useLuasKamar;
