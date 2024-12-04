import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { getListKost } from 'redux-app/kost/kostApi';

const useKost = () => {
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const [initialQuery] = useState(''); // Query default saat pertama kali
  const [refreshing, setRefreshing] = useState(false); // Added state for refresh control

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

  return {
    loadingListKost,
    data,
    error,
    refreshing, // Return the refreshing state
    setRefreshing, // Return the function to set refreshing state
    handleSearch, // Fungsi handleSearch untuk pencarian
  };
};

export default useKost;
