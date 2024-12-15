// KostAdd.js
import React, { Suspense } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Image,
  Modal,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import useKostAdd from './useKostAdd';
import styles from './styles';
import { Header } from 'components/index';
import { NavigationHelper } from 'helpers/index';
import screenName from 'config/screenName';

const Loading = React.lazy(() => import('../../../components/Loading'));

const KostAdd = () => {
  const {
    form,
    setForm,
    images,
    handleImagePick,
    handleDeleteImage,
    handleSubmit,
    isModalVisible,
    setModalVisible,
    modalImage,
    isSuccessModalVisible,
    setSuccessModalVisible,
    itemId,
    loading,
  } = useKostAdd();

  return (
    <View style={ styles.container }>
      <Header.Basic title='Add Kost' />
      <View style={ styles.content }>
        <TextInput
          placeholder='Nama Kost'
          value={ form.nama_kost }
          onChangeText={ text => setForm({ ...form, nama_kost: text }) }
          style={ styles.input }
        />
        <TextInput
          placeholder='Harga'
          value={ form.harga }
          onChangeText={ text => setForm({ ...form, harga: text }) }
          style={ styles.input }
          keyboardType='numeric'
        />
        <View style={ styles.imageContainer }>
          { images.map((image, index) => (
            <View key={ index } style={ styles.imageWrapper }>
              <TouchableOpacity
                onPress={ () => {
                  setModalImage(image);
                  setModalVisible(true);
                } }>
                <Image
                  source={ { uri: image.path } }
                  style={ styles.imageSmallPreview }
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={ styles.deleteIcon }
                onPress={ () => handleDeleteImage(index) }>
                <Icon name='trash' size={ 20 } color='red' />
              </TouchableOpacity>
            </View>
          )) }
          <TouchableOpacity style={ styles.uploadBox } onPress={ handleImagePick }>
            <Icon name='plus' size={ 30 } color='#ccc' />
          </TouchableOpacity>
        </View>
        <Modal visible={ isModalVisible } transparent={ true } animationType='fade'>
          <View style={ styles.modalContainer }>
            <TouchableOpacity
              style={ styles.modalCloseButton }
              onPress={ () => setModalVisible(false) }>
              <Text style={ styles.modalCloseText }>Close</Text>
            </TouchableOpacity>
            <Image
              source={ { uri: modalImage?.path } }
              style={ styles.imageLargePreview }
            />
          </View>
        </Modal>
        <Modal
          visible={ isSuccessModalVisible }
          transparent={ true }
          animationType='fade'>
          <View style={ styles.successModalContainer }>
            <View style={ styles.successModalContent }>
              <Text style={ styles.successModalText }>
                Kost Created Successfully!
              </Text>
              <TouchableOpacity
                style={ styles.successModalButton }
                onPress={ () => {
                  NavigationHelper.navigate(screenName.DetailKost, itemId);
                  setSuccessModalVisible(false);
                } }>
                <Text style={ styles.successModalButtonText }>Cek Detail</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={ styles.successModalButton }
                onPress={ () => setSuccessModalVisible(false) }>
                <Text style={ styles.successModalButtonText }>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
        <TouchableOpacity style={ styles.submitButton } onPress={ handleSubmit }>
          <Text style={ styles.submitButtonText }>Submit</Text>
        </TouchableOpacity>
        <Suspense fallback={ <Text>Loading</Text> }>
          <Loading visible={ loading ?? false } onRequestClose={ () => !loading } />
        </Suspense>
      </View>
    </View>
  );
};

export default KostAdd;
