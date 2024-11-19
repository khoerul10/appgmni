import { View, Image } from 'react-native';
import React from 'react';
import { Colors } from 'utils/colors';
import CustomTextInput from 'components/TextInput';
import Images from 'constant/Images';
import Button from 'components/Button';
import { Loading, Text } from 'components/index';
import useProfile from 'hooks-app/profile/useProfile';
import { Formik } from 'formik';
import { useSelector } from 'react-redux';
import { ScrollView } from 'react-native-gesture-handler';
import Styles from './style';

const ResetPassword = () => {
  const { user } = useSelector(state => state.auth);
  const { changeValidationSchema, handlePassword, loading } = useProfile();

  return (
    <ScrollView
      style={ Styles.container }
      showsHorizontalScrollIndicator={ false }
      showsVerticalScrollIndicator={ false }>
      <View style={ Styles.contentForm }>
        <View style={ { alignItems: 'center' } }>
          <Image source={ Images.iconKost } style={ Styles.img } />
          <Text weight='bold' color={ Colors.black } size='xl'>
            Set New Password
          </Text>
          <Text weight='medium' color={ Colors.black } size='s'>
            The new password must be at least 8 characters long.
          </Text>
        </View>
        <View style={ Styles.form }>
          <Formik
            initialValues={ {
              courier_id: user.courier_id,
              courier_current_password: '',
              courier_new_password: '',
              confirm_new_password: '',
            } }
            validationSchema={ changeValidationSchema }
            onSubmit={ handlePassword }>
            { ({
              handleChange,
              handleBlur,
              handleSubmit,
              values,
              errors,
              touched,
            }) => (
              <>
                <CustomTextInput
                  style={ Styles.customTextInput }
                  label='Last Password'
                  placeholder='Last Password'
                  onChangeText={ handleChange('courier_current_password') }
                  onBlur={ handleBlur('courier_current_password') }
                  value={ values.courier_current_password }
                  isPassword
                />
                { errors.courier_current_password &&
                  touched.courier_current_password && (
                  <Text color={ Colors.red }>
                    { errors.courier_current_password }
                  </Text>
                ) }
                <CustomTextInput
                  style={ Styles.customTextInput }
                  label='New Password'
                  placeholder='New Password'
                  onChangeText={ handleChange('courier_new_password') }
                  onBlur={ handleBlur('courier_new_password') }
                  value={ values.courier_new_password }
                  isPassword
                />
                { errors.courier_new_password &&
                  touched.courier_new_password && (
                  <Text color={ Colors.red }>
                    { errors.courier_new_password }
                  </Text>
                ) }

                <CustomTextInput
                  style={ Styles.customTextInput }
                  label='Confirm New Password'
                  placeholder='Confirm New Password'
                  onChangeText={ handleChange('confirm_new_password') }
                  onBlur={ handleBlur('confirm_new_password') }
                  value={ values.confirm_new_password }
                  isPassword
                />

                { errors.confirm_new_password &&
                  touched.confirm_new_password && (
                  <Text color={ Colors.red }>
                    { errors.confirm_new_password }
                  </Text>
                ) }
                <Button
                  style={ Styles.btnReset }
                  text='Reset Password'
                  mode='default'
                  onPress={ handleSubmit }
                />
              </>
            ) }
          </Formik>
        </View>

        <Loading visible={ loading ?? false } onRequestClose={ () => !loading } />
      </View>
    </ScrollView>
  );
};

export default ResetPassword;
