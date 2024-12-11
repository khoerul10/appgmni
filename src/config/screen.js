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
];

export default screenRouters;
