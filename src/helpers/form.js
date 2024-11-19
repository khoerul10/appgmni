import * as Yup from 'yup';
import { useState } from 'react';
import moment from 'moment';

const usernamePattern = Yup.string().required('Wajib isi Username');

const passwordPattern = Yup.string().required('Wajib isi Password');

const newPasswordPattern = Yup.string()
  .min(8, 'minimal 8 character')
  // .matches(/[A-Z]/, 'Password harus mengandung huruf besar')
  // .matches(/[a-z]/, 'Password harus mengandung huruf kecil')
  // .matches(/[0-9]/, 'Password harus mengandung angka')
  // .matches(/[@#$%^&+=!]/, 'Password harus mengandung simbol')
  .required('Wajib isi Password Baru');

const confirmNewPasswordPattern = Yup.string()
  .min(8, 'minimal 8 character')
  .required('Wabjib isi Konfirmasi Password');

const emailPattern = Yup.string()
  .email('Alamat Email tidak Valid')
  .required('Wajib isi Email');

const otpPattern = Yup.string()
  .required('Wajib isi OTP')
  .length(6, 'OTP Wajib 6 Karakter');

export function useForm(initialState) {
  const [state, setState] = useState(initialState);
  const setMergedState = newState =>
    setState(prevState => Object.assign({}, prevState, newState));
  return [state, setMergedState];
}

const dateFormatNew = (date, type) => {
  const hours = date.getHours();
  let minutes = date.getMinutes();
  var second = date.getSeconds();
  minutes = minutes < 10 ? `0${minutes}` : minutes;
  const newdate = `${date.getFullYear()}-${`00${date.getMonth() + 1}`.slice(
    -2,
  )}-${`00${date.getDate()}`.slice(-2)}`;

  const newtime = `${`00${hours}`.slice(-2)}:${`00${minutes}`.slice(
    -2,
  )}:${`00${second}`.slice(-2)}`;
  let newstr = '';

  if (type === 'date') {
    newstr = newdate;
  } else if (type === 'time') {
    newstr = newtime;
  } else {
    newstr = `${newdate} ${newtime}`;
  }
  return newstr;
};

const dateFormat = (date, format) => {
  return moment(date).format(format);
};

const sum = (data, property) => {
  return data.reduce((a, b) => a + b[property], 0);
};

export function getErrorResponseMessage(error) {
  return (
    error?.response?.data?.message ||
    error?.response?.data.error ||
    error?.response?.data ||
    error?.message ||
    error.toString()
  );
}
function formatRupiah(number) {
  let rupiah = '';
  const numberString = number?.toString();

  // Membalikkan string agar mudah dalam penambahan titik (.)
  const reversedString = numberString?.split('').reverse().join('');

  for (let i = 0; i < reversedString?.length; i++) {
    if (i % 3 === 0 && i !== 0) {
      rupiah += '.';
    }
    rupiah += reversedString[i];
  }

  // Membalikkan kembali string agar format Rupiah benar
  const formattedRupiah = 'Rp ' + rupiah.split('').reverse().join('');

  return formattedRupiah;
}

function getUid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    const v = c == 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function vendorPayment(searchText) {
  let pay = [
    { id: 'SPP', name: 'SHOPEE-PAY' },
    { id: 'LAJ', name: 'LINK-AJA' },
    { id: 'GDV', name: 'QRIS' },
    { id: 'GPL', name: 'PAY-LINK' },
    { id: 'OVO', name: 'OVO' },
    { id: 'DAN', name: 'DANA' },
    { id: 'GPY', name: 'GO-PAY' },
  ];
  pay = pay.find(l => l.id.toUpperCase().match(searchText));

  return pay;
}

export default {
  usernamePattern,
  passwordPattern,
  newPasswordPattern,
  confirmNewPasswordPattern,
  emailPattern,
  otpPattern,
  dateFormat,
  formatRupiah,
  vendorPayment,
  getUid,
  dateFormatNew,
};
