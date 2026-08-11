import { AuthForm } from "@/components/auth/AuthForm";

export const metadata = { title: "Create account — Kdroid" };

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
