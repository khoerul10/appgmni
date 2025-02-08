import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { getKeamanan } from 'redux-app/kriteria/kriteriaApi';

const useKeamanan = () => {
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false); // Added state for refresh control

  // Mengambil state loading, list, dan error dari Redux store
  const { keamanan, loading, error } = useSelector(state => state.kriteria);

  useEffect(() => {
    // Panggil data awal saat komponen pertama kali diakses
    dispatch(getKeamanan());
  }, [dispatch]);

  useEffect(() => {
    setData(Array.isArray(keamanan) ? keamanan : []);
  }, [keamanan]);

  return {
    loading,
    data,
    error,
    refreshing, // Return the refreshing state
    setRefreshing, // Return the function to set refreshing state
  };
};

export default useKeamanan;
