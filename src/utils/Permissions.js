import { Alert, PermissionsAndroid, Platform } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { showErrorToast } from 'components/Toast';

export const requestLocPermission = async() => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'KOST',
        message:
          'Kami ingin mengetahui lokasi Anda ' +
          '\n' +
          'Jadi kami bisa melayani Anda dengan baik.',
      },
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  } catch (err) {
    return false;
  }
};

export async function getAllPermissions() {
  try {
    if (Platform.OS === 'android') {
      const userResponse = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      ]);

      return userResponse;
    }
  } catch (err) {
    Alert.alert('Perhatian!', err, [{ text: 'OK', onPress: () => null }]);
  }
  return null;
}

export const requestCamera = async() => {
  try {
    const granted = await PermissionsAndroid.requestMultiple(
      [
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      ],
      {
        title: 'KOST',
      },
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  } catch (err) {
    return false;
  }
};

export function isConnected() {
  return new Promise((resolve, reject) => {
    NetInfo.fetch().then(state => {
      console.log('Connection type', state.type);
      console.log('Is connected?', state.isConnected);

      if (state.isConnected) {
        resolve();
      } else {
        reject();
      }
    });
  });
}

export const checkInternetConnection = () => {
  return new Promise((resolve, reject) => {
    const unsubscribe = NetInfo.addEventListener(state => {
      if (state.isConnected) {
        resolve('Terhubung ke internet');
      } else {
        showErrorToast('Tidak terhubung ke internet');
        reject();
      }
    });

    return () => {
      unsubscribe();
    };
  });
};
