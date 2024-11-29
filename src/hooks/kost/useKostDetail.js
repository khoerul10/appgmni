import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { getKostById } from 'redux-app/kost/kostApi';

const useKostDetail = id => {
  const dispatch = useDispatch();

  const [data, setData] = useState([]);

  // Mengambil state loading, list, dan error dari Redux store
  const { loadingGetKost, getKost, error } = useSelector(state => state.kost);

  useEffect(() => {
    // Panggil fetchKostData ketika searchQuery berubah
    dispatch(getKostById(id));
  }, [dispatch, id]);

  useEffect(() => {
    // Sinkronisasi data lokal dengan listKost dari Redux
    setData(getKost);
  }, [getKost]);

  return {
    loadingGetKost,
    data,
    error,
  };
};

export default useKostDetail;
