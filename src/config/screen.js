import screenName from './screenName';
import Main from 'components/BottomTab';

import Splash from 'screens/global/Splash';
import Login from 'screens/global/Login';
import Home from 'screens/global/Home';

import ResetPassword from 'screens/global/ResetPassword';
import Menu from 'screens/admin/Menu';
import Spk from 'screens/global/SPK';
import DetailKost from 'screens/global/DetailKost';
import HasilSPK from 'screens/global/HasilSPK';
import Favorit from 'screens/global/favorit';
import Kost from 'screens/admin/Kost';
import KostEdit from 'screens/admin/Kost/KostEdit';
import KostAdd from 'screens/admin/Kost/KostAdd';
import TabAdmin from 'components/BottomTab/TabAdmin';
import Fasilitas from 'screens/admin/category/Fasilitas';
import Keamanan from 'screens/admin/category/Keamanan';
import Jarak from 'screens/admin/category/Jarak';
import LuasKamar from 'screens/admin/category/LuasKamar';
import Harga from 'screens/admin/category/Harga';

const screenList = (name, component, options = {}) => ({
  name,
  component,
  options,
});

const screenRouters = [
  screenList(screenName.SPLASH, Splash),
  screenList(screenName.LOGIN, Login),
  screenList(screenName.HOME, Home),
  screenList(screenName.MAIN, Main),
  screenList(screenName.Menu, Menu),
  screenList(screenName.Spk, Spk),
  screenList(screenName.HasilSPK, HasilSPK),
  screenList(screenName.Favorit, Favorit),
  screenList(screenName.RESET_PASSWORD, ResetPassword),
  screenList(screenName.DetailKost, DetailKost),
  screenList(screenName.Kost, Kost),
  screenList(screenName.KostEdit, KostEdit),
  screenList(screenName.KostAdd, KostAdd),
  screenList(screenName.TabAdmin, TabAdmin),
  // catregory
  screenList(screenName.Fasilitas, Fasilitas),
  screenList(screenName.Keamanan, Keamanan),
  screenList(screenName.Jarak, Jarak),
  screenList(screenName.Luas, LuasKamar),
  screenList(screenName.Harga, Harga),
];

export default screenRouters;
