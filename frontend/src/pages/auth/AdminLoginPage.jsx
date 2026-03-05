import RoleLoginPage from '../../components/RoleLoginPage';

function AdminLoginPage() {
  return (
    <RoleLoginPage
      role="ADMIN"
      title="Admin Login"
      description="Admin portal for viewing all donor-user request activity."
      dashboardPath="/admin/dashboard"
      backTo={{ path: '/user/login', label: 'User Login' }}
    />
  );
}

export default AdminLoginPage;
