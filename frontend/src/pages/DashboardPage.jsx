import { useAuth } from '../contexts/AuthContext';

function DashboardPage() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
      <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
      <p className="mt-2 text-slate-600">Welcome, {user.name}</p>
      <p className="text-sm text-slate-500">Role: {user.role}</p>
      <button
        type="button"
        className="mt-4 rounded-md bg-brand-600 px-4 py-2 font-medium text-white hover:bg-brand-700"
        onClick={logout}
      >
        Logout
      </button>
    </div>
  );
}

export default DashboardPage;
