import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaEye, FaEyeSlash, FaSignInAlt } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';

function RoleLoginPage({
  role,
  title,
  description,
  backTo,
  dashboardPath,
  secondaryInfo,
}) {
  const { loginAsRole } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      await loginAsRole(form.email.trim(), form.password, role);
      toast.success(`Welcome ${role}`);
      navigate(dashboardPath);
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Login failed';
      setError(message);
      toast.error(message);
    }
  }

  return (
    <div className="page-shell">
      <div className="dashboard-wrap">
        <form onSubmit={handleSubmit} className="panel panel-main">
          <h1 className="panel-title"><FaSignInAlt /> {title}</h1>
          <p className="panel-subtitle">{description}</p>
          {error && <p className="alert-error">{error}</p>}

          <input
            className="field"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            required
          />

          <div className="password-field">
            <input
              className="field"
              placeholder="Password"
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <button className="btn btn-primary btn-block" type="submit">Login</button>

          {backTo && (
            <p className="muted centered">Need another role? <Link className="text-link" to={backTo.path}>{backTo.label}</Link></p>
          )}

          {secondaryInfo && (
            <p className="muted centered">
              {secondaryInfo} <Link className="text-link" to="/register">Register here</Link>
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default RoleLoginPage;
