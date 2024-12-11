import React from 'react';
import { View } from 'react-native';
import ActionSheet from 'react-native-actions-sheet';
import { Button, Text } from 'components/index';
import Styles from './style';
import { Colors } from 'utils/colors';

const BottomSheet = ({ data, actionSheetRef, onPress, onCancel }) => {
  const renderAction = () => {
    return (
      <ActionSheet ref={ actionSheetRef }>
        <View style={ { padding: 20 } }>
          <View>
            <Text
              size='m'
              weight='semibold'
              color={ data === '2' ? Colors.tosca : Colors.blue }>
              Perhatian!
            </Text>
            <Text weight='bold'>
              Apakah Anda yakin untuk{ ' ' }
              { data === '2' ? 'menyelesaikan' : 'memulai' } pekerjaan ini?
            </Text>
          </View>
          <View style={ Styles.containerBottom }>
            <View style={ { width: '45%' } }>
              <Button mode='outlined' text='Cancel' onPress={ onCancel } />
            </View>
            <View style={ { width: '45%' } }>
              <Button mode='default' text='Confirm' onPress={ onPress } />
            </View>
          </View>
        </View>
      </ActionSheet>
    );
  };

  return <View>{ renderAction() }</View>;
};

export default BottomSheet;
