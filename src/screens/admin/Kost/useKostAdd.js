import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
import { useDispatch, useSelector } from 'react-redux';
import { createKost } from 'redux-app/kost/kostApi';
import {
  getFasilitas,
  getJarak,
  getKeamanan,
  getLuasKamar,
} from 'redux-app/kriteria/kriteriaApi';

const useKostAdd = () => {
  const dispatch = useDispatch();
  const [images, setImages] = useState([]); // State for multiple images
  const [isModalVisible, setModalVisible] = useState(false); // Modal for image preview
  const [modalImage, setModalImage] = useState(null); // Image for modal preview
  const [isSuccessModalVisible, setSuccessModalVisible] = useState(false); // Success modal visibility
  const [itemId, setItemId] = useState('');
  const [loading, setLoading] = useState(false); // Loading state

  const { keamanan, fasilitas, jarak, luasKamar } = useSelector(
    state => state.kriteria,
  );

  useEffect(() => {
    dispatch(getKeamanan());
    dispatch(getFasilitas());
    dispatch(getJarak());
    dispatch(getLuasKamar());
  }, [dispatch]);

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

  const handleSubmit = values => {
    setLoading(true); // Start loading

    const formData = new FormData();
    formData.append('nama_kost', values.namaKost);
    formData.append('harga', values.harga.toString()); // Ensure harga is a string
    formData.append('deskripsi', values.deskripsi);
    formData.append('alamat', values.alamat);
    formData.append('jenis_kost', values.jenisKost);
    formData.append('fasilitas_id', values.fasilitas.toString());
    formData.append('jarak_id', values.jarak.toString());
    formData.append('keamanan_id', values.keamanan.toString());
    formData.append('luas_id', values.luasKamar.toString());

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
          setImages([]); // Clear the images array
        }
      })
      .catch(() => {
        setLoading(false); // Stop loading in case of error
        Alert.alert('Error', 'Gagal menambahkan kost');
      });
  };

  const mapOptions = (data, labelKey = 'label', idKey = 'id') => {
    if (!Array.isArray(data)) {
      return [];
    } // Pastikan data adalah array
    return data.map(item => ({
      id: item[idKey],
      label: item[labelKey],
    }));
  };

  return {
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
    mapOptions,
    keamanan,
    fasilitas,
    jarak,
    luasKamar,
  };
};

export default useKostAdd;
