import AuthLayout from "../components/auth/AuthLayout";
import LoginForm from "../components/auth/LoginForm";

function Login() {
  return (
    <AuthLayout
      title="Masuk ke akun"
      subtitle="Lanjutkan perjalanan finansialmu."
    >
      <LoginForm />
    </AuthLayout>
  );
}

export default Login;