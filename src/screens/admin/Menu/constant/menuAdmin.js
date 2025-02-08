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
    name: 'Keamanan',
    icon: 'lock',
    onClick: () => {
      NavigationHelper.navigate(screenName.Keamanan); // Navigate
    },
  },
  {
    id: 4,
    name: 'Harga',
    icon: 'coins',
    onClick: () => {
      NavigationHelper.navigate(screenName.Keamanan); // Navigate
    },
  },
  {
    id: 5,
    name: 'Jarak',
    icon: 'route',
    onClick: () => {
      NavigationHelper.navigate(screenName.Jarak); // Navigate
    },
  },
  {
    id: 6,
    name: 'Luas Kamar',
    icon: 'border-style',
    onClick: () => {
      NavigationHelper.navigate(screenName.Luas); // Navigate
    },
  },
];
