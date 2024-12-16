import React from 'react';
import { Text, TouchableOpacity, ScrollView, View } from 'react-native';
import { Header } from 'components/index';
import screenName from 'config/screenName';
import { NavigationHelper } from 'helpers/index';
import useKriteria from 'hooks-app/kriteria/useKriteria';
import FilterOption from './component/FilterOption';
import { Formik } from 'formik';
import * as Yup from 'yup';
import styles from './style'; // Import styles modern

const Spk = () => {
  const { harga, fasilitas, jarak, luasKamar, keamanan } = useKriteria();

  const validationSchema = Yup.object().shape({
    harga: Yup.string().required('Harga wajib dipilih'),
    fasilitas: Yup.string().required('Fasilitas wajib dipilih'),
    jarak: Yup.string().required('Jarak wajib dipilih'),
    luasKamar: Yup.string().required('Luas Kamar wajib dipilih'),
    keamanan: Yup.string().required('Keamanan wajib dipilih'),
  });

  const mapOptions = (data, labelKey = 'label', idKey = 'id') =>
    data.map(item => ({
      id: item[idKey],
      label: item[labelKey],
    }));

  const handleSearch = values => {
    NavigationHelper.navigate(screenName.HasilSPK, { filter: values });
  };

  return (
    <ScrollView style={ styles.container }>
      <Header.Basic title='Search (SPK)' size='s' />
      <View style={ styles.content }>
        <Text style={ styles.title }>Filter Pencarian Kost</Text>

        <Formik
          initialValues={ {
            harga: '',
            fasilitas: '',
            jarak: '',
            luasKamar: '',
            keamanan: '',
          } }
          validationSchema={ validationSchema }
          onSubmit={ handleSearch }>
          { ({
            values,
            errors,
            touched,
            handleChange,
            handleSubmit,
            setFieldValue,
          }) => (
            <View>
              <FilterOption
                title='Harga'
                options={ mapOptions(
                  harga.map(h => ({
                    id: h.harga_id,
                    label: `${new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    }).format(h.min_harga)} - ${new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    }).format(h.max_harga)}`,
                  })),
                ) }
                selectedOption={ values.harga }
                onOptionChange={ value => setFieldValue('harga', value) }
              />
              { touched.harga && errors.harga && (
                <Text style={ styles.errorText }>{ errors.harga }</Text>
              ) }

              <FilterOption
                title='Jarak'
                options={ jarak.map(item => ({
                  id: item.id_jarak,
                  label: `${item.jarak} ${item.satuan}`,
                })) }
                selectedOption={ values.jarak }
                onOptionChange={ value => setFieldValue('jarak', value) }
              />
              { touched.jarak && errors.jarak && (
                <Text style={ styles.errorText }>{ errors.jarak }</Text>
              ) }

              <FilterOption
                title='Fasilitas'
                options={ fasilitas.map(item => ({
                  id: item.id_fasilitas,
                  label: JSON.parse(item.fasilitas).join(' , '),
                })) }
                selectedOption={ values.fasilitas }
                onOptionChange={ value => setFieldValue('fasilitas', value) }
              />
              { touched.fasilitas && errors.fasilitas && (
                <Text style={ styles.errorText }>{ errors.fasilitas }</Text>
              ) }

              <FilterOption
                title='Keamanan'
                options={ mapOptions(keamanan, 'keamanan', 'id_keamanan') }
                selectedOption={ values.keamanan }
                onOptionChange={ value => setFieldValue('keamanan', value) }
              />
              { touched.keamanan && errors.keamanan && (
                <Text style={ styles.errorText }>{ errors.keamanan }</Text>
              ) }

              <FilterOption
                title='Luas Kamar'
                options={ luasKamar.map(item => ({
                  id: item.id_luas,
                  label: `${item.panjang}m x ${item.lebar}m = ${item.luas} m²`,
                })) }
                selectedOption={ values.luasKamar }
                onOptionChange={ value => setFieldValue('luasKamar', value) }
              />
              { touched.luasKamar && errors.luasKamar && (
                <Text style={ styles.errorText }>{ errors.luasKamar }</Text>
              ) }

              <TouchableOpacity style={ styles.button } onPress={ handleSubmit }>
                <Text style={ styles.buttonText }>Terapkan</Text>
              </TouchableOpacity>
            </View>
          ) }
        </Formik>
      </View>
    </ScrollView>
  );
};

export default Spk;
