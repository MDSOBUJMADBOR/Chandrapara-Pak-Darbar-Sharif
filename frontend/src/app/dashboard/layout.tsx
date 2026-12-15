"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardNavbar from "@/components/DashboardNavbar";
import { authClient } from "@/lib/auth-client";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Handle unauthenticated state - redirect to login
  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/login");
    }
  }, [session, isPending, router]);

  return (
    <div className="min-h-screen print:min-h-0 bg-gray-50/80 print:bg-white flex flex-col lg:flex-row print:block font-sans">
      {/* 1. Desktop Fixed/Sticky Sidebar */}
      <div className="hidden lg:block print:hidden h-screen sticky top-0 flex-shrink-0 z-40">
        <DashboardSidebar />
      </div>

      {/* 2. Mobile Slide-in Drawer with Backdrop */}
      <div
        className={`fixed inset-0 z-50 lg:hidden print:hidden transition-all duration-300 ${
          isMobileSidebarOpen
            ? "visible pointer-events-auto"
            : "invisible pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setIsMobileSidebarOpen(false)}
          className={`fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300 ${
            isMobileSidebarOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer */}
        <div
          className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out ${
            isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <DashboardSidebar onClose={() => setIsMobileSidebarOpen(false)} />
        </div>
      </div>

      {/* 3. Main Body Content Container with DashboardNavbar */}
      <div className="flex-1 flex flex-col min-w-0 print:block">
        <DashboardNavbar onToggleSidebar={() => setIsMobileSidebarOpen((prev) => !prev)} />

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 print:p-0 overflow-y-auto print:overflow-visible relative">
          {isPending && (
            <div className="absolute inset-0 z-20 bg-white/80 backdrop-blur-xs flex flex-col items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-[#073624] mb-3" />
              <p className="text-sm font-semibold text-[#073624]">ড্যাশবোর্ড লোড হচ্ছে...</p>
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
