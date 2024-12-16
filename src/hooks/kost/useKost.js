import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { deleteKost, getListKost } from 'redux-app/kost/kostApi';
import { Alert } from 'react-native';
import { NavigationHelper } from 'helpers/index';
import screenName from 'config/screenName';

const useKost = () => {
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const [initialQuery] = useState(''); // Query default saat pertama kali
  const [refreshing, setRefreshing] = useState(false); // Added state for refresh control
  const [isRefreshing, setIsRefreshing] = useState(false);
  // Mengambil state loading, list, dan error dari Redux store
  const { loadingListKost, listKost, error } = useSelector(state => state.kost);

  // Fungsi untuk menjalankan pencarian
  const handleSearch = query => {
    const params = {
      search: query,
    };
    dispatch(getListKost(params));
  };

  useEffect(() => {
    // Panggil data awal saat komponen pertama kali diakses
    handleSearch(initialQuery);
  }, [dispatch, initialQuery]);

  useEffect(() => {
    setData(Array.isArray(listKost) ? listKost : []);
  }, [listKost]);

  const handleAdd = () => {
    NavigationHelper.navigate(screenName.KostAdd);
  };

  const handleView = id => {
    NavigationHelper.navigate(screenName.KostEdit, id);
  };

  const handleDelete = id => {
    // Tampilkan dialog konfirmasi
    Alert.alert(
      'Konfirmasi Penghapusan', // Judul dialog
      'Apakah Anda yakin ingin menghapus kost ini?', // Pesan dialog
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
            dispatch(deleteKost(id))
              .then(() => {
                // Tampilkan pesan berhasil
                alert('Data berhasil dihapus.');
                // Refresh data setelah penghapusan
                handleSearch(initialQuery);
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

  const handleEdit = id => {
    alert(`Edit Kost ID: ${id}`);
  };

  const onRefresh = () => {
    setIsRefreshing(true);
    handleSearch(initialQuery);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 2000);
  };

  return {
    loadingListKost,
    data,
    error,
    refreshing, // Return the refreshing state
    setRefreshing, // Return the function to set refreshing state
    handleSearch, // Fungsi handleSearch untuk pencarian
    handleDelete,
    handleAdd,
    handleView,
    handleEdit,
    isRefreshing,
    onRefresh,
  };
};

export default useKost;
