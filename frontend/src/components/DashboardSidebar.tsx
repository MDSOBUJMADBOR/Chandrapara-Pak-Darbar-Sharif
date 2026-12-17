"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  UserPlus,
  MessageSquareQuote,
  User,
  Home,
  LogOut,
  ShieldCheck,
  X,
  FileText,
  ClipboardList,
  Wrench,
} from "lucide-react";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";

interface DashboardSidebarProps {
  onClose?: () => void;
}

export default function DashboardSidebar({ onClose }: DashboardSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const user = session?.user;
  const role = (user as typeof user & { role?: string })?.role || "user";

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
      toast.success("সফলভাবে লগআউট হয়েছে");
      router.push("/login");
      router.refresh();
    } catch (err) {
      console.error("Sign out error:", err);
      toast.error("লগআউট করতে সমস্যা হয়েছে");
    }
  };

  // Role-specific navigation items
  const adminLinks = [
    {
      title: "ওভারভিউ",
      href: "/dashboard/admin/overview",
      icon: LayoutDashboard,
    },
    {
      title: "সকল আনসার",
      href: "/dashboard/admin/allanser",
      icon: Users,
    },
    {
      title: "সকল ইউজার",
      href: "/dashboard/admin/alluser",
      icon: UserCheck,
    },
    {
      title: "ক্যাম্প মিটিং ফরম",
      href: "/dashboard/admin/campmeeting",
      icon: FileText,
    },
    {
      title: "আনসার বিদায়ের তালিকা",
      href: "/dashboard/admin/ansarbiday",
      icon: ClipboardList,
    },
    {
      title: "ক্যাম্প সরঞ্জাম তালিকা",
      href: "/dashboard/admin/campitems",
      icon: Wrench,
    },
  ];

  const groupLeaderLinks = [
    {
      title: "ওভারভিউ",
      href: "/dashboard/groupleader/overview",
      icon: LayoutDashboard,
    },
    {
      title: "আনসার যোগ করুন",
      href: "/dashboard/groupleader/addanser",
      icon: UserPlus,
    },
    {
      title: "আনসার ব্যবস্থাপনা",
      href: "/dashboard/groupleader/manageanser",
      icon: Users,
    },
  ];

  const userLinks = [
    {
      title: "ওভারভিউ",
      href: "/dashboard/user/overview",
      icon: LayoutDashboard,
    },
    {
      title: "আমার মতামত ও রিভিউ",
      href: "/dashboard/user/review",
      icon: MessageSquareQuote,
    },
  ];

  const currentNavLinks =
    role === "admin"
      ? adminLinks
      : role === "groupleader" || role === "assistantgroupleader"
      ? groupLeaderLinks
      : userLinks;

  const roleLabel =
    role === "admin"
      ? "অ্যাডমিন"
      : role === "groupleader"
      ? "গ্রুপ লিডার"
      : role === "assistantgroupleader"
      ? "সহকারী গ্রুপ লিডার"
      : "সাধারণ সদস্য";

  return (
    <aside className="w-64 sm:w-72 h-full bg-[#042017] text-gray-200 flex flex-col justify-between border-r border-[#0e4834]/60 shadow-xl select-none">
      {/* Top Section */}
      <div>
        {/* Brand Header */}
        <div className="p-4 sm:p-5 border-b border-[#0d3f2d] flex items-center justify-between bg-gradient-to-r from-[#031b13] to-[#062c20]">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-3 group min-w-0"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2 border-[#e5b144]/60 shadow-sm bg-amber-50 relative group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/img/logo.jpg"
                alt="চন্দ্রপাড়া পাক দরবার শরীফ লোগো"
                width={40}
                height={40}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-white font-bold text-sm tracking-tight truncate leading-tight group-hover:text-[#f5bf53] transition-colors">
                চন্দ্রপাড়া পাক দরবার
              </span>
              <span className="text-[#e5b144] text-[11px] font-semibold tracking-wide truncate">
                ড্যাশবোর্ড প্যানেল
              </span>
            </div>
          </Link>

          {/* Close button for mobile */}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[#073624] transition-colors"
              aria-label="সাইডবার বন্ধ করুন"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* User Info Card */}
        <div className="px-4 py-3.5 mx-3 mt-3.5 rounded-xl bg-[#073323]/80 border border-[#0f4b34]/70 flex items-center gap-3 shadow-inner">
          {user?.image ? (
            <Image
              src={user.image}
              alt={user.name || "User"}
              width={38}
              height={38}
              className="w-9.5 h-9.5 rounded-full object-cover border border-[#e5b144]/50"
            />
          ) : (
            <div className="w-9.5 h-9.5 rounded-full bg-[#094732] text-[#e5b144] flex items-center justify-center font-bold text-sm border border-[#e5b144]/40 shadow-xs">
              {user?.name?.charAt(0) || "U"}
            </div>
          )}
          <div className="flex flex-col min-w-0 flex-1">
            <span className="text-sm font-semibold text-white truncate leading-tight">
              {user?.name || "ইউজার"}
            </span>
            <span className="text-[11px] text-gray-400 truncate" title={user?.email}>
              {user?.email}
            </span>
            <div className="mt-1">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#e5b144]/15 text-[#f5bf53] border border-[#e5b144]/30">
                <ShieldCheck className="w-3 h-3 text-[#e5b144]" />
                {roleLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Menu Links */}
        <div className="p-3 mt-2 space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400/60 px-3 mb-2">
            প্রধান মেন্যু ({roleLabel})
          </p>
          {currentNavLinks.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-[#0d4f36] to-[#073624] text-white shadow-md border-l-4 border-[#e5b144]"
                    : "text-gray-300 hover:text-white hover:bg-[#073827]/70"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4.5 h-4.5 transition-colors ${
                      isActive
                        ? "text-[#f5bf53]"
                        : "text-gray-400 group-hover:text-[#e5b144]"
                    }`}
                  />
                  <span>{item.title}</span>
                </div>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e5b144] shadow-[0_0_8px_#e5b144]" />
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="p-3 border-t border-[#0d3f2d] bg-[#031912]/80 space-y-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400/60 px-3 mb-1">
          অন্যান্য
        </p>

        {/* Profile Link */}
        <Link
          href="/profile"
          onClick={onClose}
          className={`group flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
            pathname === "/profile"
              ? "bg-[#0d4f36] text-white border-l-3 border-[#e5b144]"
              : "text-gray-300 hover:text-white hover:bg-[#073827]/60"
          }`}
        >
          <User className="w-4 h-4 text-gray-400 group-hover:text-[#e5b144]" />
          <span>আমার প্রোফাইল</span>
        </Link>

        {/* Main Website Link */}
        <Link
          href="/"
          onClick={onClose}
          className="group flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-gray-300 hover:text-white hover:bg-[#073827]/60 transition-colors"
        >
          <Home className="w-4 h-4 text-gray-400 group-hover:text-[#e5b144]" />
          <span>মূল ওয়েবসাইট</span>
        </Link>

        {/* Logout Button */}
        <button
          type="button"
          onClick={() => {
            if (onClose) onClose();
            handleSignOut();
          }}
          className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/40 transition-colors text-left cursor-pointer"
        >
          <LogOut className="w-4 h-4 text-red-400" />
          <span>লগআউট করুন</span>
        </button>
      </div>
    </aside>
  );
}
