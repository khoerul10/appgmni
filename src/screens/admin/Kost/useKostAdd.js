import { useState } from 'react';
import { Alert } from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
import { useDispatch } from 'react-redux';
import { createKost } from 'redux-app/kost/kostApi';

const useKostAdd = () => {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    nama_kost: '',
    harga: '',
  });
  const [images, setImages] = useState([]); // State for multiple images
  const [isModalVisible, setModalVisible] = useState(false); // Modal for image preview
  const [modalImage, setModalImage] = useState(null); // Image for modal preview
  const [isSuccessModalVisible, setSuccessModalVisible] = useState(false); // Success modal visibility
  const [itemId, setItemId] = useState('');
  const [loading, setLoading] = useState(false); // Loading state

  const validateForm = () => {
    const requiredFields = ['nama_kost', 'harga'];
    for (const field of requiredFields) {
      if (!form[field]) {
        Alert.alert('Validation Error', `${field} is required.`);
        return false;
      }
    }

    if (images.length === 0) {
      Alert.alert('Validation Error', 'wajib menyertakan gambar');
      return false;
    }
    return true;
  };

  const handleImagePick = () => {
    ImagePicker.openPicker({
      multiple: true,
      width: 300,
      height: 300,
      cropping: true,
    })
      .then(selectedImages => {
        setImages([...images, ...selectedImages]);
      })
      .catch(error => {
        console.error('ImagePicker Error:', error);
      });
  };

  const handleDeleteImage = index => {
    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
  };

  const handleSubmit = () => {
    if (validateForm()) {
      setLoading(true); // Start loading

      const formData = new FormData();
      formData.append('nama_kost', form.nama_kost);
      formData.append('harga', form.harga.toString()); // Ensure harga is a string

      images.forEach(image => {
        formData.append('photos', {
          uri: image.path,
          type: image.mime,
          name: image.filename || 'photo.jpg',
        });
      });

      dispatch(createKost(formData))
        .then(result => {
          setLoading(false); // Stop loading
          if (result.meta.requestStatus === 'fulfilled') {
            const kostId = result.payload.data.kost_id; // Get kost_id from response
            setSuccessModalVisible(true); // Show success modal
            setItemId(kostId);
            setForm({ nama_kost: '', harga: '' });
            setImages([]); // Clear the images array
          }
        })
        .catch(() => {
          setLoading(false); // Stop loading in case of error
        });
    }
  };

  return {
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
  };
};

export default useKostAdd;
