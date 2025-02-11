import React from 'react';
import { Text, View } from 'react-native';
import CheckBox from '..';
import { Colors } from 'utils/colors';

const FilterCheckbox = ({
  title,
  options,
  selectedOption = '',
  onOptionChange,
  valueKey = 'id', // Default to 'id' if no value key is provided
  labelKey = 'label', // Default to 'label' if no label key is provided
  endLabel = '',
}) => {
  return (
    <>
      <Text style={ { marginBottom: 5, fontWeight: 'bold', color: Colors.black } }>
        { title } :
      </Text>
      { options.map(item => {
        // Handle the case where the label is an array, such as for 'fasilitas'
        let labelText = item[labelKey];
        try {
          const parsed = JSON.parse(labelText); // Parse the string to an array
          labelText = Array.isArray(parsed)
            ? parsed.join(' , ') // Join array items with a comma
            : labelText; // Fallback if it's not an array
        } catch (e) {
          console.error('JSON parsing error:', e);
        }
        return (
          <View
            key={ item[valueKey] } // Use valueKey for unique key
            style={ {
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 10,
            } }>
            <CheckBox
              checked={ selectedOption === item[valueKey] } // Compare with valueKey for selection
              onPress={ () => onOptionChange(item[valueKey]) } // Pass the value from valueKey
            />
            <Text
              style={ {
                color: selectedOption === item[valueKey] ? 'blue' : 'black',
                marginLeft: 10,
              } }>
              { labelKey === 'luas' ? (
                <>{ `${item.panjang}m x ${item.lebar}m = ${item.luas} m²` }</>
              ) : (
                `${labelText} ${endLabel !== '' ? item[endLabel] : ''}`
              ) }
            </Text>
          </View>
        );
      }) }
    </>
  );
};

export default FilterCheckbox;
