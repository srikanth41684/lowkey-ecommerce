import { createPageMetadata } from "@/lib/metadata";
import AuthForm from "@/components/AuthForm/AuthForm";

export const metadata = createPageMetadata(
  "Sign In",
  "Sign in to your LOWKEY account to view orders and manage your skincare essentials.",
  { noIndex: true },
);

export default function SignInPage() {
  return <AuthForm mode="sign-in" />;
}
