import {
  Button,
  CustomTextInput,
  DynamicModal,
  Loading,
  Text,
} from 'components/index';
import React, { useState, useRef, useEffect } from 'react';
import { View, TextInput } from 'react-native';
import { Colors } from 'utils/colors';
import HeaderForget from './component';
import useReset from 'hooks-app/reset/useReset';
import { Formik } from 'formik';
import { useSelector } from 'react-redux';
import { TouchableOpacity } from 'react-native-gesture-handler';
import Styles from './style';

const ForgetPasswordScreen = () => {
  const { createEmailOtp } = useSelector(state => state.profile);
  const [otp, setOtp] = useState('');
  const otpInputs = useRef([]);
  const [timeRemaining, setTimeRemaining] = useState(35);
  const [isResending, setIsResending] = useState(false);
  const [resendCount, setResendCount] = useState(1);

  const {
    changeValidationSchemaEmail,
    handleSendEmail,
    changeValidationSchemaOTP,
    handleSendOtp,
    changeValidationSchemaPassword,
    handleReset,
    email,
    step,
    loading,
    success,
    handleToLogin,
  } = useReset();

  const handleResendEmail = () => {
    if (isResending) {
      return;
    }
    setIsResending(true);
    handleSendEmail({ email: createEmailOtp?.data?.courier_email });
    setTimeRemaining(60 * (resendCount + 1));
    setResendCount(prevCount => prevCount + 1);
  };

  useEffect(() => {
    let interval;
    if (timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prevTime => prevTime - 1);
      }, 3000);
    } else {
      setIsResending(false);
    }

    return () => {
      clearInterval(interval);
    };
  }, [timeRemaining]);

  return (
    <View
      style={ Styles.container }
      showsHorizontalScrollIndicator={ false }
      showsVerticalScrollIndicator={ false }>
      <View style={ Styles.contentScreen }>
        { step === 1 && (
          <>
            <HeaderForget
              title='Send Email'
              comment='Please enter your email address correctly.'
            />
            <Formik
              initialValues={ { email: '' } }
              validationSchema={ changeValidationSchemaEmail }
              onSubmit={ handleSendEmail }>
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
                    label='Email'
                    placeholder='example@email.com'
                    placeholderTextColor={ Colors.secondGrey }
                    onChangeText={ handleChange('email') }
                    onBlur={ handleBlur('email') }
                    value={ values.email }
                    autoCapitalize='none'
                  />
                  { errors.email && touched.email && (
                    <Text color={ Colors.red }>{ errors.email }</Text>
                  ) }
                  <Button text='Submit' mode='default' onPress={ handleSubmit } />
                </>
              ) }
            </Formik>
          </>
        ) }

        { step === 2 && (
          <>
            <HeaderForget
              title='Input OTP'
              comment={ `OTP has been sent to your email. Please check your email : ${email}` }
            />

            <Formik
              initialValues={ {
                email: email,
                otp: '',
              } }
              validationSchema={ changeValidationSchemaOTP }
              onSubmit={ handleSendOtp }>
              { ({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
                setFieldValue,
              }) => (
                <>
                  <View
                    style={ {
                      flexDirection: 'row',
                      justifyContent: 'center',
                      alignItems: 'center',
                    } }>
                    { Array.from({ length: 6 }, (_, index) => (
                      <TextInput
                        key={ index }
                        style={ Styles.textInputOtp }
                        onChangeText={ text =>
                        // handleOtpChange(text, index, {setFieldValue})
                        {
                          const otpArray = [...values.otp];
                          otpArray[index] = text;
                          setFieldValue('otp', otpArray.join(''));
                          if (text === '' && index > 0) {
                            otpInputs.current[index - 1].focus();
                          } else if (
                            text !== '' &&
                              index < otpInputs.current.length - 1
                          ) {
                            otpInputs.current[index + 1].focus();
                          }
                        }
                        }
                        value={ values.otp[index] || '' }
                        keyboardType='numeric'
                        maxLength={ 1 }
                        placeholder='0'
                        placeholderTextColor={ Colors.grey }
                        ref={ ref => (otpInputs.current[index] = ref) }
                      />
                    )) }
                  </View>

                  { errors.otp && touched.otp && (
                    <View style={ Styles.errorOtp }>
                      <Text color={ Colors.red }>{ errors.otp }</Text>
                    </View>
                  ) }
                  <Button
                    style={ Styles.buttonOtp }
                    text='Verify OTP'
                    mode='default'
                    onPress={ handleSubmit }
                  />
                  <View style={ Styles.resend }>
                    { timeRemaining === 0 ? (
                      <TouchableOpacity onPress={ handleResendEmail }>
                        <Text color={ Colors.red }>Resend Email</Text>
                      </TouchableOpacity>
                    ) : (
                      <>
                        <Text>
                          Hasn't received the email yet? Wait before resending
                          the email :
                          <Text color={ Colors.red }>
                            { ' ' }
                            { Math.floor(timeRemaining / 60) }:
                            { timeRemaining % 60 }
                          </Text>
                        </Text>
                      </>
                    ) }
                  </View>
                </>
              ) }
            </Formik>
          </>
        ) }

        { step === 3 && (
          <>
            <HeaderForget
              title='Set New Password'
              comment='The new password must be at least 8 characters long.'
            />
            <Formik
              initialValues={ {
                password: '',
                confirm_new_password: '',
              } }
              validationSchema={ changeValidationSchemaPassword }
              onSubmit={ handleReset }>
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
                    label='Set Password'
                    placeholder='Set Password'
                    onChangeText={ handleChange('password') }
                    onBlur={ handleBlur('password') }
                    value={ values.password }
                    isPassword
                  />
                  { errors.password && touched.password && (
                    <Text color={ Colors.red }>{ errors.password }</Text>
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
                    <Text style={ { margin: 5 } } color={ Colors.red }>
                      { errors.confirm_new_password }
                    </Text>
                  ) }
                  <Button
                    style={ Styles.buttonReset }
                    text='Reset Password'
                    mode='default'
                    onPress={ handleSubmit }
                  />
                </>
              ) }
            </Formik>
          </>
        ) }
      </View>
      <DynamicModal
        title='Success'
        content='password reset successfully. Please come in'
        confirmText='Yes!'
        visible={ success ?? false }
        onConfirm={ handleToLogin }
        singleButton
      />
      <Loading visible={ loading ?? false } onRequestClose={ () => !loading } />
    </View>
  );
};

export default ForgetPasswordScreen;
