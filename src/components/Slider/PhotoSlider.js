import React, { useState, useEffect } from 'react';
import Swiper from 'react-native-swiper';
import {
  Dimensions,
  Image,
  StyleSheet,
  View,
  Modal,
  TouchableOpacity,
  Text,
} from 'react-native';

const PhotoSlider = ({ photos, thumb }) => {
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isAutoplay, setAutoplay] = useState(true);
  const [screenDimensions, setScreenDimensions] = useState({
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  });

  useEffect(() => {
    const onChange = ({ window }) => {
      setScreenDimensions({
        width: window.width,
        height: window.height,
      });
    };

    Dimensions.addEventListener('change', onChange);
    return () => Dimensions.removeEventListener('change', onChange);
  }, []);

  const openModal = photo => {
    setSelectedPhoto(photo);
    setModalVisible(true);
    setAutoplay(false); // Stop autoplay when modal is open
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedPhoto(null);
    setAutoplay(true); // Resume autoplay when modal is closed
  };

  return (
    <View style={ { height: 200 } }>
      { photos.length > 1 ? (
        <Swiper autoplay={ isAutoplay } showsButtons={ false } autoplayTimeout={ 10 }>
          { photos.map((photo, index) => (
            <TouchableOpacity key={ index } onPress={ () => openModal(photo) }>
              <Image
                source={ { uri: photo } }
                style={ [styles.image, { width: screenDimensions.width }] }
                resizeMode='cover'
              />
            </TouchableOpacity>
          )) }
        </Swiper>
      ) : (
        <TouchableOpacity key={ thumb } onPress={ () => openModal(thumb) }>
          <Image
            source={ { uri: thumb } }
            style={ [styles.image, { width: screenDimensions.width }] }
            resizeMode='cover'
          />
        </TouchableOpacity>
      ) }

      <Modal
        visible={ isModalVisible }
        transparent={ true }
        onRequestClose={ closeModal }>
        <View style={ styles.modalContainer }>
          <TouchableOpacity style={ styles.closeButton } onPress={ closeModal }>
            <Text style={ styles.closeButtonText }>✕</Text>
          </TouchableOpacity>
          { photos.length > 1 ? (
            <Swiper autoplay={ false } showsButtons={ true }>
              { photos.map((photo, index) => (
                <Image
                  source={ { uri: photo } }
                  style={ [
                    styles.modalImage,
                    {
                      width: screenDimensions.width,
                      height: screenDimensions.height,
                    },
                  ] }
                  resizeMode='contain'
                />
              )) }
            </Swiper>
          ) : (
            <TouchableOpacity key={ thumb } onPress={ () => openModal(thumb) }>
              <Image
                source={ { uri: thumb } }
                style={ [
                  styles.modalImage,
                  {
                    width: screenDimensions.width,
                    height: screenDimensions.height,
                  },
                ] }
                resizeMode='contain'
              />
            </TouchableOpacity>
          ) }
          { /* <Image
            source={{uri: selectedPhoto}}
            style={[
              styles.modalImage,
              {
                width: screenDimensions.width,
                height: screenDimensions.height,
              },
            ]}
            resizeMode="contain" // Ensures image fits within the screen */ }
          { /* /> */ }
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    height: 200,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalImage: {
    flex: 1,
  },
  // closeButton: {
  //   position: 'absolute',
  //   top: 40,
  //   right: 20,
  //   zIndex: 10,
  //   backgroundColor: 'rgba(0, 0, 0, 0.5)',
  //   borderRadius: 20,
  //   padding: 10,
  // },
  closeButton: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    width: 30,
    height: 30,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 25,
    zIndex: 10,
    top: '50%',
    left: '50%',
    transform: [{ translateX: -25 }, { translateY: -25 }], // Centering trick
  },
  closeButtonText: {
    color: 'white',
    fontSize: 15,
    fontWeight: 'bold',
  },
});

export default PhotoSlider;
