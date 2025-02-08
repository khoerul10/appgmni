import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInterface from 'utils/axios';

// Async Thunks
export const getHarga = createAsyncThunk(
  'kriteria/getHarga',
  async(_, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.get('/kriteria/harga');
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const addHarga = createAsyncThunk(
  'kriteria/addHarga',
  async(data, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.post('/kriteria/harga', data);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const editHarga = createAsyncThunk(
  'kriteria/editHarga',
  async({ id, data }, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.put(`/kriteria/harga/${id}`, data);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const deleteHarga = createAsyncThunk(
  'kriteria/deleteHarga',
  async(id, { rejectWithValue }) => {
    try {
      await axiosInterface.delete(`/kriteria/harga/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const getFasilitas = createAsyncThunk(
  'kriteria/getFasilitas',
  async(_, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.get('/kriteria/fasilitas');
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const addFasilitas = createAsyncThunk(
  'kriteria/addFasilitas',
  async(data, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append('fasilitas', JSON.stringify(data.fasilitas));
      formData.append('bobot', data.bobot.toString());

      const response = await axiosInterface.post(
        '/kriteria/fasilitas',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );

      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

// export const addFasilitas = createAsyncThunk(
//   'kriteria/addFasilitas',
//   async (data, {rejectWithValue}) => {
//     try {
//       const response = await axiosInterface.post('/kriteria/fasilitas', data);
//       return response.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data || err.message);
//     }
//   },
// );

export const editFasilitas = createAsyncThunk(
  'kriteria/editFasilitas',
  async({ id, data }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append('fasilitas', JSON.stringify(data.fasilitas)); // Konversi array ke JSON string
      formData.append('bobot', data.bobot.toString()); // Pastikan bobot adalah string

      const response = await axiosInterface.put(
        `/kriteria/fasilitas/${id}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      );

      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

// export const editFasilitas = createAsyncThunk(
//   'kriteria/editFasilitas',
//   async ({id, data}, {rejectWithValue}) => {
//     try {
//       const response = await axiosInterface.put(
//         `/kriteria/fasilitas/${id}`,
//         data,
//       );
//       return response.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data || err.message);
//     }
//   },
// );

export const deleteFasilitas = createAsyncThunk(
  'kriteria/deleteFasilitas',
  async(id, { rejectWithValue }) => {
    try {
      await axiosInterface.delete(`/kriteria/fasilitas/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const getJarak = createAsyncThunk(
  'kriteria/getJarak',
  async(_, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.get('/kriteria/jarak');
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const addJarak = createAsyncThunk(
  'kriteria/addJarak',
  async(data, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.post('/kriteria/jarak', data);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const editJarak = createAsyncThunk(
  'kriteria/editJarak',
  async({ id, data }, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.put(`/kriteria/jarak/${id}`, data);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const deleteJarak = createAsyncThunk(
  'kriteria/deleteJarak',
  async(id, { rejectWithValue }) => {
    try {
      await axiosInterface.delete(`/kriteria/jarak/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const getLuasKamar = createAsyncThunk(
  'kriteria/getLuasKamar',
  async(_, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.get('/kriteria/luaskamar');
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const addLuasKamar = createAsyncThunk(
  'kriteria/addLuasKamar',
  async(data, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.post('/kriteria/luaskamar', data);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const editLuasKamar = createAsyncThunk(
  'kriteria/editLuasKamar',
  async({ id, data }, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.put(
        `/kriteria/luaskamar/${id}`,
        data,
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const deleteLuasKamar = createAsyncThunk(
  'kriteria/deleteLuasKamar',
  async(id, { rejectWithValue }) => {
    try {
      await axiosInterface.delete(`/kriteria/luaskamar/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const getKeamanan = createAsyncThunk(
  'kriteria/getKeamanan',
  async(_, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.get('/kriteria/keamanan');
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const addKeamanan = createAsyncThunk(
  'kriteria/addKeamanan',
  async(data, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.post('/kriteria/keamanan', data);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const editKeamanan = createAsyncThunk(
  'kriteria/editKeamanan',
  async({ id, data }, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.put(
        `/kriteria/keamanan/${id}`,
        data,
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const deleteKeamanan = createAsyncThunk(
  'kriteria/deleteKeamanan',
  async(id, { rejectWithValue }) => {
    try {
      await axiosInterface.delete(`/kriteria/keamanan/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);
