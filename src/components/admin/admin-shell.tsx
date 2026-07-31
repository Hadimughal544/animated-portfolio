"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export function AdminShell({
  userName,
  authenticated,
  children,
}: {
  userName?: string | null;
  authenticated: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLogin = pathname === "/admin/login";

  // Middleware already guards /admin/*; this is a client-side safety net.
  useEffect(() => {
    if (!authenticated && !isLogin) {
      window.location.assign("/admin/login");
    }
  }, [authenticated, isLogin]);

  if (isLogin) return <>{children}</>;

  return (
    <div className="dark min-h-dvh bg-[#0a0a0a] text-neutral-200">
      <AdminSidebar userName={userName} />
      <main className="min-h-dvh lg:pl-64">
        <div className="px-4 py-8 sm:px-6 lg:px-10 lg:py-10">{children}</div>
      </main>
    </div>
  );
}
