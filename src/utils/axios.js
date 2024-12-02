import axios from 'axios';
import Config from 'react-native-config';
import { showErrorToast } from 'components/Toast';
import { getErrorResponseMessage } from 'helpers/form';
import { store } from 'config/store';
import { resetAuth } from 'redux-app/auth/authSlice';

const axiosInstanceLM = axios.create({
  baseURL: Config.BASE_URL,
});

export const cancelToken = axios.CancelToken.source();

axiosInstanceLM.interceptors.request.use(
  function(config) {
    const { user } = store?.getState().auth;

    config.headers = {
      ...config.headers,
      Authorization: 'Bearer ' + user.accessToken,
    };

    if (config.data instanceof FormData) {
      config.headers['Content-Type'] = 'multipart/form-data';
    }

    return config;
  },
  function(error) {
    return Promise.reject(error);
  },
);

axiosInstanceLM.interceptors.response.use(
  function(response) {
    return response;
  },
  function(error) {
    if (axios.isCancel(error)) {
      // The request was canceled
      console.log('Request canceled:', error.message);
    } else {
      // Different error handling scenarios
      switch (true) {
      case error.code === 'ECONNABORTED':
        showErrorToast('Permintaan timeout. Coba lagi nanti.');
        break;

      case error.code === 'ERR_NETWORK':
        showErrorToast(
          'Tidak ada koneksi internet. Periksa kembali koneksi jaringan Anda.',
        );
        break;

      case error?.response?.status === 502:
        showErrorToast(
          'Terjadi kesalahan pada gateway server. Silakan coba lagi nanti.',
        );
        break;

      case error?.response?.status === 504:
        showErrorToast(
          'Waktu tunggu gateway habis: Permintaan mengalami kesulitan dalam terhubung ke server. Mohon coba kembali dalam beberapa saat.',
        );
        break;

      case error?.response?.status === 500:
        showErrorToast(
          'Maaf, terjadi kesalahan internal pada server. Silakan coba lagi nanti.',
        );
        break;

      case error?.response?.status === 403:
        store.dispatch(resetAuth());
        showErrorToast('Sesi Anda telah kedaluwarsa, silakan login kembali');
        break;

      default:
        showErrorToast(getErrorResponseMessage(error));
        break;
      }
      return Promise.reject(error); // Reject the promise with the error
    }
  },
);

export default axiosInstanceLM;
