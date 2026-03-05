import { Link } from 'react-router-dom';
import { FaArrowLeft, FaExclamationTriangle } from 'react-icons/fa';

function NotFoundPage() {
  return (
    <div className="page-shell">
      <div className="notfound-wrap">
        <div className="panel panel-main centered">
          <p className="notfound-icon">
            <FaExclamationTriangle />
          </p>
          <h1 className="panel-title">404 - Page Not Found</h1>
          <p className="panel-subtitle">The page you are looking for does not exist or may have been moved.</p>
          <Link className="btn btn-primary" to="/dashboard">
            <FaArrowLeft />
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
