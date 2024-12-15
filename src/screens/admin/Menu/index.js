import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Styles from './style';
import { menuAdmin } from './constant/menuAdmin';

const Menu = () => {
  return (
    <>
      <View style={ Styles.container }>
        { /* Header Illustration */ }
        <View style={ Styles.headerContainer }>
          <FontAwesome5
            name='building'
            size={ 100 }
            color='#ccc'
            style={ Styles.illustration }
          />
        </View>

        { /* Title */ }
        <Text style={ Styles.title }>Get Kost</Text>
        <Text style={ Styles.subtitle }>
          Temukan tempat tinggal sementara yang sesuai dengan keinginan anda
        </Text>

        { /* Menu Buttons */ }
        <View style={ Styles.menuContainer }>
          { menuAdmin.map(item => (
            <TouchableOpacity
              key={ item.id }
              onPress={ () => item.onClick() }
              disabled={ !item.onClick }
              style={ Styles.menuButton }>
              { item.onClick && (
                <>
                  <FontAwesome5
                    name={ item.icon }
                    size={ 24 }
                    color='#000'
                    style={ Styles.icon }
                  />
                  <Text style={ Styles.menuText }>{ item.name }</Text>
                </>
              ) }
            </TouchableOpacity>
          )) }
        </View>

        { /* Logout Button */ }
        <TouchableOpacity style={ Styles.logoutButton }>
          <Text style={ Styles.logoutText }>Back</Text>
        </TouchableOpacity>
      </View>
    </>
  );
};

export default Menu;
