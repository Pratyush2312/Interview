import { useAppSelector } from '../../../app/hooks';

const Dashboard = () => {
    const { user } = useAppSelector(state => state.auth);
  return (
    <div>
        Hello,{ user?.name}
    </div>
  )
}

export default Dashboard
