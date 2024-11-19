import Config from 'react-native-config';
import * as Sentry from '@sentry/react-native';

if (Config.NODE_ENV === 'production') {
  Sentry.init({
    dsn: 'https://ddc8c3ced1b4a450a45b3200522a02ec@o4506036155842560.ingest.sentry.io/4506036158726144',
    tracesSampleRate: 1.0,
    enableNative: false,
  });
}

export default Sentry;
