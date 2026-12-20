import { SiGithub } from "react-icons/si";
import { FcGoogle } from "react-icons/fc";
import { Button } from "@/components/ui/button";

type SocialLoginProps = {
  provider: "google" | "github";
};

export default function SocialLogin({ provider }: SocialLoginProps) {
  const isGoogle = provider === "google";

  return (
    <Button
      variant="outline"
      className="h-12 w-full gap-3 rounded-xl border-slate-200"
    >
      {isGoogle ? (
        <FcGoogle className="text-lg text-[#4285F4]" />
      ) : (
        <SiGithub className="text-lg text-black" />
      )}
      Continue with {isGoogle ? "Google" : "GitHub"}
    </Button>
  );
}
