import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/client';
import { useAuth } from '../contexts/AuthContext';

function DonorDashboardPage() {
  const { user, logout } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  async function loadRequests() {
    try {
      setLoading(true);
      const { data } = await api.get('/requests/donor');
      setRequests(data.requests || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load donor requests');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRequests();
  }, []);

  async function updateStatus(id, status) {
    try {
      setUpdatingId(id);
      await api.patch(`/requests/donor/${id}/status`, { status });
      toast.success(`Request ${status.toLowerCase()}`);
      loadRequests();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update request status');
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="page-shell">
      <div className="panel panel-main">
        <h1 className="panel-title">Donor Dashboard</h1>
        <p className="panel-subtitle">Accept or reject user requests as {user?.name}</p>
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
                  <th>Blood Group</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((item) => (
                  <tr key={item.id}>
                    <td>#{item.id}</td>
                    <td>{item.requester?.name || '-'}</td>
                    <td>{item.bloodGroup || '-'}</td>
                    <td>{item.message || '-'}</td>
                    <td><span className={`status-pill status-${item.status?.toLowerCase()}`}>{item.status}</span></td>
                    <td>
                      {item.status === 'PENDING' ? (
                        <div className="inline-actions">
                          <button className="btn btn-accept" type="button" disabled={updatingId === item.id} onClick={() => updateStatus(item.id, 'ACCEPTED')}>Accept</button>
                          <button className="btn btn-reject" type="button" disabled={updatingId === item.id} onClick={() => updateStatus(item.id, 'REJECTED')}>Reject</button>
                        </div>
                      ) : '-'}
                    </td>
                  </tr>
                ))}
                {!requests.length && (
                  <tr>
                    <td colSpan={6} className="muted centered">No requests for you</td>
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

export default DonorDashboardPage;
