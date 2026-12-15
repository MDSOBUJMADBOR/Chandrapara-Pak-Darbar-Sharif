"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Menu,
  Home,
  User,
  LogOut,
  ChevronDown,
  ShieldCheck,
  Bell,
} from "lucide-react";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";

interface DashboardNavbarProps {
  onToggleSidebar?: () => void;
}

export default function DashboardNavbar({ onToggleSidebar }: DashboardNavbarProps) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const user = session?.user;
  const userRole = (user as { role?: string } | undefined)?.role || "user";

  const roleLabel =
    userRole === "admin"
      ? "অ্যাডমিন"
      : userRole === "groupleader"
      ? "গ্রুপ লিডার"
      : userRole === "assistantgroupleader"
      ? "সহকারী গ্রুপ লিডার"
      : "সাধারণ সদস্য";

  // Handle Logout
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

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full bg-white border-b border-gray-200/90 shadow-xs print:hidden">
      <div className="px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-4">
        {/* Left Side: Mobile Menu Button & Brand/Page Title */}
        <div className="flex items-center gap-3">
          {/* Mobile Sidebar Hamburger Toggle */}
          <button
            type="button"
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-lg text-gray-700 hover:text-[#073624] hover:bg-emerald-50 transition-colors focus:outline-none"
            aria-label="মেনু খুলুন"
          >
            <Menu className="w-5.5 h-5.5" />
          </button>

          {/* Title / Breadcrumb */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-bold text-[#073624] tracking-tight">
                ড্যাশবোর্ড প্যানেল
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                <ShieldCheck className="w-3 h-3 text-emerald-700" />
                {roleLabel}
              </span>
            </div>
            <span className="text-[11px] text-gray-500 hidden sm:block">
              চন্দ্রপাড়া পাক দরবার শরীফ
            </span>
          </div>
        </div>

        {/* Right Side: Quick Actions & User Profile */}
        <div className="flex items-center gap-2 sm:gap-3.5">
          {/* Return to Main Website Link */}
          <Link
            href="/"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#073624] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 transition-all duration-150 active:scale-95"
            title="মূল ওয়েবসাইটে ফিরে যান"
          >
            <Home className="w-3.5 h-3.5" />
            <span>মূল ওয়েবসাইট</span>
          </Link>

          {/* Notifications Placeholder Icon */}
          <div className="hidden xs:flex w-8 h-8 rounded-full items-center justify-center text-gray-500 hover:text-[#073624] hover:bg-emerald-50 transition-colors cursor-pointer relative">
            <Bell className="w-4.5 h-4.5" />
            <span className="w-2 h-2 rounded-full bg-[#e5b144] absolute top-1.5 right-1.5 ring-2 ring-white" />
          </div>

          {/* Divider */}
          <div className="h-6 w-px bg-gray-200 hidden sm:block" />

          {/* User Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              className="flex items-center gap-2 sm:gap-2.5 p-1 sm:pl-1.5 sm:pr-2.5 rounded-full hover:bg-emerald-50/80 border border-transparent hover:border-emerald-200 transition-all cursor-pointer focus:outline-none"
              aria-expanded={isDropdownOpen}
              aria-label="ইউজার মেনু"
            >
              {user?.image ? (
                <Image
                  src={user.image}
                  alt={user.name || "User"}
                  width={34}
                  height={34}
                  className="w-8 h-8 rounded-full object-cover border border-[#e5b144]/60 shadow-xs"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-[#073624] text-[#e5b144] flex items-center justify-center font-bold text-xs shadow-xs border border-[#e5b144]/40">
                  {user?.name?.charAt(0) || "U"}
                </div>
              )}
              <div className="hidden md:flex flex-col text-left">
                <span className="text-xs font-bold text-[#073624] max-w-[120px] truncate leading-tight">
                  {user?.name || "ইউজার"}
                </span>
                <span className="text-[10px] text-gray-500 leading-none">
                  {roleLabel}
                </span>
              </div>
              <ChevronDown
                className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-200 ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu Popup */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 sm:w-60 bg-white rounded-xl shadow-xl shadow-emerald-950/10 border border-emerald-900/10 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                {/* Header Info */}
                <div className="px-4 py-2.5 border-b border-gray-100 bg-emerald-50/40">
                  <p className="text-xs font-bold text-[#073624] truncate">
                    {user?.name || "ইউজার"}
                  </p>
                  <p className="text-[11px] text-gray-500 truncate" title={user?.email}>
                    {user?.email}
                  </p>
                </div>

                {/* Dropdown Links */}
                <div className="py-1">
                  <Link
                    href="/profile"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-gray-700 hover:text-[#073624] hover:bg-emerald-50 transition-colors"
                  >
                    <User className="w-4 h-4 text-gray-500" />
                    <span>আমার প্রোফাইল</span>
                  </Link>

                  <Link
                    href="/"
                    onClick={() => setIsDropdownOpen(false)}
                    className="sm:hidden flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-gray-700 hover:text-[#073624] hover:bg-emerald-50 transition-colors"
                  >
                    <Home className="w-4 h-4 text-gray-500" />
                    <span>মূল ওয়েবসাইট</span>
                  </Link>
                </div>

                {/* Logout Button */}
                <div className="border-t border-gray-100 pt-1 mt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsDropdownOpen(false);
                      handleSignOut();
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors text-left cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-red-600" />
                    <span>লগআউট করুন</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

