import React from 'react';
import { View } from 'react-native';
import { Header } from 'components/index';
import Styles from './style';
import useHome from 'hooks-app/home/useHome';

// const Loading = React.lazy(() => import('../../../components/Loading'));

const Home = () => {
  const { user, stateLoading } = useHome();

  return (
    <View style={ Styles.container }>
      <View style={ Styles.mainContainer }>
        <Header.Home titleOne={ user.user.email } titleTwo={ user.user.username } />
      </View>
      { /* <Suspense fallback={<Text>Loading</Text>}>
        <Loading
          visible={stateLoading.loadingInsertWork ?? false}
          onRequestClose={() => !stateLoading.loadingInsertWork}
        />
      </Suspense> */ }
    </View>
  );
};

export default Home;
