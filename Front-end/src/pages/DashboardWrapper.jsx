import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import AdminPage from './AdminPage/AdminPage';
import DashboardPage from './DashboardPage/DashboardPage';

const DashboardWrapper = () => {
  const { user } = useAuth();

//   if (!user) return <div>Loading...</div>;

  return (
    <DashboardLayout>
        {user && user.role === 'admin' ? <AdminPage /> : <DashboardPage />}
    </DashboardLayout>
  );
};

export default DashboardWrapper;
