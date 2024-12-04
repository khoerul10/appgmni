import { useState, useEffect } from 'react';
import axiosInterface from 'utils/axios'; // Pastikan ini sesuai dengan konfigurasi Anda

const useFetchData = endpoint => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async() => {
      setLoading(true);
      setError(null);

      try {
        const response = await axiosInterface.get(endpoint, { timeout: 3000 });
        setData(response.data);
      } catch (err) {
        setError(err.message || 'Terjadi kesalahan.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [endpoint]);

  return { data, loading, error };
};

export default useFetchData;
