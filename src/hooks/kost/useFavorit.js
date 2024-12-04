import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { getRekomendasiUser } from 'redux-app/rekomendasi/rekomendasiApi';

const useFavorit = () => {
  const dispatch = useDispatch();
  const [data, setData] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const { loading, listRekomendasiUser, error } = useSelector(
    state => state.rekomendasi,
  );

  useEffect(() => {
    dispatch(getRekomendasiUser());
  }, [dispatch]);

  useEffect(() => {
    setData(Array.isArray(listRekomendasiUser) ? listRekomendasiUser : []);
  }, [listRekomendasiUser]);

  const refreshData = async() => {
    setRefreshing(true);
    await dispatch(getRekomendasiUser());
    setRefreshing(false);
  };

  return {
    loading,
    data,
    error,
    refreshing,
    refreshData,
  };
};

export default useFavorit;
