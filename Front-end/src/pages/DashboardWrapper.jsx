import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import DashboardLayout from '@/layouts/DashboardLayout';
import AdminPage from './AdminPage/AdminPage';
import DashboardPage from './DashboardPage/DashboardPage';
import LoadingSpinner from '@/components/LoadingSpinner';

const DashboardWrapper = () => {
	const { user, loading } = useAuth();

	if (loading) return <LoadingSpinner />;
	if (!user) return <Navigate to="/login" replace />;

	// show some page if not verified by Admin yet (still thinking ab how it should look...)
	// if (user.role === 'visitor') {
	// 	return (
	// 		<div>
	// 		  You need to be verified to access this area.
	// 		</div>
	// 	);
	// }

	return (
		<DashboardLayout role={user.role}>
			{user.role === 'admin' ? <AdminPage /> : <DashboardPage />}
		</DashboardLayout>
	);
};

export default DashboardWrapper;
