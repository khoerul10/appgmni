const { useDispatch, useSelector } = require('react-redux');
const { logout } = require('redux-app/auth/authApi');
import { NavigationHelper } from 'helpers/index';
import packageJson from '../../../package.json';
import screenName from 'config/screenName';

const useSetting = () => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);

  const menu = [
    {
      id: 1,
      name: 'Version',
      icon: 'code-branch',
      version: packageJson.version,
      isAdmin: false,
    },
    {
      id: 2,
      name: 'Master Data',
      icon: 'box',
      onClick: () => {
        NavigationHelper.navigate(screenName.Menu); // Navigate after logout
      },
      isAdmin: true,
    },
    // {
    //   id: 3,
    //   name: 'Change Password',
    //   icon: 'user-edit',
    //   onClick: () => {
    //     NavigationHelper.navigate(screenName.RESET_PASSWORD);
    //   },
    //   isAdmin: false,
    // },
    {
      id: 4,
      name: 'Logout',
      icon: 'sign-out-alt',
      onClick: () => {
        dispatch(logout()); // Trigger the logout action
        NavigationHelper.navigate(screenName.LOGIN); // Navigate after logout
      },
      isAdmin: false,
    },
  ];

  // Filter out the menu items based on user role
  const generalMenu = menu.filter(
    item => !item.isAdmin || (item.isAdmin && user.role === 'admin'),
  );

  return {
    user,
    generalMenu,
  };
};

export default useSetting;
