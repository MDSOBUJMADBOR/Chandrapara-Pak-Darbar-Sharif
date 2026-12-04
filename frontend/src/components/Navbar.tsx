"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LogIn, UserPlus, Menu, X, LogOut, ChevronDown, User, ShieldCheck, Users, LayoutDashboard, FileText } from "lucide-react";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Better Auth Session
  const { data: session } = authClient.useSession();
  const user = session?.user;






  const userRole = (user as { role?: string } | undefined)?.role;
  const dashboardHref =
    userRole === "admin"
      ? "/dashboard/admin/overview"
      : userRole === "groupleader"
        ? "/dashboard/groupleader/overview"
        : "/dashboard/user/overview";


  // Handle Logout
  const handleSignOut = async () => {
    try {
      await authClient.signOut();
      toast.success("সফলভাবে লগআউট হয়েছে");
      console.log("User signed out successfully");
    } catch (err) {
      console.error("Sign out error:", err);
      toast.error("লগআউট করতে সমস্যা হয়েছে");
    }
  };

  // All anchor routes for sections
  const navLinks = [
    { title: "সকল আনসার", href: "/allanser", icon: Users },
    { title: "আনসার আবেদন ফরম", href: "/applyanserform", icon: FileText },
  ];

  // Prevent background scroll when sidebar is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  // Close desktop dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  // Do not show public Navbar on dashboard pages
  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  return (
    <header className="w-full sticky top-0 z-40 bg-white shadow-xs">
      {/* 1. Top Bar */}
      <div className="w-full bg-[#05281d] text-[#e0a83b] text-[11px] xs:text-xs sm:text-sm py-1.5 px-3 sm:px-6 lg:px-8 border-b border-[#0f3d2e]">
        <div className="container mx-auto grid grid-cols-3 items-center font-medium">
          {/* Left Side */}
          <div className="text-left truncate">
            <span className="tracking-wide text-[#dfab43]">ইয়া আল্লাহু !</span>
          </div>

          {/* Center */}
          <div className="text-center truncate">
            <span className="tracking-wide font-semibold text-[#f5bf53]">ইয়া রহমানু !!</span>
          </div>

          {/* Right Side */}
          <div className="text-right truncate">
            <span className="tracking-wide text-[#dfab43]">ইয়া রাহীম !!!</span>
          </div>
        </div>
      </div>

      {/* 2. Main Navbar */}
      <div className="w-full bg-white shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3.5">
          <div className="flex items-center justify-between gap-2 lg:gap-4">
            {/* Left: Logo & Brand Information */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 group min-w-0">
              {/* Circular Emblem with Actual Logo */}
              <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-full overflow-hidden flex-shrink-0 shadow-md border-2 border-[#e5b144]/40 group-hover:scale-105 transition-transform duration-300 bg-amber-50 relative">
                <Image
                  src="/img/logo.jpg"
                  alt="চন্দ্রপাড়া পাক দরবার শরীফ লোগো"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>

              {/* Title & Subtitle */}
              <div className="flex flex-col min-w-0 gap-0.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="text-[#073624] font-bold text-sm sm:text-base lg:text-xl leading-tight tracking-tight">
                    চন্দ্রপাড়া পাক দরবার শরীফ
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-50 via-[#fff8e7] to-amber-50 border border-[#e5b144]/70 text-[#8a460b] font-bold text-[10px] sm:text-xs shadow-2xs whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#e5b144]" />
                    <span>দায়রা শরীফ - ০৫</span>
                  </span>
                </div>
                <span className="text-[#b65e12] text-[10px] sm:text-xs font-semibold tracking-wide truncate">
                  সদরপুর, ফরিদপুর, বাংলাদেশ
                </span>
              </div>
            </Link>

            {/* Center: Navigation Links for Desktop (মাঝখানে) */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-7 justify-center">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
                const Icon = link.icon;
                return (
                  <Link
                    key={link.title}
                    href={link.href}
                    className={`relative py-1 flex items-center gap-1.5 text-sm xl:text-[15px] transition-colors duration-150 whitespace-nowrap group/link ${isActive
                      ? "text-[#073624]"
                      : "text-gray-700 hover:text-[#073624]"
                      }`}
                  >
                    {Icon && (
                      <Icon className={`w-4 h-4 transition-colors ${isActive ? "text-[#073624]" : "text-gray-500 group-hover/link:text-[#073624]"}`} />
                    )}
                    <span>{link.title}</span>
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-[#073a27] transition-all duration-200 ${isActive ? "w-full" : "w-0 group-hover/link:w-full"
                        }`}
                    ></span>
                  </Link>
                );
              })}

              {/* Dashboard Link for Logged In User */}
              {session?.user && (
                <Link
                  href={dashboardHref}
                  className={`relative py-1 flex items-center gap-1.5 text-sm xl:text-[15px] font-medium transition-colors duration-150 whitespace-nowrap group/link ${pathname.startsWith("/dashboard")
                    ? "text-[#073624]"
                    : "text-gray-700 hover:text-[#073624]"
                    }`}
                >
                  <LayoutDashboard className={`w-4 h-4 transition-colors ${pathname.startsWith("/dashboard") ? "text-[#073624]" : "text-gray-500 group-hover/link:text-[#073624]"}`} />
                  <span>Dashboard</span>
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-[#073a27] transition-all duration-200 ${pathname.startsWith("/dashboard") ? "w-full" : "w-0 group-hover/link:w-full"
                      }`}
                  ></span>
                </Link>
              )}
            </nav>

            {/* Right Action: Desktop Login/Register & Mobile Menu Icon */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
              {/* Desktop User / Auth Buttons */}
              <div className="hidden lg:flex items-center gap-2.5">
                {session?.user ? (
                  <div className="relative" ref={dropdownRef}>
                    {/* User Trigger Button */}
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen((prev) => !prev)}
                      className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full bg-emerald-50/90 hover:bg-emerald-100/80 border border-emerald-200/90 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#073a27]/20"
                      aria-expanded={isDropdownOpen}
                      aria-label="User Menu"
                    >
                      {session.user.image ? (
                        <Image
                          src={session.user.image}
                          alt={session.user.name || "User"}
                          width={30}
                          height={30}
                          className="w-7.5 h-7.5 rounded-full object-cover border border-emerald-600/20"
                        />
                      ) : (
                        <div className="w-7.5 h-7.5 rounded-full bg-[#073624] text-[#e5b144] flex items-center justify-center font-bold text-xs shadow-xs">
                          {session.user.name?.charAt(0) || "U"}
                        </div>
                      )}
                      <div className="flex flex-col text-left">
                        <span className="text-xs font-semibold text-[#073624] max-w-[120px] truncate leading-tight">
                          {session.user.name || "ইউজার"}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#073624] transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    {/* Dropdown Menu */}
                    {isDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl shadow-emerald-950/10 border border-emerald-900/10 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                        {/* Header: User Info */}
                        <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-3 bg-gradient-to-br from-emerald-50/50 to-white">
                          {session.user.image ? (
                            <Image
                              src={session.user.image}
                              alt={session.user.name || "User"}
                              width={40}
                              height={40}
                              className="w-10 h-10 rounded-full object-cover border border-emerald-200"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-[#073624] text-[#e5b144] flex items-center justify-center font-bold text-sm shadow-xs">
                              {session.user.name?.charAt(0) || "U"}
                            </div>
                          )}
                          <div className="flex flex-col min-w-0">
                            <span className="text-sm font-bold text-[#073624] truncate">
                              {session.user.name || "ইউজার"}
                            </span>
                            <span className="text-xs text-gray-500 truncate" title={session.user.email}>
                              {session.user.email}
                            </span>
                            <div className="mt-1">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                                <ShieldCheck className="w-3 h-3 text-emerald-700" />
                                {userRole === "admin"
                                  ? "অ্যাডমিন"
                                  : userRole === "groupleader"
                                    ? "গ্রুপ লিডার"
                                    : "সদস্য"}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Menu Items */}
                        <div className="py-1">
                          <Link
                            href={dashboardHref}
                            onClick={() => setIsDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-[#073624] hover:bg-emerald-50 transition-colors"
                          >
                            <LayoutDashboard className="w-4 h-4 text-[#073624]" />
                            <span>Dashboard</span>
                          </Link>
                          <Link
                            href="/profile"
                            onClick={() => setIsDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-gray-700 hover:text-[#073624] hover:bg-emerald-50/60 transition-colors"
                          >
                            <User className="w-4 h-4 text-gray-500" />
                            <span>আমার প্রোফাইল </span>
                          </Link>
                        </div>

                        {/* Divider & Sign Out */}
                        <div className="border-t border-gray-100 pt-1 mt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setIsDropdownOpen(false);
                              handleSignOut();
                            }}
                            className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors text-left cursor-pointer"
                          >
                            <LogOut className="w-4 h-4" />
                            <span>লগআউট করুন</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    {/* Login Button */}
                    <Link
                      href="/login"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold text-[#073624] border border-[#073624]/30 hover:border-[#073624] hover:bg-[#073624] hover:text-white transition-all duration-200"
                    >
                      <LogIn className="w-4 h-4" />
                      <span>লগইন</span>
                    </Link>

                    {/* Register Button */}
                    <Link
                      href="/register"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#073a27] to-[#0c4e35] hover:from-[#094831] hover:to-[#0f5c3f] shadow-sm hover:shadow-md transition-all duration-200 active:scale-95"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>রেজিস্টার</span>
                    </Link>
                  </>
                )}
              </div>

              {/* Mobile Menu Hamburger Button on the Right Side */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-lg text-[#073624] hover:bg-emerald-50 transition-colors focus:outline-none"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Mobile Left Slide-in Off-Canvas Sidebar with Smooth Open & Close Transitions */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-500 ease-in-out ${isMobileMenuOpen
          ? "visible pointer-events-auto"
          : "invisible pointer-events-none"
          }`}
      >
        {/* Backdrop Overlay with smooth fade */}
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className={`fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-500 ease-in-out ${isMobileMenuOpen ? "opacity-100" : "opacity-0"
            }`}
        />

        {/* Left Slide-in Drawer with smooth glide */}
        <div
          className={`fixed inset-y-0 left-0 w-72 sm:w-80 bg-white shadow-2xl flex flex-col justify-between z-50 transform transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
        >
          {/* Sidebar Top: Header with Logo & Close Button */}
          <div>
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-emerald-50/60 to-white">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2.5 min-w-0"
              >
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 shadow-sm border border-[#e5b144]/40 bg-amber-50 relative">
                  <Image
                    src="/img/logo.jpg"
                    alt="চন্দ্রপাড়া পাক দরবার শরীফ লোগো"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col min-w-0 gap-0.5">
                  <span className="text-[#073624] font-bold text-sm leading-tight truncate">
                    চন্দ্রপাড়া পাক দরবার শরীফ
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-50 via-[#fff8e7] to-amber-50 border border-[#e5b144]/70 text-[#8a460b] font-bold text-[10px] whitespace-nowrap">
                      <span className="w-1 h-1 rounded-full bg-[#e5b144]" />
                      <span>(দায়রা শরীফ - ০৫)</span>
                    </span>
                    <span className="text-[#b65e12] text-[10px] font-semibold truncate">
                      সদরপুর, ফরিদপুর
                    </span>
                  </div>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1.5 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
                aria-label="Close Sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Sidebar Middle: Navigation Links (সকল আনসার) */}
            <div className="p-4 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 px-3 mb-2">
                মেন্যু
              </p>
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href || pathname.startsWith(link.href + "/");
                const Icon = link.icon;
                return (
                  <Link
                    key={link.title}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-lg text-sm sm:text-base font-semibold transition-colors flex items-center justify-between ${isActive
                      ? "bg-[#073a27] text-white shadow-xs"
                      : "text-gray-800 hover:bg-emerald-50 hover:text-[#073624]"
                      }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {Icon && (
                        <Icon className={`w-4.5 h-4.5 ${isActive ? "text-white" : "text-[#073624]"}`} />
                      )}
                      <span>{link.title}</span>
                    </div>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#e5b144]" />
                    )}
                  </Link>
                );
              })}

              {/* Dashboard Link for Logged in User in Mobile */}
              {session?.user && (
                <Link
                  href={dashboardHref}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-3.5 py-2.5 rounded-lg text-sm sm:text-base font-semibold transition-colors flex items-center justify-between ${pathname.startsWith("/dashboard")
                    ? "bg-[#073a27] text-white shadow-xs"
                    : "text-gray-800 hover:bg-emerald-50 hover:text-[#073624]"
                    }`}
                >
                  <div className="flex items-center gap-2.5">
                    <LayoutDashboard className={`w-4.5 h-4.5 ${pathname.startsWith("/dashboard") ? "text-white" : "text-[#073624]"}`} />
                    <span>Dashboard</span>
                  </div>
                  {pathname.startsWith("/dashboard") && (
                    <span className="w-2 h-2 rounded-full bg-[#e5b144]" />
                  )}
                </Link>
              )}

              {/* Profile Link below সকল আনসার for Logged in User */}
              {session?.user && (
                <Link
                  href="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-3.5 py-2.5 rounded-lg text-sm sm:text-base font-semibold transition-colors flex items-center justify-between ${pathname === "/profile"
                    ? "bg-[#073a27] text-white shadow-xs"
                    : "text-gray-800 hover:bg-emerald-50 hover:text-[#073624]"
                    }`}
                >
                  <div className="flex items-center gap-2.5">
                    <User className="w-4.5 h-4.5 text-[#073624]" />
                    <span>আমার প্রোফাইল</span>
                  </div>
                  {pathname === "/profile" && (
                    <span className="w-2 h-2 rounded-full bg-[#e5b144]" />
                  )}
                </Link>
              )}
            </div>
          </div>

          {/* Sidebar Bottom: User Info or Login & Register Buttons */}
          <div className="p-4 border-t border-gray-100 bg-gray-50/60 space-y-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 px-1 mb-1">
              অ্যাকাউন্ট
            </p>
            {session?.user ? (
              <div className="space-y-2.5">
                {/* User Profile Card */}
                <Link
                  href="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-emerald-100 hover:border-emerald-300 shadow-xs transition-colors group"
                >
                  {session.user.image ? (
                    <Image
                      src={session.user.image}
                      alt={session.user.name || "User"}
                      width={38}
                      height={38}
                      className="w-9.5 h-9.5 rounded-full object-cover border border-emerald-200"
                    />
                  ) : (
                    <div className="w-9.5 h-9.5 rounded-full bg-[#073624] text-[#e5b144] flex items-center justify-center font-bold text-sm shadow-xs">
                      {session.user.name?.charAt(0) || "U"}
                    </div>
                  )}
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="text-sm font-bold text-[#073624] truncate group-hover:text-[#0b5438]">
                      {session.user.name || "ইউজার"}
                    </span>
                    <span className="text-xs text-gray-500 truncate">
                      {session.user.email}
                    </span>
                    <div className="mt-0.5">
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                        <ShieldCheck className="w-3 h-3 text-emerald-700" />
                        {userRole === "admin"
                          ? "অ্যাডমিন"
                          : userRole === "groupleader"
                            ? "গ্রুপ লিডার"
                            : "সদস্য"}
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Logout Button */}
                <button
                  type="button"
                  onClick={() => {
                    handleSignOut();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>লগআউট করুন</span>
                </button>
              </div>
            ) : (
              <>
                {/* Login Button */}
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold text-[#073624] border border-[#073624]/30 hover:border-[#073624] hover:bg-[#073624] hover:text-white transition-all duration-200 bg-white shadow-xs"
                >
                  <LogIn className="w-4 h-4" />
                  <span>লগইন করুন</span>
                </Link>

                {/* Register Button */}
                <Link
                  href="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#073a27] to-[#0c4e35] hover:from-[#094831] hover:to-[#0f5c3f] shadow-sm hover:shadow-md transition-all duration-200 active:scale-95"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>নতুন অ্যাকাউন্ট (রেজিস্টার)</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;