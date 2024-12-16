import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import ImagePicker from 'react-native-image-crop-picker';
import { useDispatch, useSelector } from 'react-redux';
import { getKostById, updateKost } from 'redux-app/kost/kostApi';
import {
  getFasilitas,
  getJarak,
  getKeamanan,
  getLuasKamar,
} from 'redux-app/kriteria/kriteriaApi';

const useKostEdit = id => {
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

  const [getKost, setGetKost] = useState();

  // Fetch kost details by id
  useEffect(() => {
    fetchKostById(id);
  }, [dispatch, id]);

  const fetchKostById = async() => {
    setLoading(true); // Set loading ke true sebelum memulai
    try {
      const result = await dispatch(getKostById(id)).unwrap();
      setGetKost(result.data);
      console.log('getKost.harga', getKost.harga);

      if (result.photos) {
        const parsedImages = JSON.parse(result.photos);
        setImages(parsedImages.map(url => ({ path: url, mime: 'image/jpeg' })));
      }
    } catch (error) {
      console.error('Error fetching kost details:', error);
    } finally {
      setLoading(false); // Set loading ke false setelah selesai
    }
  };

  // Process photos after getKost updates
  useEffect(() => {
    if (getKost?.photos) {
      try {
        const parsedImages = JSON.parse(getKost.photos);
        setImages(parsedImages.map(url => ({ path: url, mime: 'image/jpeg' }))); // Map URLs to image objects
      } catch (error) {
        console.error('Error parsing photos:', error);
      }
    }
  }, [getKost]);

  // Fetch criteria options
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

  // update data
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

    dispatch(updateKost({ id: id, data: formData }))
      .then(result => {
        setLoading(false); // Stop loading
        if (result.meta.requestStatus === 'fulfilled') {
          setSuccessModalVisible(true); // Show success modal
          fetchKostById(id);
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
    getKost,
  };
};

export default useKostEdit;
