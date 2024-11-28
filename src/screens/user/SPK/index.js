import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';

// Filter options
const fasilitasOptions = ['Wifi', 'AC', 'TV', 'Dapur Umum'];
const keamananOptions = ['24 Jam', 'CCTV', 'Keamanan Listrik'];
const jarakOptions = ['5 km', '10 km', '15 km'];

const Spk = () => {
  const [uasKamar, setUasKamar] = useState('');
  const [fasilitas, setFasilitas] = useState([]);
  const [keamanan, setKeamanan] = useState([]);
  const [harga, setHarga] = useState('');
  const [jarak, setJarak] = useState('');

  const handleFasilitasChange = item => {
    setFasilitas(prev =>
      prev.includes(item) ? prev.filter(f => f !== item) : [...prev, item],
    );
  };

  const handleKeamananChange = item => {
    setKeamanan(prev =>
      prev.includes(item) ? prev.filter(f => f !== item) : [...prev, item],
    );
  };

  const handleJarakChange = item => setJarak(item);

  const handleSearch = () => {
    // Process search with applied filters
    console.log({
      uasKamar,
      fasilitas,
      keamanan,
      harga,
      jarak,
    });
  };

  return (
    <View style={ { padding: 20 } }>
      <Text style={ { fontSize: 20, fontWeight: 'bold' } }>
        Filter Pencarian Kost
      </Text>

      { /* UAS Kamar */ }
      <TextInput
        value={ uasKamar }
        onChangeText={ setUasKamar }
        placeholder='UAS Kamar'
        style={ {
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 10,
          marginBottom: 10,
          borderRadius: 5,
        } }
      />

      { /* Fasilitas */ }
      <Text style={ { marginBottom: 5 } }>Fasilitas</Text>
      { fasilitasOptions.map(item => (
        <TouchableOpacity
          key={ item }
          onPress={ () => handleFasilitasChange(item) }
          style={ { flexDirection: 'row', alignItems: 'center', marginBottom: 5 } }>
          <Text style={ { marginRight: 10 } }>
            { fasilitas.includes(item) ? '✔' : '✘' }
          </Text>
          <Text>{ item }</Text>
        </TouchableOpacity>
      )) }

      { /* Keamanan */ }
      <Text style={ { marginBottom: 5 } }>Keamanan</Text>
      { keamananOptions.map(item => (
        <TouchableOpacity
          key={ item }
          onPress={ () => handleKeamananChange(item) }
          style={ { flexDirection: 'row', alignItems: 'center', marginBottom: 5 } }>
          <Text style={ { marginRight: 10 } }>
            { keamanan.includes(item) ? '✔' : '✘' }
          </Text>
          <Text>{ item }</Text>
        </TouchableOpacity>
      )) }

      { /* Harga */ }
      <TextInput
        value={ harga }
        onChangeText={ setHarga }
        placeholder='Harga Maksimal'
        keyboardType='numeric'
        style={ {
          borderWidth: 1,
          borderColor: '#ccc',
          padding: 10,
          marginBottom: 10,
          borderRadius: 5,
        } }
      />

      { /* Jarak */ }
      <Text style={ { marginBottom: 5 } }>Jarak</Text>
      { jarakOptions.map(item => (
        <TouchableOpacity
          key={ item }
          onPress={ () => handleJarakChange(item) }
          style={ { flexDirection: 'row', alignItems: 'center', marginBottom: 5 } }>
          <Text style={ { marginRight: 10 } }>{ jarak === item ? '✔' : '✘' }</Text>
          <Text>{ item }</Text>
        </TouchableOpacity>
      )) }

      { /* Tombol Pencarian */ }
      <Button title='Cari Kost' onPress={ handleSearch } />

      { /* Hasil */ }
      <ScrollView style={ { marginTop: 20 } }>
        <Text style={ { fontSize: 18, fontWeight: 'bold' } }>Hasil Pencarian:</Text>
        <Text>{ `Kamar: ${uasKamar}` }</Text>
        <Text>{ `Fasilitas: ${fasilitas.join(', ')}` }</Text>
        <Text>{ `Keamanan: ${keamanan.join(', ')}` }</Text>
        <Text>{ `Harga: ${harga}` }</Text>
        <Text>{ `Jarak: ${jarak}` }</Text>
      </ScrollView>
    </View>
  );
};

export default Spk;
