import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

const FilterOption = ({ title, options, selectedOption, onOptionChange }) => {
  return (
    <>
      <Text style={ { marginBottom: 5, fontWeight: 'bold' } }>{ title } :</Text>
      { options.map(item => (
        <TouchableOpacity
          key={ item.id }
          onPress={ () => onOptionChange(item.id) }
          style={ { flexDirection: 'row', alignItems: 'center', marginBottom: 5 } }>
          <Text
            style={ {
              marginRight: 10,
              color: selectedOption === item.id ? 'blue' : 'black',
            } }>
            { selectedOption === item.id ? '✔' : '✘' }
          </Text>
          <Text
            style={ {
              color: selectedOption === item.id ? 'blue' : 'black',
            } }>
            { item.label }
          </Text>
        </TouchableOpacity>
      )) }
    </>
  );
};

export default FilterOption;
