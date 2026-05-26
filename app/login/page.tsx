import LoginForm from "../components/login/LoginForm";

export default function LoginPage() {
  return (
    <div className="fixed inset-0 z-[60] bg-gray-50 flex items-center justify-center p-6 overflow-auto">
      <LoginForm />
    </div>
  );
}