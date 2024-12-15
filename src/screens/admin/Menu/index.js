import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Styles from './style';
import { menuAdmin } from './constant/menuAdmin';
import { Header } from 'components/index';

const Menu = () => {
  return (
    <>
      <Header.Basic title='Master Data' />
      <View style={ Styles.container }>
        { /* Header Illustration */ }

        { /* Title */ }
        { /* <Text style={Styles.title}>Get Kost</Text>
        <Text style={Styles.subtitle}>
          Temukan tempat tinggal sementara yang sesuai dengan keinginan anda
        </Text> */ }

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
      </View>
    </>
  );
};

export default Menu;
