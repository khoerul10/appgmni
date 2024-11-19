import { Image, Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import React from 'react';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { Colors } from 'utils/colors';

const ModalImage = ({ modalVisible, setModalVisible, image }) => {
  return (
    <Modal
      animationType='fade'
      transparent={ true }
      visible={ modalVisible }
      onRequestClose={ () => setModalVisible(!modalVisible) }
    >
      <View style={ Styles.container }>
        <View style={ Styles.containerButton }>
          <TouchableOpacity onPress={ () => setModalVisible(!modalVisible) } style={ Styles.button }>
            <FontAwesome5 size={ 20 } name='times' color={ Colors.blue }/>
          </TouchableOpacity>
        </View>
        <View style={ Styles.containerImage }>
          <Image
            source={ { uri: image } }
            style={ Styles.image }
          />
        </View>
      </View>
    </Modal>
  );
};

export default ModalImage;

const Styles = StyleSheet.create({
  container : {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  containerButton : {
    width: '85%',
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  button : {
    backgroundColor: Colors.white,
    width: 30,
    height: 30,
    borderRadius: 99,
    justifyContent:'center',
    alignItems:'center',
    marginHorizontal: 5,
  },
  containerImage : {
    backgroundColor: Colors.white,
    width: '85%',
    height: '60%',
    borderRadius: 10,
  },
  image : {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
});
