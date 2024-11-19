import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux'; // Pastikan redux telah terpasang
import { logout } from 'redux-app/auth/authApi';

const Menu = () => {
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <View style={ styles.container }>
      <TouchableOpacity style={ styles.button } onPress={ handleLogout }>
        <Text style={ styles.buttonText }>Logout</Text>
      </TouchableOpacity>
      <Text style={ styles.text }>Menu</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#ff5722',
    padding: 10,
    borderRadius: 5,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  text: {
    fontSize: 18,
  },
});

export default Menu;
