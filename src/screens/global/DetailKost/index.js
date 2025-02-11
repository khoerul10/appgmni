import Header from 'components/Header';
import { Loading } from 'components/index';
import PhotoSlider from 'components/Slider/PhotoSlider';
import useKostDetail from 'hooks-app/kost/useKostDetail';
import React, { useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Colors } from 'utils/colors';
import DownloadPDFButton from './DownloadPDF';

const DetailKost = ({ route }) => {
  const id = route.params;

  const { loadingGetKost, data, error, handleAddFavorit } = useKostDetail(id);

  useEffect(() => {
    if (loadingGetKost) {
      <Loading />;
    }
  }, [loadingGetKost]);

  const fasilitasArray = (() => {
    try {
      if (Array.isArray(data?.fasilitasDetail?.fasilitas)) {
        return data.fasilitasDetail.fasilitas;
      }
      return JSON.parse(data?.fasilitasDetail?.fasilitas || '[]');
    } catch (error) {
      console.error('Error parsing fasilitas:', error.message);
      return [];
    }
  })();

  const fotoArray = (() => {
    try {
      if (Array.isArray(data?.photos)) {
        return data.photos;
      }
      return JSON.parse(data?.photos || '[]');
    } catch (error) {
      console.error('Error parsing photos:', error.message);
      return [];
    }
  })();

  return (
    <>
      <Header.Basic
        title='Detail Kost'
        size={ 24 }
        child={
          <TouchableOpacity activeOpacity={ 0.8 } onPress={ handleAddFavorit }>
            <Icon name='favorite' size={ 20 } color={ Colors.white } />
          </TouchableOpacity>
        }
      />
      <ScrollView style={ styles.container }>
        { /* Gambar Kost */ }
        <PhotoSlider photos={ fotoArray } thumb={ data?.thumb_image } />

        { /* Nama dan Harga */ }
        <View style={ styles.header }>
          <Text style={ styles.title }>{ data?.nama_kost }</Text>
          <Text style={ styles.price }>
            Rp { data?.harga ? data?.harga.toLocaleString('id-ID') : '0' } / bulan
          </Text>
        </View>

        { /* Deskripsi */ }
        <Text style={ styles.sectionTitle }>Deskripsi</Text>
        <Text style={ styles.description }>{ data?.deskripsi }</Text>

        { /* Luast Kamar */ }
        <Text style={ styles.sectionTitle }>Luas Kamar</Text>
        <Text style={ styles.location }>
          ✓ { data?.luaskamarDetail?.panjang }m x { data?.luaskamarDetail?.lebar }m
          = { data?.luaskamarDetail?.luas }m²
        </Text>

        { /* Fasilitas */ }
        <Text style={ styles.sectionTitle }>Fasilitas</Text>
        <View style={ styles.facilities }>
          { fasilitasArray.length > 0 &&
            fasilitasArray.map((item, i) => (
              <Text style={ { color: Colors.black } } key={ i }>
                ✓ { item }
              </Text>
            )) }
        </View>
        { /* Lokasi */ }
        <Text style={ styles.sectionTitle }>Lokasi</Text>
        <Text style={ styles.location }>{ data?.alamat }</Text>

        { /* Jarak */ }
        <Text style={ styles.sectionTitle }>Jarak</Text>
        <Text style={ styles.location }>{ data?.jarakDetail?.jarak }</Text>

        { /* Keamanan */ }
        <Text style={ styles.sectionTitle }>Keamanan</Text>
        <Text style={ styles.keamanan }>✓ { data?.keamananDetail?.keamanan }</Text>
      </ScrollView>
      <DownloadPDFButton kostId={ id } />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  image: {
    width: '100%',
    height: 200,
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.blue,
  },
  price: {
    fontSize: 16,
    color: '#4caf50',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 8,
    marginLeft: 16,
    color: Colors.black,
  },
  description: {
    fontSize: 14,
    marginHorizontal: 16,
    marginBottom: 8,
    lineHeight: 20,
    color: Colors.black,
  },
  facilities: {
    marginHorizontal: 16,
    marginBottom: 8,
    color: Colors.black,
  },
  location: {
    marginHorizontal: 16,
    marginBottom: 8,
    fontSize: 14,
    color: Colors.black,
  },
  keamanan: {
    marginHorizontal: 16,
    marginBottom: 120,
    fontSize: 14,
    color: Colors.black,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: 16,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    width: '40%',
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#4caf50',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default DetailKost;
