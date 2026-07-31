"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("admin@muhammadhaider.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      toast.error("Invalid credentials");
      return;
    }
    window.location.assign("/admin");
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#050505] px-4 text-white">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0d0d0d] p-8"
      >
        <p className="font-display text-4xl">MH</p>
        <h1 className="mt-2 font-display text-3xl">Admin Login</h1>
        <p className="mt-2 text-sm text-white/50">Studio console access</p>
        <div className="mt-8 space-y-4">
          <div>
            <Label className="text-white/50">Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-white/10 bg-black text-white"
              required
            />
          </div>
          <div>
            <Label className="text-white/50">Password</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-white/10 bg-black text-white"
              required
            />
          </div>
          <Button type="submit" variant="gold" className="w-full" disabled={loading}>
            {loading ? "Signing in…" : "Enter Studio"}
          </Button>
        </div>
      </form>
    </div>
  );
}
