import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getFasilitas,
  getHarga,
  getJarak,
  getKeamanan,
  getLuasKamar,
} from 'redux-app/kriteria/kriteriaApi';

const useKriteria = () => {
  const dispatch = useDispatch();
  const { harga, fasilitas, jarak, luasKamar, keamanan, loading, error } =
    useSelector(state => state.kriteria);

  useEffect(() => {
    dispatch(getHarga());
    dispatch(getFasilitas());
    dispatch(getJarak());
    dispatch(getLuasKamar());
    dispatch(getKeamanan());
  }, [dispatch]);

  return { harga, fasilitas, jarak, luasKamar, keamanan, loading, error };
};

export default useKriteria;
