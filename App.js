import React from 'react';
import { store, persistor } from './src/config/store';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import Router from './src/router';
import FlashMessage from 'react-native-flash-message';
import Sentry from 'utils/sentry';
// import CodePush from 'react-native-code-push';

const App = () => {
  return (
    <Provider store={ store }>
      <PersistGate loading={ null } persistor={ persistor }>
        <Router />
      </PersistGate>
      <FlashMessage position='top' floating={ true } />
    </Provider>
  );
};

/**
 * ON_APP_START: In this mode, updates are applied every time the app starts.
 * ON_APP_RESUME: Updates are applied when the app resumes after being in the background.
 * MANUAL: Updates are triggered explicitly by the developer at a specific time or based on user actions.
 */

// let codePushOptions = { checkFrequency: CodePush.CheckFrequency.ON_APP_START };

// export default CodePush(codePushOptions)(App);
export default Sentry.wrap(App);
