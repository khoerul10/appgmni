import * as Yup from 'yup';
import form from 'helpers/form';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { handleChangePassword } from 'redux-app/profile/profileApi';
import { isConnected } from 'utils/Permissions';
import { logout } from 'redux-app/auth/authApi';
import { showErrorToast } from 'components/Toast';

const useProfile = () => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const changeValidationSchema = Yup.object().shape({
    courier_id: form.usernamePattern,
    courier_current_password: form.passwordPattern,
    courier_new_password: form.newPasswordPattern,
    confirm_new_password: form.confirmNewPasswordPattern.oneOf(
      [Yup.ref('courier_new_password'), null],
      'Password baru dan Konfirmasi Password tidak sama',
    ),
  });

  const handlePassword = val => {
    isConnected()
      .then(async() => {
        setLoading(true);
        try {
          const { confirm_new_password, ...rest } = val;

          if (rest.courier_new_password !== confirm_new_password) {
            showErrorToast('Password baru dan Konfirmasi password tidak sama');
            setLoading(false);
            return;
          }

          const response = await dispatch(handleChangePassword(rest));
          if (response?.payload?.data?.code === 200) {
            dispatch(logout());
            return response;
          }
        } catch (error) {
          return error;
        } finally {
          setLoading(false);
        }
      })
      .catch(() => {
        showErrorToast('Koneksi Internet Anda terputus. Silakan periksa sambungan jaringan dan coba lagi');
      });
  };

  return {
    changeValidationSchema,
    handlePassword,
    loading,
  };
};

export default useProfile;
