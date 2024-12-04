import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState, useMemo } from 'react';
import { getSPK } from 'redux-app/spk/spkAPI';

const useHasilSPK = ({ filter = {} }) => {
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const { loading, spk, error } = useSelector(state => state.spk);

  const params = useMemo(
    () => ({
      harga_id: filter.harga || null,
      id_keamanan: filter.keamanan || null,
      id_fasilitas: filter.fasilitas || null,
      id_jarak: filter.jarak || null,
      id_luas: filter.luas || null,
    }),
    [filter],
  );

  useEffect(() => {
    dispatch(getSPK(params));
  }, [dispatch, params]);

  useEffect(() => {
    if (refreshing) {
      dispatch(getSPK(params)).finally(() => setRefreshing(false));
    }
  }, [dispatch, params, refreshing]);

  useEffect(() => {
    setData(spk);
  }, [spk]);

  return {
    loading,
    data,
    error,
    refreshing,
    setRefreshing,
  };
};

export default useHasilSPK;
