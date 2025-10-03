import { Navigate } from 'react-router-dom';
import LoadingSpinner from './LoadingSpinner';
import { useAuth } from '@/hooks/useAuth';

export default function ProtectedRoute({ children }) {
    const { user, accessToken, loading } = useAuth();

    if (loading) {
        return <LoadingSpinner />;
    }

    if (!accessToken) {
        return <Navigate to="/login" replace />;
    }

    if (user.role === 'visitor') {
        return <Navigate to="/unauthorized" replace />;
    }

    return children;
}
