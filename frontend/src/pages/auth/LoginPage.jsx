import { Link } from 'react-router-dom';
import { FaArrowRight, FaHospitalUser, FaUserShield, FaUser } from 'react-icons/fa';

const portals = [
  {
    title: 'Admin Login',
    description: 'View all requests across users and donors.',
    path: '/admin/login',
    icon: FaUserShield,
  },
  {
    title: 'User Login',
    description: 'Send request to available donors.',
    path: '/user/login',
    icon: FaUser,
  },
  {
    title: 'Donor Login',
    description: 'Accept or reject incoming requests.',
    path: '/donor/login',
    icon: FaHospitalUser,
  },
];

function LoginPage() {
  return (
    <div className="page-shell">
      <div className="dashboard-wrap">
        <div className="panel panel-main">
          <h1 className="panel-title">Plasma Connect Portals</h1>
          <p className="panel-subtitle">Choose your role-specific login page.</p>

          <div className="portal-grid">
            {portals.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.path} to={item.path} className="portal-card">
                  <p className="portal-icon"><Icon /></p>
                  <p className="portal-title">{item.title}</p>
                  <p className="portal-description">{item.description}</p>
                  <span className="portal-link">Open <FaArrowRight /></span>
                </Link>
              );
            })}
          </div>

          <p className="muted centered">
            New here? <Link className="text-link" to="/register">Register as User or Donor</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
