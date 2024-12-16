import * as Yup from 'yup';

export const validationKost = Yup.object().shape({
  namaKost: Yup.string()
    .max(225, 'Nama kost tidak boleh lebih dari 225 karakter')
    .required('Nama kost wajib diisi'),
  harga: Yup.number()
    .required('Harga wajib diisi')
    .positive('Harga harus bernilai positif')
    .max(2000000, 'Harga tidak boleh lebih dari 2.000.000'),
  keamanan: Yup.string().required('Keamanan wajib dipilih'),
  fasilitas: Yup.string().required('Fasilitas wajib dipilih'),
  luasKamar: Yup.string().required('luas kamar wajib dipilih'),
  jarak: Yup.string().required('Jarak wajib dipilih'),
  jenisKost: Yup.string().required('Jarak wajib dipilih'),
  images: Yup.array()
    .min(1, 'Harap unggah minimal satu gambar')
    .max(3, 'Anda hanya bisa mengunggah maksimal 3 gambar')
    .required('Photo wajib diunggah'),
});
