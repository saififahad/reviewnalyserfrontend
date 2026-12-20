import { Card, CardContent } from "@/components/ui/card";
import { Mail, LockKeyhole, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SocialLogin from "../SocialLogin";
import Link from "next/link";

export default function LoginPage() {
  return (
    <Card className="w-full max-w-130 rounded-[28px] border-violet-100 shadow-xl">
      <CardContent className="p-7 sm:p-10">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#111238]">Welcome Back</h1>
          <p className="mt-3 text-slate-500">
            Log in to your AI Review Analyzer account
          </p>
        </div>
        {/* Login / Signup Navigation */}
        <div className="mt-8 grid grid-cols-2 rounded-xl border border-violet-200 p-1">
          <Button className="bg-violet-600 text-white">Login</Button>
          <Button variant="ghost">
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
        {/* OAuth */}
        <div className="mt-7 space-y-3">
          <SocialLogin provider="google" />
          <SocialLogin provider="github" />
        </div>
        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-sm text-slate-400">or</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>
        {/* Email */}
        <div className="space-y-2">
          <label className="inline-block text-sm font-semibold">
            Email Address
          </label>
          <div className="relative">
            <Mail
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={20}
            />
            <Input
              type="email"
              placeholder="Enter your email"
              className="h-12 pl-12"
            />
          </div>
        </div>
        {/* Password */}
        <div className="mt-5 space-y-2">
          <div className="flex justify-between">
            <label className="text-sm font-semibold">Password</label>

            <Link
              href="/forgot-password"
              className="text-sm font-medium text-violet-600"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <LockKeyhole
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={20}
            />
            <Input
              type="password"
              placeholder="Enter your password"
              className="h-12 pl-12 pr-12"
            />
            <Eye
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={20}
            />
          </div>
        </div>
        <Button className="mt-7 h-12 w-full bg-violet-600 hover:bg-violet-700">
          Log In
        </Button>
        <p className="mt-7 text-center text-sm text-slate-500">
          Don't have an account?{" "}
          <Link href="/signup" className="font-semibold text-violet-600">
            Sign up
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
