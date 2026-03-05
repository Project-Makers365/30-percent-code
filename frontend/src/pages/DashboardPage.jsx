import { useAuth } from '../contexts/AuthContext';

function DashboardPage() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="page-shell">
      <div className="dashboard-wrap">
        <div className="panel panel-main">
          <h1 className="panel-title">Dashboard</h1>
          <p className="panel-subtitle">Welcome back, {user.name}</p>

          <div className="stats-grid">
            <div className="stat-card">
              <p className="stat-label">Role</p>
              <p className="stat-value">{user.role}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Email</p>
              <p className="stat-value">{user.email}</p>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
