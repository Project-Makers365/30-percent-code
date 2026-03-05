import RoleLoginPage from '../../components/RoleLoginPage';

function DonorLoginPage() {
  return (
    <RoleLoginPage
      role="DONOR"
      title="Donor Login"
      description="Donor portal to accept or reject user requests."
      dashboardPath="/donor/dashboard"
      backTo={{ path: '/admin/login', label: 'Admin Login' }}
    />
  );
}

export default DonorLoginPage;
