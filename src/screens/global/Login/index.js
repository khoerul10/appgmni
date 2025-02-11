import React, { Suspense } from 'react';
import { View } from 'react-native';
import { Button, CustomTextInput, Header, Text } from 'components/index';
import Styles from './style';
import { Formik } from 'formik';
import useAuth from 'hooks-app/auth/useAuth';
import { Colors } from 'utils/colors';
import packageJson from '../../../../package.json';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { NavigationHelper } from 'helpers/index';
import screenName from 'config/screenName';

const Loading = React.lazy(() => import('../../../components/Loading'));

const Login = () => {
  const { loginValidationSchema, handleLoginFetch, loading } = useAuth();

  return (
    <View style={ Styles.container }>
      <View style={ Styles.mainContainer }>
        <Header.Login titleOne='Login' titleTwo='Welcome to Get Kost App' />
      </View>
      <View style={ Styles.containerForm }>
        <Formik
          initialValues={ {
            username: '',
            password: '',
          } }
          validationSchema={ loginValidationSchema }
          onSubmit={ handleLoginFetch }>
          { ({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
          }) => (
            <>
              <View style={ { marginBottom: 30 } }>
                <CustomTextInput
                  style={ { backgroundColor: Colors.white } }
                  label='Username'
                  placeholder='Masukkan Username ...'
                  placeholderTextColor={ Colors.grey }
                  onChangeText={ handleChange('username') }
                  onBlur={ handleBlur('username') }
                  value={ values.username }
                  autoCapitalize='characters'
                />
                { errors.username && touched.username && (
                  <Text color={ Colors.red }>{ errors.username }</Text>
                ) }
                <CustomTextInput
                  style={ { backgroundColor: Colors.white } }
                  label='Password'
                  placeholder='Masukkan Password ...'
                  placeholderTextColor={ Colors.grey }
                  onChangeText={ handleChange('password') }
                  onBlur={ handleBlur('password') }
                  value={ values.password }
                  isPassword
                />
                { errors.password && touched.password && (
                  <Text color={ Colors.red }>{ errors.password }</Text>
                ) }
              </View>
              <Button text='Login' mode='default' onPress={ handleSubmit } />
              <TouchableOpacity
                style={ Styles.containerForgetPass }
                onPress={ () =>
                  NavigationHelper.navigate(screenName.FORGET_PASSWORD_SCREEN)
                }>
                <Text size='s' weight='semibold' color={ Colors.red2 }>
                  Forget Password
                </Text>
              </TouchableOpacity>
            </>
          ) }
        </Formik>
      </View>
      <View style={ Styles.containerVersion }>
        <Text size='s' weight='semibold' color={ Colors.davyGrey }>
          { packageJson.version }
        </Text>
      </View>
      <Suspense fallback={ <Text>Loading</Text> }>
        <Loading visible={ loading ?? false } onRequestClose={ () => !loading } />
      </Suspense>
    </View>
  );
};

export default Login;
