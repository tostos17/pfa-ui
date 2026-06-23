import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import { ForcePasswordGuard } from './components/ForcePasswordGuard';
import { AdminDashboardLayout } from './components/AdminDashboardLayout';
import { LoginView } from './features/auth/LoginView';
import { ChangePasswordView } from './features/auth/ChangePasswordView';

// Mock/Placeholder Components for now
const PlayersRoster = () => <div>Players Roster Dashboard (Classy Table Layout)</div>;
const UnauthorizedView = () => <div style={{ padding: 50, textAlign: 'center' }}><h2>403 - Access Denied</h2></div>;

const router = createBrowserRouter([
  // Public Routes
  {
    path: '/login',
    element: <LoginView />,
  },
  {
    path: '/unauthorized',
    element: <UnauthorizedView />,
  },

  // Gatekeeping Route: Forced Password Reset
  {
    element: <ForcePasswordGuard />,
    children: [
      { path: '/change-password', element: <ChangePasswordView /> }
    ]
  },

  // Protected Core Layout Dashboard Routes
  {
    element: <ProtectedRoute />, // Validates active login session globally
    children: [
      {
        element: <ProtectedRoute allowedRoles={['ROLE_ADMIN', 'ROLE_COACH']} />, // RBAC specific scope
        children: [
          {
            path: '/dashboard',
            element: (
              <AdminDashboardLayout>
                <PlayersRoster />
              </AdminDashboardLayout>
            ),
          },
        ],
      },
      // Fallback route inside authentication window
      { path: '*', element: <Navigate to="/dashboard" replace /> }
    ],
  },
  
  // Base root landing handler
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;