import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import {
  deleteFavorit,
  getRekomendasiUser,
} from 'redux-app/rekomendasi/rekomendasiApi';
import { Alert } from 'react-native';

const useFavorit = () => {
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const { loading, listRekomendasiUser, error } = useSelector(
    state => state.rekomendasi,
  );

  useEffect(() => {
    dispatch(getRekomendasiUser());
  }, [dispatch]);

  useEffect(() => {
    setData(Array.isArray(listRekomendasiUser) ? listRekomendasiUser : []);
  }, [listRekomendasiUser]);

  const refreshData = async() => {
    setRefreshing(true);
    await dispatch(getRekomendasiUser());
    setRefreshing(false);
  };

  const handleDelete = id => {
    // Tampilkan dialog konfirmasi
    Alert.alert(
      'Konfirmasi Penghapusan', // Judul dialog
      'Apakah Anda yakin ingin menghapus?', // Pesan dialog
      [
        {
          text: 'Batal', // Teks tombol batal
          style: 'cancel', // Gaya tombol batal
        },
        {
          text: 'Hapus', // Teks tombol konfirmasi
          style: 'destructive', // Gaya tombol konfirmasi
          onPress: () => {
            // Lanjutkan dengan penghapusan jika pengguna mengonfirmasi
            dispatch(deleteFavorit(id))
              .then(() => {
                // Tampilkan pesan berhasil
                alert('Data berhasil dihapus.');
                // Refresh data setelah penghapusan
                dispatch(getRekomendasiUser());
              })
              .catch(err => {
                // Tampilkan pesan error jika gagal
                alert(`Gagal menghapus data: ${err.message}`);
              });
          },
        },
      ],
      { cancelable: true }, // Dialog dapat ditutup dengan menekan area di luar
    );
  };

  return {
    loading,
    data,
    error,
    refreshing,
    refreshData,
    handleDelete,
  };
};

export default useFavorit;
