import { SignInForm } from "@/components/sign-in-form";
import { SectionCard } from "@/components/ui/section-card";

export default function SignInPage() {
  return (
    <div className="mx-auto max-w-xl">
      <SectionCard title="Sign in" eyebrow="Secure session">
        <SignInForm />
      </SectionCard>
    </div>
  );
}