import * as Yup from 'yup';
import form from 'helpers/form';
import { fetchLogin } from 'redux-app/auth/authApi';
import { setAuth } from 'redux-app/auth/authSlice';
import { useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { checkInternetConnection, getAllPermissions } from 'utils/Permissions';
import { decodeToken } from 'utils/decode';

const useAuth = () => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const loginValidationSchema = Yup.object().shape({
    username: form.usernamePattern,
    password: form.passwordPattern,
  });

  useEffect(() => {
    getAllPermissions();
  }, []);

  const handleLoginFetch = async val => {
    try {
      setLoading(true);

      await checkInternetConnection();

      const { payload } = await dispatch(fetchLogin(val));

      if (payload?.data?.code >= 200 && payload?.data?.code < 300) {
        const detail = decodeToken(payload.data.data.accessToken);

        const result = { ...detail, ...payload.data.data };
        dispatch(setAuth(result));
      }
    } catch (error) {
      return error;
    } finally {
      setLoading(false);
    }
  };

  return {
    loginValidationSchema,
    handleLoginFetch,
    loading,
  };
};

export default useAuth;
