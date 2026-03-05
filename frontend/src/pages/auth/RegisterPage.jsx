import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import MapPicker from '../../components/MapPicker';
import { FaCheckCircle, FaCrosshairs, FaEye, FaEyeSlash, FaMapMarkedAlt, FaUserPlus } from 'react-icons/fa';

const roles = ['USER', 'DONOR'];
const groups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const roleDetails = {
  USER: {
    label: 'Recipient User',
    required: ['Name', 'Email', 'Password', 'Phone', 'Blood Group', 'Address'],
    access: ['Search donors', 'Create plasma requests', 'Track request status', 'View request history'],
  },
  DONOR: {
    label: 'Donor',
    required: ['Name', 'Email', 'Password', 'Phone', 'Blood Group', 'Address'],
    access: ['Toggle availability', 'Accept or reject requests', 'Track donation history', 'View matched recipients'],
  },
};

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [locationMode, setLocationMode] = useState('current');
  const [geoLoading, setGeoLoading] = useState(false);
  const [addressLoading, setAddressLoading] = useState(false);
  const [geoError, setGeoError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: 'USER',
    bloodGroup: 'A+',
    address: '',
    latitude: 17.385,
    longitude: 78.4867,
  });

  const needsBlood = useMemo(() => ['USER', 'DONOR'].includes(form.role), [form.role]);
  const activeRole = roleDetails[form.role];
  const insecureOriginBlocksGeolocation = useMemo(() => {
    const hostname = window.location.hostname;
    const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1';
    return !window.isSecureContext && !isLocalhost;
  }, []);
  const secureOriginHintUrl = useMemo(
    () => `${window.location.protocol}//localhost:${window.location.port || '3000'}${window.location.pathname}`,
    [],
  );

  function updateLocation({ lat, lng }) {
    setForm((prev) => ({ ...prev, latitude: lat, longitude: lng }));
  }

  async function reverseGeocodeAndFillAddress(lat, lng) {
    setAddressLoading(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}`,
        { headers: { Accept: 'application/json' } },
      );

      if (!response.ok) {
        throw new Error('Reverse geocoding failed');
      }

      const data = await response.json();
      const resolvedAddress = data.display_name || '';
      if (resolvedAddress) {
        setForm((prev) => ({ ...prev, address: resolvedAddress }));
      }
    } catch {
      setGeoError('Location detected, but address lookup failed. You can enter address manually.');
      toast.error('Address lookup failed for selected location');
    } finally {
      setAddressLoading(false);
    }
  }

  function fetchCurrentLocation() {
    if (insecureOriginBlocksGeolocation) {
      setGeoError(`Current browser origin is not secure for geolocation. Open ${secureOriginHintUrl} or use HTTPS.`);
      toast.error('Use localhost or HTTPS for current location');
      return;
    }

    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by this browser.');
      return;
    }

    setGeoError('');
    setGeoLoading(true);
    setLocationMode('current');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        updateLocation({ lat, lng });
        reverseGeocodeAndFillAddress(lat, lng).finally(() => {
          toast.success('Current location updated');
          setGeoLoading(false);
        });
      },
      (positionError) => {
        setGeoLoading(false);
        const message = positionError.message || 'Unable to fetch your location.';
        setGeoError(message);
        toast.error(message);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  }

  async function handleManualMapSelect(lat, lng) {
    setLocationMode('manual');
    setGeoError('');
    updateLocation({ lat, lng });
    await reverseGeocodeAndFillAddress(lat, lng);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const registeredUser = await register({
        ...form,
        bloodGroup: needsBlood ? form.bloodGroup : null,
      });
      toast.success(`Registration successful for ${registeredUser?.name || form.name || 'User'}`);
      navigate('/dashboard');
    } catch (err) {
      if (err.code === 'ECONNABORTED') {
        const message = 'Server timeout. Please check backend and try again.';
        setError(message);
        toast.error(message);
      } else {
        const message = err.response?.data?.message || 'Registration failed';
        setError(message);
        toast.error(message);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page-shell">
      <div className="register-grid">
        <form onSubmit={handleSubmit} className="panel panel-main">
          <h1 className="panel-title"><FaUserPlus /> Create Plasma Connect account</h1>
          <p className="panel-subtitle">Register once. Login with your email and password to access your role dashboard.</p>
          {error && <p className="alert-error">{error}</p>}

          <div className="form-grid-two">
            <input className="field" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <input className="field" placeholder="Email Address" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />

            <div className="password-field">
              <input className="field" placeholder="Password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
              <button type="button" className="password-toggle" onClick={() => setShowPassword((prev) => !prev)} aria-label="Toggle password visibility">
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <input className="field" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />

            <select className="field" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              {roles.map((role) => <option key={role}>{role}</option>)}
            </select>

            {needsBlood && (
              <select className="field" value={form.bloodGroup} onChange={(e) => setForm({ ...form, bloodGroup: e.target.value })}>
                {groups.map((group) => <option key={group}>{group}</option>)}
              </select>
            )}

            <div className="span-2">
              <label className="label">Address</label>
              <div className="address-wrap">
                <input
                  className="field"
                  placeholder="Address"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  required
                />
                {(geoLoading || addressLoading) && (
                  <span className="field-hint">Updating...</span>
                )}
              </div>
            </div>

            <div className="location-panel span-2">
              <p className="location-title">Location</p>
              <div className="location-actions">
                <button
                  type="button"
                  onClick={fetchCurrentLocation}
                  disabled={geoLoading || addressLoading || insecureOriginBlocksGeolocation}
                  className={`btn btn-secondary ${locationMode === 'current' ? 'is-active' : ''}`}
                >
                  <FaCrosshairs />
                  {(geoLoading || addressLoading) ? 'Detecting Location...' : 'Use Current Location'}
                </button>
                <button
                  type="button"
                  onClick={() => setLocationMode('manual')}
                  disabled={geoLoading || addressLoading}
                  className={`btn btn-secondary ${locationMode === 'manual' ? 'is-active' : ''}`}
                >
                  <FaMapMarkedAlt />
                  Manual Location
                </button>
              </div>

              {geoError && <p className="error-inline">{geoError}</p>}
              {insecureOriginBlocksGeolocation && (
                <p className="warning-inline">
                  Geolocation needs a secure origin. Open <a href={secureOriginHintUrl}>localhost over HTTP</a> or use HTTPS.
                </p>
              )}
            </div>
          </div>

          <div className="map-panel">
            <p className="map-title"><FaMapMarkedAlt /> Pick your location</p>
            <MapPicker
              latitude={form.latitude}
              longitude={form.longitude}
              isInteractive={locationMode === 'manual'}
              onSelect={({ lat, lng }) => handleManualMapSelect(lat, lng)}
            />
            <p className="muted small">
              {locationMode === 'manual'
                ? 'Manual mode enabled: click or drag on map to update address.'
                : 'Current location mode: click "Use Current Location" to sync map and address.'}
            </p>
            <p className="muted small">Selected: {Number(form.latitude).toFixed(4)}, {Number(form.longitude).toFixed(4)}</p>
          </div>

          <button
            className="btn btn-primary btn-block"
            type="submit"
            disabled={submitting}
          >
            {submitting ? 'Registering...' : 'Register'}
          </button>
          <p className="muted centered">
            Already registered? <Link className="text-link" to="/user/login">User Login</Link> or <Link className="text-link" to="/donor/login">Donor Login</Link>
          </p>
        </form>

        <aside className="panel panel-side">
          <h2 className="panel-title panel-title-small">Role Requirements</h2>
          <p className="muted">Selected role: <span className="accent-text">{activeRole.label}</span></p>

          <div>
            <p className="section-caption">Required During Register</p>
            <ul className="feature-list">
              {activeRole.required.map((item) => (
                <li key={item}><FaCheckCircle /> {item}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="section-caption">Access After Login</p>
            <ul className="feature-list">
              {activeRole.access.map((item) => (
                <li key={item}><FaCheckCircle /> {item}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default RegisterPage;
