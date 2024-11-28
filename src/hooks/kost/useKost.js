import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { getListKost } from 'redux-app/kost/kostApi';

const useKost = (searchQuery = '') => {
  const dispatch = useDispatch();

  const [data, setData] = useState([]);

  // Mengambil state loading, list, dan error dari Redux store
  const { loadingListKost, listKost, error } = useSelector(state => state.kost);

  useEffect(() => {
    const params = {
      search: searchQuery,
    };
    // Panggil fetchKostData ketika searchQuery berubah
    dispatch(getListKost(params));
  }, [dispatch, searchQuery]);

  useEffect(() => {
    // Sinkronisasi data lokal dengan listKost dari Redux
    setData(listKost);
    console.log('data', data);
  }, [listKost]);

  return {
    loadingListKost,
    data,
    error,
  };
};

export default useKost;
