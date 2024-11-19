import { useForm } from 'helpers/form';
import { useDispatch, useSelector } from 'react-redux';

const useHome = () => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);

  const [stateLoading, setMergeLoading] = useForm({
    loadingInsertWork: false,
  });

  return {
    user,
    stateLoading,
  };
};

export default useHome;
