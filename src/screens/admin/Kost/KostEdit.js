import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const KostEdit = ({ route, navigation }) => {
  const { kostId } = route.params; // Get the ID of the selected Kost
  const [kost, setKost] = useState({
    name: '',
    price: '',
    location: '',
    rating: '',
  });

  useEffect(() => {
    // Fetch the Kost details based on kostId and set it to state
    const selectedKost = data.find(k => k.id === kostId);
    if (selectedKost) {
      setKost({
        name: selectedKost.name,
        price: selectedKost.price,
        location: selectedKost.location,
        rating: selectedKost.rating,
      });
    }
  }, [kostId]);

  const handleSave = () => {
    // Update the Kost details (you can integrate API call or local state updates here)
    console.log('Updated Kost:', kost);
    navigation.goBack(); // Go back to the previous screen
  };

  return (
    <View style={ styles.container }>
      <Text style={ styles.title }>Edit Kost</Text>
      <TextInput
        style={ styles.input }
        placeholder='Nama Kost'
        value={ kost.name }
        onChangeText={ text => setKost({ ...kost, name: text }) }
      />
      <TextInput
        style={ styles.input }
        placeholder='Harga'
        value={ kost.price }
        onChangeText={ text => setKost({ ...kost, price: text }) }
      />
      <TextInput
        style={ styles.input }
        placeholder='Lokasi'
        value={ kost.location }
        onChangeText={ text => setKost({ ...kost, location: text }) }
      />
      <TextInput
        style={ styles.input }
        placeholder='Rating'
        value={ kost.rating }
        onChangeText={ text => setKost({ ...kost, rating: text }) }
      />
      <Button title='Save' onPress={ handleSave } />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 12,
  },
});

export default KostEdit;
