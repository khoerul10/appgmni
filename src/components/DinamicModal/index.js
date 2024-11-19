import React, { useState, useEffect } from 'react';
import { Modal, View, Animated } from 'react-native';
import { Text, Button } from 'components/index';
import Styles from './styles';

const DynamicModal = ({
  visible,
  title,
  content,
  cancelText,
  confirmText,
  onConfirm,
  onCancel,
  animationType = 'fade',
  duration = 300,
  singleButton = false,
}) => {
  const [animation] = useState(new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      if (animationType === 'fade') {
        Animated.timing(animation, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        }).start();
      } else if (animationType === 'slide') {
        Animated.spring(animation, {
          toValue: 1,
          duration,
          useNativeDriver: true,
        }).start();
      }
    } else {
      Animated.timing(animation, {
        toValue: 0,
        duration,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, animation, animationType, duration]);

  const getAnimationStyle = () => {
    if (animationType === 'fade') {
      return { opacity: animation };
    } else if (animationType === 'slide') {
      return {
        transform: [
          {
            translateY: animation.interpolate({
              inputRange: [0, 1],
              outputRange: [200, 0],
            }),
          },
        ],
      };
    }
  };

  return (
    <Modal visible={ visible } transparent={ true }>
      <View style={ Styles.container }>
        <Animated.View style={ [Styles.modal, getAnimationStyle()] }>
          <Text weight='bold' size='s' mb={ 10 }>
            { title }
          </Text>
          <Text size='s' mb={ 20 }>
            { content }
          </Text>
          { !singleButton ? (
            <View style={ Styles.buttonRow }>
              <View style={ { width: '45%' } }>
                <Button mode='outlined' text={ cancelText } onPress={ onCancel } />
              </View>
              <View style={ { width: '45%' } }>
                <Button mode='default' text={ confirmText } onPress={ onConfirm } />
              </View>
            </View>
          ) : (
            <Button mode='default' text={ confirmText } onPress={ onConfirm } />
          ) }
        </Animated.View>
      </View>
    </Modal>
  );
};

export default DynamicModal;
