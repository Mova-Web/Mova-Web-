import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/** Guards CMS routes — only authenticated admins may pass. */
const AdminRoute = ({ children }) => {
  const { admin, loading } = useAuth();

  if (loading) return null;
  if (!admin) return <Navigate to="/admin/login" replace />;
  return children;
};

export default AdminRoute;
