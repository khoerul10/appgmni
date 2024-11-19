import screenName from './screenName';
import Main from 'components/BottomTab';

import Splash from 'screens/global/Splash';
import Login from 'screens/global/Login';
import Home from 'screens/user/Home';

import ResetPassword from 'screens/global/ResetPassword';
import Menu from 'screens/admin/Menu';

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
  screenList(screenName.RESET_PASSWORD, ResetPassword),
];

export default screenRouters;
