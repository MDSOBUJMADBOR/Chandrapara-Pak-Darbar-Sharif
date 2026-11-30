"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Loader2 } from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending) {
      if (!session?.user) {
        router.replace("/login");
        return;
      }

      const role = (session.user as typeof session.user & { role?: string })?.role;
      if (role === "admin") {
        router.replace("/dashboard/admin/overview");
      } else if (role === "groupleader" || role === "assistantgroupleader") {
        router.replace("/dashboard/groupleader/overview");
      } else {
        router.replace("/dashboard/user/overview");
      }
    }
  }, [session, isPending, router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-emerald-50/30">
      <Loader2 className="w-8 h-8 animate-spin text-[#073a27] mb-3" />
      <p className="text-sm font-medium text-gray-600">ড্যাশবোর্ডে প্রবেশ করা হচ্ছে...</p>
    </div>
  );
}

