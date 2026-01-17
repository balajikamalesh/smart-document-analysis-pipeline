import { SignIn } from "@clerk/nextjs";

const SignInPage = () => {
  return (
    <div className="h-screen flex items-center justify-center">
    <SignIn
      forceRedirectUrl="/dashboard"
      appearance={{
        elements: {
          rootBox: "mx-auto",
          card: "shadow-none border-0",
          headerTitle: "text-2xl font-bold",
        },
      }}
    />
    </div>
  );
};

export default SignInPage;
