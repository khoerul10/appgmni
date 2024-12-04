import useFetchData from './useFetchData';

export const useFasilitas = () => useFetchData('/kriteria/fasilitas');
export const useJarak = () => useFetchData('/kriteria/jarak');
export const useLuasKamar = () => useFetchData('/kriteria/luaskamar');
export const useKeamanan = () => useFetchData('/kriteria/kemanan');
