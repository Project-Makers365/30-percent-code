import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/client';
import { useAuth } from '../contexts/AuthContext';

function UserDashboardPage() {
  const { user, logout } = useAuth();
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [form, setForm] = useState({ donorId: '', bloodGroup: user?.bloodGroup || 'A+', message: '' });
  const [submitting, setSubmitting] = useState(false);

  async function loadData() {
    try {
      const [donorRes, requestRes] = await Promise.all([
        api.get('/requests/user/donors'),
        api.get('/requests/user'),
      ]);
      const donorList = donorRes.data.donors || [];
      setDonors(donorList);
      setRequests(requestRes.data.requests || []);
      if (!form.donorId && donorList.length) {
        setForm((prev) => ({ ...prev, donorId: String(donorList[0].id) }));
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load user data');
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function sendRequest(event) {
    event.preventDefault();
    if (!form.donorId) {
      toast.error('Please select a donor');
      return;
    }

    try {
      setSubmitting(true);
      await api.post('/requests/user', {
        donorId: Number(form.donorId),
        bloodGroup: form.bloodGroup,
        message: form.message,
      });
      toast.success('Request sent to donor');
      setForm((prev) => ({ ...prev, message: '' }));
      loadData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send request');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page-shell">
      <div className="panel panel-main">
        <h1 className="panel-title">User Dashboard</h1>
        <p className="panel-subtitle">Send request to donor as {user?.name}</p>

        <form className="request-form" onSubmit={sendRequest}>
          <select
            className="field"
            value={form.donorId}
            onChange={(e) => setForm((prev) => ({ ...prev, donorId: e.target.value }))}
          >
            {!donors.length && <option value="">No donors available</option>}
            {donors.map((donor) => (
              <option key={donor.id} value={donor.id}>{donor.name} ({donor.bloodGroup || 'N/A'})</option>
            ))}
          </select>

          <select
            className="field"
            value={form.bloodGroup}
            onChange={(e) => setForm((prev) => ({ ...prev, bloodGroup: e.target.value }))}
          >
            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((group) => (
              <option key={group} value={group}>{group}</option>
            ))}
          </select>

          <input
            className="field"
            placeholder="Message (optional)"
            value={form.message}
            onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          />

          <button className="btn btn-primary" type="submit" disabled={submitting || !donors.length}>
            {submitting ? 'Sending...' : 'Send Request'}
          </button>
          <button className="btn btn-secondary" type="button" onClick={loadData}>Refresh</button>
          <button className="btn btn-secondary" type="button" onClick={logout}>Logout</button>
        </form>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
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
                  <td>{item.donor?.name || '-'}</td>
                  <td>{item.bloodGroup || '-'}</td>
                  <td><span className={`status-pill status-${item.status?.toLowerCase()}`}>{item.status}</span></td>
                  <td>{item.message || '-'}</td>
                </tr>
              ))}
              {!requests.length && (
                <tr>
                  <td colSpan={5} className="muted centered">No requests yet</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default UserDashboardPage;
