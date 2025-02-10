import React from 'react';
import { View, Button, Alert, Platform } from 'react-native';
import RNFS from 'react-native-fs';
import { PermissionsAndroid } from 'react-native';

const downloadPDF = async userId => {
  try {
    // const url = `http://10.0.2.2:5001/api/report/user/${userId}`; // Ganti dengan URL server Anda
    const url = `http://209.135.168.111:5001/api/report/user/${userId}`; // Ganti dengan URL server Anda

    // Path untuk menyimpan file
    const downloadPath =
      Platform.OS === 'android'
        ? `${RNFS.DownloadDirectoryPath}/user_report_${userId}.pdf`
        : `${RNFS.DocumentDirectoryPath}/user_report_${userId}.pdf`;

    // Minta izin penyimpanan di Android 11 ke bawah
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'Storage Permission',
          message: 'App needs access to storage to download the file',
          buttonPositive: 'OK',
        },
      );
      if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
        Alert.alert(
          'Permission Denied!',
          'Cannot save file without permission.',
        );
        return;
      }
    }

    // Unduh file
    const response = await RNFS.downloadFile({
      fromUrl: url,
      toFile: downloadPath,
      background: true,
      progress: res => {
        console.log(
          `Download progress: ${(
            (res.bytesWritten / res.contentLength) *
            100
          ).toFixed(2)}%`,
        );
      },
    }).promise;

    if (response.statusCode === 200) {
      Alert.alert('Success', `PDF downloaded successfully at ${downloadPath}`);
    } else {
      Alert.alert('Error', 'Failed to download PDF');
    }
  } catch (error) {
    console.error(error);
    Alert.alert('Error', 'Something went wrong while downloading the file.');
  }
};

const DownloadPDFButton = ({ userId }) => {
  return (
    <View>
      <Button title='Download PDF' onPress={ () => downloadPDF(userId) } />
    </View>
  );
};

export default DownloadPDFButton;
