import * as Yup from 'yup';
import form from 'helpers/form';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  handleCheckEmailOTP,
  handleCreateEmailOTP,
  handleResetPassword,
} from 'redux-app/profile/profileApi';
import { isConnected } from 'utils/Permissions';
import { NavigationHelper } from 'helpers/index';
import screenName from 'config/screenName';

const useReset = () => {
  const dispatch = useDispatch();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const { createEmailOtp, cekEmailOtp, resetPassword } = useSelector(
    state => state.profile,
  );

  const changeValidationSchemaEmail = Yup.object().shape({
    email: form.emailPattern,
  });

  const handleSendEmail = val => {
    isConnected()
      .then(async() => {
        setLoading(true);
        try {
          const response = await dispatch(handleCreateEmailOTP(val));
          if (response?.payload?.data?.code === 200) {
            setMessage(response?.payload?.data?.message);
            setEmail(val.email);
            setStep(2);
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

  const changeValidationSchemaOTP = Yup.object().shape({
    email: form.emailPattern,
    otp: form.otpPattern,
  });

  const handleSendOtp = val => {
    isConnected()
      .then(async() => {
        setLoading(true);
        try {
          const response = await dispatch(handleCheckEmailOTP(val));
          if (response?.payload?.data?.code === 200) {
            setMessage(response?.payload?.data?.message);
            setStep(3);
          }
          return response;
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

  const changeValidationSchemaPassword = Yup.object().shape({
    password: form.newPasswordPattern,
    confirm_new_password: Yup.string().oneOf(
      [Yup.ref('password'), null],
      'Passwords do not match',
    ),
  });

  const handleReset = val => {
    isConnected()
      .then(async() => {
        setLoading(true);
        try {
          const { confirm_new_password, ...rest } = val;
          const payload = createEmailOtp?.data.courier_id;

          if (rest.password !== confirm_new_password) {
            showErrorToast('Password baru dan Konfirmasi password tidak sama');
            return;
          }

          const response = await dispatch(
            handleResetPassword({ value: rest, params: { courier_id: payload } }),
          );

          if (response?.payload?.code === 200) {
            setSuccess(true);
            setMessage(response?.payload?.data?.message);
          }
          return response;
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

  const handleToLogin = () => {
    NavigationHelper.navigate(screenName.LOGIN);
  };

  return {
    changeValidationSchemaEmail,
    handleSendEmail,
    changeValidationSchemaOTP,
    handleSendOtp,
    changeValidationSchemaPassword,
    handleReset,
    email,
    step,
    message,
    loading,
    success,
    handleToLogin,
  };
};

export default useReset;
