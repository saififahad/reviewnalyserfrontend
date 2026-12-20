import { Card, CardContent } from "@/components/ui/card";
import { User, Mail, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SocialLogin from "../SocialLogin";
import Link from "next/link";

export default function SignupPage() {
  return (
    <Card className="w-full max-w-130 rounded-[28px] border-violet-100 shadow-xl">
      <CardContent className="p-7 sm:p-10">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#111238]">Create Account</h1>
          <p className="mt-3 text-slate-500">
            Get started with AI Review Analyzer
          </p>
        </div>
        <div className="mt-8 grid grid-cols-2 rounded-xl border border-violet-200 p-1">
          <Button variant="ghost">
            <Link href="/login">Login</Link>
          </Button>
          <Button className="bg-violet-600 text-white">Sign Up</Button>
        </div>
        <div className="mt-7 space-y-3">
          <SocialLogin provider="google" />
          <SocialLogin provider="github" />
        </div>
        <div className="my-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-sm text-slate-400">or</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="inline-block text-sm font-semibold">
              Full Name
            </label>
            <div className="relative">
              <User
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />
              <Input placeholder="Enter your name" className="h-12 pl-12" />
            </div>
          </div>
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
          <div className="space-y-2">
            <label className="inline-block text-sm font-semibold">
              Password
            </label>
            <div className="relative">
              <LockKeyhole
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />
              <Input
                type="password"
                placeholder="Create a password"
                className="h-12 pl-12"
              />
            </div>
          </div>
        </div>
        <Button className="mt-7 h-12 w-full bg-violet-600 hover:bg-violet-700">
          Create Account
        </Button>
        <p className="mt-7 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-violet-600">
            Log in
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
