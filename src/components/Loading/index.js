import React from 'react';
import { Modal, View, ActivityIndicator } from 'react-native';
import Styles from './style';
import { Colors } from 'utils/colors';

const LoadingModal = ({ visible, onRequestClose }) => {
  return (
    <Modal
      animationType='fade'
      visible={ visible }
      onRequestClose={ onRequestClose }
      transparent={ true }>
      <View style={ Styles.container }>
        <View style={ Styles.modal }>
          <ActivityIndicator size='large' color={ Colors.blue } />
        </View>
      </View>
    </Modal>
  );
};

export default LoadingModal;
