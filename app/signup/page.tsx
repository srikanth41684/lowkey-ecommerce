import { createPageMetadata } from "@/lib/metadata";
import AuthForm from "@/components/AuthForm/AuthForm";

export const metadata = createPageMetadata(
  "Create an Account",
  "Create a LOWKEY account to save your bag and manage your demo orders.",
  { noIndex: true },
);

export default function SignUpPage() {
  return <AuthForm mode="sign-up" />;
}
