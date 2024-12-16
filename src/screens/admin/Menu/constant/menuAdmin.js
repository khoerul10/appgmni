import screenName from 'config/screenName';
import { NavigationHelper } from 'helpers/index';

export const menuAdmin = [
  {
    id: 1,
    name: 'Kost',
    icon: 'city',
    onClick: () => {
      NavigationHelper.navigate(screenName.Kost); // Navigate
    },
  },
  {
    id: 2,
    name: 'Fasilitas',
    icon: 'box',
    onClick: () => {
      NavigationHelper.navigate(screenName.Fasilitas); // Navigate
    },
  },
  {
    id: 3,
    name: 'Rekomendasi',
    icon: 'user-edit',
    onClick: () => {
      NavigationHelper.navigate(screenName.Kost); // Navigate
    },
  },
  {
    id: 4,
    name: 'laporan',
    icon: 'sign-out-alt',
    onClick: () => {
      NavigationHelper.navigate(screenName.Kost); // Navigate
    },
  },
  {
    id: 5,
    name: 'laporan',
    icon: 'sign-out-alt',
    onClick: () => {
      NavigationHelper.navigate(screenName.Kost); // Navigate
    },
  },
];
