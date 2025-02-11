import { Header } from 'components/index';
import React from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Formik } from 'formik';
import { NavigationHelper } from 'helpers/index';
import screenName from 'config/screenName';
import { Colors } from 'utils/colors';

const ProgressBar = ({ label, value, onChange }) => {
  const progressAnim = React.useRef(new Animated.Value(value)).current;

  React.useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: value,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const progressBarWidth = progressAnim.interpolate({
    inputRange: [0, 10],
    outputRange: ['0%', '100%'],
  });

  const progressColor = progressAnim.interpolate({
    inputRange: [0, 2, 4, 6, 8, 10],
    outputRange: ['red', 'orange', 'yellow', 'blue', 'green', 'green'],
  });

  return (
    <View style={ styles.progressContainer }>
      <View style={ styles.row }>
        <Text style={ styles.label }>{ label }</Text>
        <TouchableOpacity
          style={ styles.button }
          onPress={ () => onChange(Math.max(value - 1, 0)) }>
          <Text style={ styles.buttonText }>-</Text>
        </TouchableOpacity>
        <TextInput
          style={ styles.input }
          keyboardType='numeric'
          maxLength={ 2 }
          value={ String(value) }
          onChangeText={ text => {
            let num = parseInt(text.replace(/[^0-9]/g, ''), 10) || 0;
            num = Math.min(num, 10);
            onChange(num);
          } }
        />
        <TouchableOpacity
          style={ styles.button }
          onPress={ () => onChange(Math.min(value + 1, 10)) }>
          <Text style={ styles.buttonText }>+</Text>
        </TouchableOpacity>
      </View>
      <View style={ styles.barContainer }>
        <Animated.View
          style={ [
            styles.progressBar,
            { width: progressBarWidth, backgroundColor: progressColor },
          ] }
        />
      </View>
      <Text style={ styles.valueText }>{ value }/10</Text>
    </View>
  );
};

const Spk = () => {
  return (
    <ScrollView
      style={ styles.container }
      contentContainerStyle={ styles.contentContainer }
      keyboardShouldPersistTaps='handled'>
      <Header.Basic title='Search (SPK)' size='s' />
      <View style={ styles.content }>
        <Text style={ styles.title }>Filter Pencarian Kost</Text>
        <Formik
          initialValues={ {
            Harga: 0,
            Fasilitas: 0,
            Luas: 0,
            Jarak: 0,
            Keamanan: 0,
          } }
          onSubmit={ values => {
            console.log('Final Submitted Values:', values);
            NavigationHelper.navigate(screenName.HasilSPK, { filter: values });
          } }>
          { ({ values, setFieldValue, handleSubmit }) => {
            const isDisabled = Object.values(values).includes(0); // Cek jika masih ada nilai 0

            return (
              <>
                { Object.entries(values).map(([key, value]) => (
                  <ProgressBar
                    key={ key }
                    label={ key }
                    value={ value }
                    onChange={ val => {
                      console.log(`Updating ${key} to:`, val);
                      setFieldValue(key, val);
                    } }
                  />
                )) }
                <TouchableOpacity
                  style={ [styles.submit, isDisabled && styles.disabledButton] }
                  onPress={ handleSubmit }
                  disabled={ isDisabled }>
                  <Text style={ styles.buttonText }>Terapkan</Text>
                </TouchableOpacity>
              </>
            );
          } }
        </Formik>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  contentContainer: {},
  content: { paddingHorizontal: 20, paddingVertical: 20 },
  title: { fontSize: 24, fontWeight: '700', color: '#1F2937', marginBottom: 20 },
  progressContainer: { marginBottom: 10 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 5,
    color: Colors.black,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 5,
    fontSize: 16,
    width: 45,
    textAlign: 'center',
    marginHorizontal: 5,
    color: Colors.black,
  },
  button: { backgroundColor: '#007AFF', padding: 8, borderRadius: 5 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  submit: {
    marginTop: 24,
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#1D4ED8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    marginBottom: 20,
  },
  disabledButton: {
    backgroundColor: '#ddd', // Warna tombol jika dinonaktifkan
    shadowOpacity: 0,
    elevation: 0,
  },
  barContainer: {
    width: '100%',
    height: 18,
    backgroundColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressBar: { height: '100%', borderRadius: 10 },
  valueText: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 3,
  },
});

export default Spk;
