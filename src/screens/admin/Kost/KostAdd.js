import React, { Suspense, useEffect, useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Image,
  Modal,
  ScrollView,
} from 'react-native';
import { Formik } from 'formik';
import Icon from 'react-native-vector-icons/FontAwesome';
import useKostAdd from './useKostAdd';
import styles from './styles';
import { Header, CheckBoxFilter } from 'components/index';
import { NavigationHelper } from 'helpers/index';
import screenName from 'config/screenName';
import { validationKost } from 'utils/validationUtils';
import { Colors } from 'utils/colors';

const Loading = React.lazy(() => import('../../../components/Loading'));

const formatCurrency = value => {
  value = value.replace(/[^0-9,]/g, '');
  const [integer, decimal] = value.split(',');
  const formattedInteger = integer.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return decimal ? `${formattedInteger},${decimal}` : formattedInteger;
};

const KostAdd = () => {
  const {
    images,
    handleImagePick,
    handleDeleteImage,
    handleSubmit,
    isModalVisible,
    setModalVisible,
    modalImage,
    setModalImage,
    isSuccessModalVisible,
    setSuccessModalVisible,
    itemId,
    loading,
    keamanan,
    fasilitas,
    jarak,
    luasKamar,
  } = useKostAdd();

  return (
    <View style={ styles.container }>
      <Header.Basic title='Add Kost' />
      <ScrollView style={ styles.scrollContainer }>
        <Formik
          initialValues={ {
            namaKost: '',
            harga: '',
            keamanan: '',
            fasilitas: '',
            luasKamar: '',
            jarak: '',
            jenisKost: '',
            images: '', // Initialize images properly
          } }
          validationSchema={ validationKost }
          onSubmit={ values => handleSubmit(values) }>
          { ({
            handleChange,
            handleBlur,
            handleSubmit,
            setFieldValue,
            values,
            errors,
            touched,
            validateForm, // Added validateForm to trigger manual validation
          }) => {
            useEffect(() => {
              setFieldValue('images', images); // Update images in form when images state changes
              validateForm(); // Trigger validation after updating images
            }, [images, setFieldValue, validateForm]);
            const [formattedHarga, setFormattedHarga] = useState(values.harga);

            return (
              <>
                <Text style={ styles.label }>Nama Kost* :</Text>
                <TextInput
                  placeholder='Masukkan Nama Kost'
                  placeholderTextColor={ Colors.grey }
                  value={ values.namaKost }
                  onChangeText={ handleChange('namaKost') }
                  onBlur={ handleBlur('namaKost') }
                  style={ styles.input }
                />
                { touched.namaKost && errors.namaKost && (
                  <Text style={ styles.errorText }>{ errors.namaKost }</Text>
                ) }

                <Text style={ styles.label }>Harga Kost* :</Text>
                <TextInput
                  placeholder='Masukkan Harga Kost'
                  placeholderTextColor={ Colors.grey }
                  value={ formattedHarga }
                  onChangeText={ text => {
                    // Format the text for display as currency
                    const formattedValue = formatCurrency(text);
                    setFormattedHarga(formattedValue); // Update the formatted value
                    setFieldValue('harga', text.replace(/\D/g, '')); // Set raw value (numeric) in Formik
                  } }
                  onBlur={ handleBlur('harga') }
                  style={ styles.input }
                />
                { touched.harga && errors.harga && (
                  <Text style={ styles.errorText }>{ errors.harga }</Text>
                ) }

                <CheckBoxFilter
                  title='Keamanan Kost*'
                  options={ keamanan }
                  selectedOption={ values.keamanan }
                  onOptionChange={ value => setFieldValue('keamanan', value) }
                  valueKey='id_keamanan'
                  labelKey='keamanan'
                />
                { touched.keamanan && errors.keamanan && (
                  <Text style={ styles.errorText }>{ errors.keamanan }</Text>
                ) }

                <CheckBoxFilter
                  title='Fasilitas Kost*'
                  options={ fasilitas }
                  selectedOption={ values.fasilitas }
                  onOptionChange={ value => setFieldValue('fasilitas', value) }
                  valueKey='id_fasilitas'
                  labelKey='fasilitas'
                />
                { touched.fasilitas && errors.fasilitas && (
                  <Text style={ styles.errorText }>{ errors.fasilitas }</Text>
                ) }

                <CheckBoxFilter
                  title='luas Kost*'
                  options={ luasKamar }
                  selectedOption={ values.luasKamar }
                  onOptionChange={ value => setFieldValue('luasKamar', value) }
                  valueKey='id_luas'
                  labelKey='luas'
                />
                { touched.luasKamar && errors.luasKamar && (
                  <Text style={ styles.errorText }>{ errors.luasKamar }</Text>
                ) }

                <CheckBoxFilter
                  title='Jarak Kost*'
                  options={ jarak }
                  selectedOption={ values.jarak }
                  onOptionChange={ value => setFieldValue('jarak', value) }
                  valueKey='id_jarak'
                  labelKey='jarak'
                  endLabel='satuan'
                />
                { touched.jarak && errors.jarak && (
                  <Text style={ styles.errorText }>{ errors.jarak }</Text>
                ) }

                <CheckBoxFilter
                  title='Jenis Kost*'
                  options={ [
                    { id: 'pria', label: 'Pria' },
                    { id: 'wanita', label: 'Wanita' },
                    { id: 'campur', label: 'Campur' },
                  ] }
                  selectedOption={ values.jenisKost }
                  onOptionChange={ value => setFieldValue('jenisKost', value) }
                />

                <Text style={ styles.label }>Photo Kost* :</Text>
                { touched.images && errors.images && (
                  <Text style={ styles.errorText }>{ errors.images }</Text>
                ) }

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
                        onPress={ () => {
                          handleDeleteImage(index);
                        } }>
                        <Icon name='trash' size={ 20 } color='red' />
                      </TouchableOpacity>
                    </View>
                  )) }
                  <TouchableOpacity
                    style={ styles.uploadBox }
                    onPress={ handleImagePick }>
                    <Icon name='plus' size={ 30 } color='#ccc' />
                  </TouchableOpacity>
                </View>

                <Text style={ styles.label }>Alamat Kost:</Text>
                <TextInput
                  placeholder='Masukkan Alamat'
                  placeholderTextColor={ Colors.grey }
                  value={ values.alamat }
                  onChangeText={ handleChange('alamat') }
                  onBlur={ handleBlur('alamat') }
                  style={ [styles.input, styles.textArea] } // Add a style to make it look like a TextArea
                  multiline={ true } // Allow multiple lines of text
                  numberOfLines={ 4 } // Set the number of lines initially visible
                />
                { touched.alamat && errors.alamat && (
                  <Text style={ styles.errorText }>{ errors.alamat }</Text>
                ) }

                <Text style={ styles.label }>Deskripsi Kost:</Text>
                <TextInput
                  placeholder='Masukkan Deskripsi'
                  placeholderTextColor={ Colors.grey }
                  value={ values.deskripsi }
                  onChangeText={ handleChange('deskripsi') }
                  onBlur={ handleBlur('deskripsi') }
                  style={ [styles.input, styles.textArea] } // Add a style to make it look like a TextArea
                  multiline={ true } // Allow multiple lines of text
                  numberOfLines={ 4 } // Set the number of lines initially visible
                />
                { touched.deskripsi && errors.deskripsi && (
                  <Text style={ styles.errorText }>{ errors.deskripsi }</Text>
                ) }

                <Modal
                  visible={ isModalVisible }
                  transparent={ true }
                  animationType='fade'>
                  <View style={ styles.modalContainer }>
                    <TouchableOpacity
                      style={ styles.modalCloseButton }
                      onPress={ () => setModalVisible(false) }>
                      <Icon name='close' color='red' />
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
                          NavigationHelper.navigate(
                            screenName.DetailKost,
                            itemId,
                          );
                          setSuccessModalVisible(false);
                        } }>
                        <Text style={ styles.successModalButtonText }>
                          Cek Detail
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={ styles.successModalButton }
                        onPress={ () => setSuccessModalVisible(false) }>
                        <Text style={ styles.successModalButtonText }>Close</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </Modal>

                <TouchableOpacity
                  style={ styles.submitButton }
                  onPress={ handleSubmit }>
                  <Text style={ styles.submitButtonText }>Simpan</Text>
                </TouchableOpacity>
              </>
            );
          } }
        </Formik>

        <Suspense fallback={ <Text>Loading</Text> }>
          <Loading visible={ loading ?? false } onRequestClose={ () => !loading } />
        </Suspense>
      </ScrollView>
    </View>
  );
};

export default KostAdd;
