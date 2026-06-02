import AuthLayout from "../components/auth/AuthLayout";
import RegisterForm from "../components/auth/RegisterForm";

function Register() {
  return (
    <AuthLayout
      title="Daftar gratis"
      subtitle="Mulai bangun kebiasaan finansial sehat."
    >
      <RegisterForm />
    </AuthLayout>
  );
}

export default Register;