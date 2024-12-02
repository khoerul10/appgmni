const { useDispatch, useSelector } = require('react-redux');
const { logout } = require('redux-app/auth/authApi');
import { NavigationHelper } from 'helpers/index';
import packageJson from '../../../package.json';
import screenName from 'config/screenName';

const useSetting = () => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);

  const generalMenu = [
    {
      id: 1,
      name: 'Version',
      icon: 'code-branch',
      version: packageJson.version,
    },
    {
      id: 2,
      name: 'Change Password',
      icon: 'user-edit',
      onClick: () => {
        NavigationHelper.navigate(screenName.RESET_PASSWORD);
      },
    },
    {
      id: 3,
      name: 'Logout',
      icon: 'sign-out-alt',
      onClick: () => {
        dispatch(logout()); // Trigger the logout action
        NavigationHelper.navigate(screenName.LOGIN); // Navigate after logout
      },
    },
  ];

  return {
    user,
    generalMenu,
  };
};

export default useSetting;
