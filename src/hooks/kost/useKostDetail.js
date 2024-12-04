import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { getKostById } from 'redux-app/kost/kostApi';
import { addFavorit } from 'redux-app/rekomendasi/rekomendasiApi';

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

  const handleAddFavorit = () => {
    dispatch(addFavorit(id))
      .unwrap()
      .then(() => {
        alert('Kost berhasil ditambahkan ke favorit!');
      });
  };

  return {
    loadingGetKost,
    data,
    error,
    handleAddFavorit,
  };
};

export default useKostDetail;
