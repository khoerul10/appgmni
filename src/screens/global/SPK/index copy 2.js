import React, { useState, useRef } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
} from 'react-native';

const ProgressBar = ({ label, value, onChange }) => {
  const progressAnim = useRef(new Animated.Value(value)).current;

  React.useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: value,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const progressBarWidth = progressAnim.interpolate({
    inputRange: [0, 10],
    outputRange: ['0%', '100%'], // Maksimal 10 agar seragam
  });

  const progressColor = progressAnim.interpolate({
    inputRange: [0, 2, 4, 6, 8, 10],
    outputRange: ['red', 'orange', 'yellow', 'blue', 'green', 'green'], // 5 warna berbeda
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
            if (num > 10) {
              num = 10;
            }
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
  const [criteria, setCriteria] = useState({
    Harga: 0,
    Fasilitas: 0,
    Luas: 0,
    Jarak: 0,
    Keamanan: 0,
  });

  const handleChange = (key, value) => {
    setCriteria(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <View style={ styles.container }>
      { Object.entries(criteria).map(([key, value]) => (
        <ProgressBar
          key={ key }
          label={ key }
          value={ value }
          onChange={ val => handleChange(key, val) }
        />
      )) }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'stretch',
    width: '100%',
  },
  progressContainer: {
    marginBottom: 10,
  },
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
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 8,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  barContainer: {
    width: '100%',
    height: 18,
    backgroundColor: '#ddd',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 10,
  },
  valueText: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 3,
  },
});

export default Spk;
