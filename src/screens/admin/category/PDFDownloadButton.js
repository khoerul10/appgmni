import React, { useState } from 'react';
import {
  View,
  Alert,
  Platform,
  ActivityIndicator,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
} from 'react-native';
import RNFS from 'react-native-fs';
import { PermissionsAndroid } from 'react-native';
import FileViewer from 'react-native-file-viewer';
import Config from 'react-native-config';

const PDFDownloadButton = ({ dataName }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const API_BASE_URL = Config.BASE_URL;

  const downloadPDF = async() => {
    try {
      setIsLoading(true);
      setProgress(0);

      // const url = `http://209.135.168.111:5001/api/report/${dataName}`;
      const url = `${API_BASE_URL}/report/${dataName}`;

      const downloadPath =
        Platform.OS === 'android'
          ? `${RNFS.DownloadDirectoryPath}/${dataName}_report.pdf`
          : `${RNFS.DocumentDirectoryPath}/${dataName}_report.pdf`;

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
          setIsLoading(false);
          return;
        }
      }

      const response = await RNFS.downloadFile({
        fromUrl: url,
        toFile: downloadPath,
        background: true,
        progress: res => {
          const percentage = (res.bytesWritten / res.contentLength) * 100;
          setProgress(percentage);
        },
      }).promise;

      setIsLoading(false);

      if (response.statusCode === 200) {
        Alert.alert(
          'Success',
          `PDF downloaded successfully at ${downloadPath}`,
          [
            {
              text: 'Open',
              onPress: () =>
                FileViewer.open(downloadPath).catch(err => {
                  Alert.alert('Error', 'Cannot open PDF file.');
                  console.error(err);
                }),
            },
            { text: 'OK', style: 'cancel' },
          ],
        );
      } else {
        Alert.alert('Error', 'Failed to download PDF');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Something went wrong while downloading the file.');
      setIsLoading(false);
    }
  };

  return (
    <View style={ styles.container }>
      { /* Tombol Full Width */ }
      <TouchableOpacity style={ styles.button } onPress={ () => downloadPDF() }>
        <Text style={ styles.buttonText }>Download</Text>
      </TouchableOpacity>

      { /* Modal untuk loading */ }
      <Modal transparent={ true } animationType='fade' visible={ isLoading }>
        <View style={ styles.modalContainer }>
          <View style={ styles.loadingContainer }>
            <ActivityIndicator size='large' color='#ffffff' />
            <Text style={ styles.progressText }>
              Downloading... { progress.toFixed(2) }%
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  button: {
    backgroundColor: '#007bff',
    padding: 10,
    alignItems: 'center',
    width: '100%', // Full Width
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  progressText: {
    color: 'white',
    marginTop: 10,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PDFDownloadButton;
