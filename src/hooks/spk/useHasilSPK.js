import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { getSPK } from 'redux-app/spk/spkAPI';

const useHasilSPK = ({ filter }) => {
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const { loading, spk, error } = useSelector(state => state.spk);

  const handleSearch = () => {
    const params = {
      harga_id: filter.harga,
      id_keamanan: filter.keamanan,
      id_fasilitas: filter.fasilitas,
      id_jarak: filter.jarak,
      id_luas: filter.luas,
    };
    dispatch(getSPK(params));
  };

  useEffect(() => {
    if (refreshing) {
      handleSearch(); // Memanggil ulang pencarian saat refreshing
    }
  }, [refreshing]); // Efek ini hanya dijalankan saat refreshing berubah

  useEffect(() => {
    setData(Array.isArray(spk) ? spk : []);
  }, [spk]);

  return {
    loading,
    data,
    error,
    refreshing,
    setRefreshing,
    handleSearch,
  };
};

export default useHasilSPK;
