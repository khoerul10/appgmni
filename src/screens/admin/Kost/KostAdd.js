import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Alert,
  TouchableOpacity,
  Text,
  Image,
  Modal,
} from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';

export default function KostAdd() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    category: '',
  });
  const [image, setImage] = useState(null);
  const [isModalVisible, setModalVisible] = useState(false); // State for modal visibility

  const validateForm = () => {
    if (
      !form.name ||
      !form.email ||
      !form.phone ||
      !form.address ||
      !form.category
    ) {
      Alert.alert('Validation Error', 'Please fill out all fields.');
      return false;
    }
    return true;
  };

  const handleImagePick = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 300,
      cropping: true, // Allow cropping
    })
      .then(image => {
        setImage(image.path); // Save image path
      })
      .catch(error => {
        console.error('ImagePicker Error:', error);
      });
  };

  const handleSubmit = () => {
    if (validateForm()) {
      console.log({ ...form, image });
      Alert.alert('Success', 'Form submitted successfully.');
    }
  };

  return (
    <View style={ styles.container }>
      { /* Input Fields */ }
      <TextInput
        placeholder='Name'
        value={ form.name }
        onChangeText={ text => setForm({ ...form, name: text }) }
        style={ styles.input }
      />
      <TextInput
        placeholder='Email'
        keyboardType='email-address'
        value={ form.email }
        onChangeText={ text => setForm({ ...form, email: text }) }
        style={ styles.input }
      />
      <TextInput
        placeholder='Phone'
        keyboardType='phone-pad'
        value={ form.phone }
        onChangeText={ text => setForm({ ...form, phone: text }) }
        style={ styles.input }
      />
      <TextInput
        placeholder='Address'
        value={ form.address }
        onChangeText={ text => setForm({ ...form, address: text }) }
        style={ styles.input }
      />
      <TextInput
        placeholder='Category'
        value={ form.category }
        onChangeText={ text => setForm({ ...form, category: text }) }
        style={ styles.input }
      />

      { /* Image Upload Button */ }
      <TouchableOpacity style={ styles.button } onPress={ handleImagePick }>
        <Text style={ styles.buttonText }>
          { image ? 'Change Image' : 'Upload Image' }
        </Text>
      </TouchableOpacity>

      { /* Image Preview */ }
      { image && (
        <TouchableOpacity onPress={ () => setModalVisible(true) }>
          <Image source={ { uri: image } } style={ styles.imageSmallPreview } />
        </TouchableOpacity>
      ) }

      { /* Modal for Large Image */ }
      <Modal visible={ isModalVisible } transparent={ true } animationType='fade'>
        <View style={ styles.modalContainer }>
          <TouchableOpacity
            style={ styles.modalCloseButton }
            onPress={ () => setModalVisible(false) }>
            <Text style={ styles.modalCloseText }>Close</Text>
          </TouchableOpacity>
          <Image source={ { uri: image } } style={ styles.imageLargePreview } />
        </View>
      </Modal>

      { /* Submit Button */ }
      <TouchableOpacity style={ styles.submitButton } onPress={ handleSubmit }>
        <Text style={ styles.submitButtonText }>Submit</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  imageSmallPreview: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginBottom: 16,
    resizeMode: 'cover',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    padding: 10,
    borderRadius: 8,
  },
  modalCloseText: {
    color: '#000',
    fontWeight: 'bold',
  },
  imageLargePreview: {
    width: '90%',
    height: '70%',
    resizeMode: 'contain',
  },
  submitButton: {
    backgroundColor: '#28a745',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
