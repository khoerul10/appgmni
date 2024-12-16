import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { getFasilitas } from 'redux-app/kriteria/kriteriaApi';

const useFasilitas = () => {
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false); // Added state for refresh control

  // Mengambil state loading, list, dan error dari Redux store
  const { fasilitas, loading, error } = useSelector(state => state.kriteria);

  useEffect(() => {
    // Panggil data awal saat komponen pertama kali diakses
    dispatch(getFasilitas());
  }, [dispatch]);

  useEffect(() => {
    setData(Array.isArray(fasilitas) ? fasilitas : []);
  }, [fasilitas]);

  return {
    loading,
    data,
    error,
    refreshing, // Return the refreshing state
    setRefreshing, // Return the function to set refreshing state
  };
};

export default useFasilitas;
