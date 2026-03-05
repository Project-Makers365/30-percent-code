import RoleLoginPage from '../../components/RoleLoginPage';

function UserLoginPage() {
  return (
    <RoleLoginPage
      role="USER"
      title="User Login"
      description="User portal to send plasma requests to available donors."
      dashboardPath="/user/dashboard"
      backTo={{ path: '/donor/login', label: 'Donor Login' }}
      secondaryInfo="New user or donor? Register from the link below."
    />
  );
}

export default UserLoginPage;
