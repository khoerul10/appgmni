import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { getListKost } from 'redux-app/kost/kostApi';
import { getRekomendasiFavorit } from 'redux-app/rekomendasi/rekomendasiApi';

const useHome = () => {
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const [dataFav, setDataFav] = useState([]);
  const [initialQuery] = useState(''); // Query default saat pertama kali
  const [refreshing, setRefreshing] = useState(false); // Added state for refresh control

  // Mengambil state loading, list, dan error dari Redux store
  const { loadingListKost, listKost, error } = useSelector(state => state.kost);
  const { listFavorit } = useSelector(state => state.rekomendasi);

  // Fungsi untuk menjalankan pencarian
  const handleSearch = query => {
    const params = {
      search: query,
    };
    dispatch(getListKost(params));
    dispatch(getRekomendasiFavorit());
  };

  useEffect(() => {
    // Panggil data awal saat komponen pertama kali diakses
    handleSearch(initialQuery);
  }, [dispatch, initialQuery]);

  useEffect(() => {
    setData(Array.isArray(listKost) ? listKost : []);
    setDataFav(Array.isArray(listFavorit) ? listFavorit : []);
  }, [listKost, listFavorit]);

  return {
    loadingListKost,
    dataFav,
    data,
    error,
    refreshing, // Return the refreshing state
    setRefreshing, // Return the function to set refreshing state
    handleSearch, // Fungsi handleSearch untuk pencarian
  };
};

export default useHome;
