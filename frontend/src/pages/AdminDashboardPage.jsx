import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/client';
import { useAuth } from '../contexts/AuthContext';

function AdminDashboardPage() {
  const { user, logout } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadRequests() {
    try {
      setLoading(true);
      const { data } = await api.get('/requests/admin');
      setRequests(data.requests || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load requests');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRequests();
  }, []);

  return (
    <div className="page-shell">
      <div className="panel panel-main">
        <h1 className="panel-title">Admin Dashboard</h1>
        <p className="panel-subtitle">Viewing all donor requests as {user?.name}</p>
        <div className="table-actions">
          <button className="btn btn-secondary" type="button" onClick={loadRequests}>Refresh</button>
          <button className="btn btn-primary" type="button" onClick={logout}>Logout</button>
        </div>

        {loading ? <p className="muted">Loading requests...</p> : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Donor</th>
                  <th>Blood Group</th>
                  <th>Status</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((item) => (
                  <tr key={item.id}>
                    <td>#{item.id}</td>
                    <td>{item.requester?.name || '-'}</td>
                    <td>{item.donor?.name || '-'}</td>
                    <td>{item.bloodGroup || '-'}</td>
                    <td><span className={`status-pill status-${item.status?.toLowerCase()}`}>{item.status}</span></td>
                    <td>{item.message || '-'}</td>
                  </tr>
                ))}
                {!requests.length && (
                  <tr>
                    <td colSpan={6} className="muted centered">No requests found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboardPage;
