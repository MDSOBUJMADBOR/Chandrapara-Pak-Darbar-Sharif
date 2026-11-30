"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Shield,
  ShieldCheck,
  Calendar,
  LogOut,
  Copy,
  Check,
  Users,
  UserCheck,
  BadgeCheck,
  ArrowRight,
  PlusCircle,
  FolderOpen,
  Lock,
  PhoneCall,
  Sparkles,
  Loader2,
  ExternalLink,
  Pencil,
  X,
  Camera,
  Save,
  AlertCircle,
  UploadCloud,
  Trash2,
  Image as ImageIcon,
} from "lucide-react";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";
import { uploadImageToImgBB } from "@/lib/upload-image";

export default function Profile() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { data: session, isPending } = authClient.useSession();
  const [copiedId, setCopiedId] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [anserCount, setAnserCount] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "security" | "activities">("overview");

  // Edit Profile States
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [customName, setCustomName] = useState<string | null>(null);
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editImage, setEditImage] = useState("");
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);

  const user = session?.user;
  const userRole = (user as { role?: string } | undefined)?.role || "user";
  const userPlan = (user as { plan?: string } | undefined)?.plan || "free";
  const userCreatedAt = user?.createdAt;

  // Active displayed info (with local immediate update support)
  const displayName = customName !== null ? customName : (user?.name || "");
  const displayImage = customImage !== null ? customImage : (user?.image || null);

  // Role details configuration
  const roleConfig = {
    admin: {
      label: "অ্যাডমিন (Admin)",
      bg: "bg-red-500/10 text-red-700 border-red-200",
      badgeColor: "bg-red-600",
      dashboardUrl: "/dashboard/admin",
      description: "সিস্টেমের পূর্ণ নিয়ন্ত্রণ, ইউজার পরিচালনা ও তদারকি অধিকার।",
    },
    groupleader: {
      label: "গ্রুপ লিডার (Group Leader)",
      bg: "bg-amber-500/10 text-amber-800 border-amber-300",
      badgeColor: "bg-amber-600",
      dashboardUrl: "/dashboard/groupleader",
      description: "আনসারদের তথ্য সংগ্রহ, ডাটাবেজে এন্ট্রি ও পরিচালনা করার দায়িত্বপ্রাপ্ত।",
    },
    assistantgroupleader: {
      label: "সহকারী গ্রুপ লিডার (Asst. Group Leader)",
      bg: "bg-blue-500/10 text-blue-800 border-blue-300",
      badgeColor: "bg-blue-600",
      dashboardUrl: "/dashboard/groupleader",
      description: "গ্রুপ লিডারকে আনসার তথ্য সংগ্রহ ও পরিচালনায় সহযোগিতার দায়িত্বপ্রাপ্ত।",
    },
    user: {
      label: "সাধারণ সদস্য (Member)",
      bg: "bg-emerald-500/10 text-emerald-800 border-emerald-200",
      badgeColor: "bg-[#073624]",
      dashboardUrl: "/dashboard/user",
      description: "দরবার শরীফের সম্মানিত আশেকান ও সাধারণ রেজিস্টার্ড সদস্য।",
    },
  }[userRole] || {
    label: "সদস্য",
    bg: "bg-gray-100 text-gray-800 border-gray-200",
    badgeColor: "bg-gray-700",
    dashboardUrl: "/dashboard",
    description: "রেজিস্টার্ড সদস্য।",
  };

  // Open Edit Modal
  const handleOpenEdit = () => {
    setEditName(displayName);
    setEditImage(displayImage || "");
    setShowUrlInput(false);
    setIsEditModalOpen(true);
  };

  // Trigger file input dialog
  const handleTriggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Handle Image File Upload to ImgBB
  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploadingImage(true);
      const uploadedUrl = await uploadImageToImgBB(file);
      setEditImage(uploadedUrl);
      toast.success("ছবি সফলভাবে আপলোড হয়েছে!");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "ছবি আপলোড করতে ব্যর্থ হয়েছে";
      toast.error(msg);
    } finally {
      setIsUploadingImage(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  // Remove selected image
  const handleRemoveImage = () => {
    setEditImage("");
    toast.info("ছবি মুছে ফেলা হয়েছে");
  };

  // Save Profile Handler
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) {
      toast.warning("অনুগ্রহ করে আপনার নাম প্রদান করুন");
      return;
    }

    if (!user?.id) {
      toast.error("ইউজার শনাক্ত করা যায়নি");
      return;
    }

    try {
      setIsSaving(true);
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

      const res = await fetch(`${API_URL}/api/users/${user.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editName.trim(),
          image: editImage.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "প্রোফাইল আপডেট করতে সমস্যা হয়েছে");
      }

      // Also invoke authClient.updateUser if supported
      try {
        const clientWithUpdate = authClient as unknown as {
          updateUser?: (args: { name?: string; image?: string }) => Promise<unknown>;
        };
        if (typeof clientWithUpdate.updateUser === "function") {
          await clientWithUpdate.updateUser({
            name: editName.trim(),
            image: editImage.trim() || undefined,
          });
        }
      } catch (authErr) {
        console.warn("authClient.updateUser notice:", authErr);
      }

      setCustomName(editName.trim());
      setCustomImage(editImage.trim() || null);
      setIsEditModalOpen(false);
      toast.success("প্রোফাইল তথ্য সফলভাবে আপডেট হয়েছে!");
      router.refresh();
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "প্রোফাইল আপডেট করতে সমস্যা হয়েছে";
      toast.error(msg);
    } finally {
      setIsSaving(false);
    }
  };

  // Fetch count of Ansars if group leader or admin
  useEffect(() => {
    let isMounted = true;
    const fetchAnserStats = async () => {
      if (!user?.email || (userRole !== "groupleader" && userRole !== "admin")) return;
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
        const query = userRole === "groupleader" ? `?email=${encodeURIComponent(user.email)}` : "";
        const res = await fetch(`${API_URL}/api/anser${query}`, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (isMounted && data.success && typeof data.count === "number") {
            setAnserCount(data.count);
          }
        }
      } catch {
        // Silently catch background metric error
      }
    };

    fetchAnserStats();
    return () => {
      isMounted = false;
    };
  }, [user?.email, userRole]);

  // Copy User ID
  const handleCopyId = () => {
    if (!user?.id) return;
    navigator.clipboard.writeText(user.id);
    setCopiedId(true);
    toast.success("ইউজার আইডি কপি করা হয়েছে!");
    setTimeout(() => setCopiedId(false), 2000);
  };

  // Sign out handler
  const handleSignOut = async () => {
    try {
      setIsLoggingOut(true);
      await authClient.signOut();
      toast.success("সফলভাবে লগআউট হয়েছে");
      router.push("/login");
      router.refresh();
    } catch (err) {
      console.error("Sign out error:", err);
      toast.error("লগআউট করতে সমস্যা হয়েছে");
      setIsLoggingOut(false);
    }
  };

  // Format date safely
  const formatBengaliDate = (dateVal?: string | Date) => {
    if (!dateVal) return "তথ্য পাওয়া যায়নি";
    try {
      const d = new Date(dateVal);
      return d.toLocaleDateString("bn-BD", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return String(dateVal);
    }
  };

  // 1. Loading State
  if (isPending) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-20 px-4">
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-emerald-200 border-t-[#073624] rounded-full animate-spin" />
          <User className="w-6 h-6 text-[#073624] absolute" />
        </div>
        <p className="mt-4 text-gray-600 font-medium animate-pulse text-base">
          প্রোফাইল লোড হচ্ছে, অনুগ্রহ করে অপেক্ষা করুন...
        </p>
      </div>
    );
  }

  // 2. Unauthenticated State
  if (!user) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center py-16 px-4 bg-gradient-to-b from-gray-50 to-gray-100/50">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-gray-100 p-8 text-center">
          <div className="w-20 h-20 mx-auto rounded-full bg-amber-50 border-2 border-amber-200 flex items-center justify-center mb-5 text-[#b65e12]">
            <Lock className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">লগইন প্রয়োজন</h2>
          <p className="text-gray-600 text-sm mb-6 leading-relaxed">
            প্রোফাইল তথ্য ও ড্যাশবোর্ড সুবিধা দেখতে হলে আপনাকে প্রথমে একাউন্টে লগইন করতে হবে।
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/login"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-white font-medium bg-gradient-to-r from-[#073624] to-[#0a4d33] hover:from-[#0a4d33] hover:to-[#073624] shadow-md transition"
            >
              লগইন করুন
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/register"
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition"
            >
              নতুন একাউন্ট খুলুন
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16">
      {/* Top Banner / Cover */}
      <div className="relative h-56 sm:h-64 bg-gradient-to-r from-[#031d14] via-[#073624] to-[#0b4e34] overflow-hidden">
        {/* Decorative Islamic geometric circles & glow */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full border-8 border-[#e5b144]" />
          <div className="absolute top-1/2 left-10 w-64 h-64 rounded-full border-4 border-emerald-400" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-gradient-to-br from-[#e5b144]/30 to-transparent blur-2xl" />
        </div>

        <div className="max-w-6xl mx-auto px-4 h-full flex flex-col justify-end py-6 relative z-10">
          <p className="text-emerald-100/70 text-xs sm:text-sm font-light italic">
            &ldquo;আল্লাহর সন্তুষ্টি ও দ্বীনের খেদমতে নিবেদিত&rdquo;
          </p>
        </div>
      </div>

      {/* Profile Header Card */}
      <div className="max-w-6xl mx-auto px-4 -mt-20 relative z-20">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Avatar with edit icon badge */}
            <div className="relative group">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl ring-4 ring-white shadow-xl overflow-hidden bg-gradient-to-br from-[#073624] to-[#0a4d33] flex items-center justify-center text-white">
                {displayImage ? (
                  <Image
                    src={displayImage}
                    alt={displayName || "User Avatar"}
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-4xl sm:text-5xl font-bold text-[#e5b144]">
                    {displayName ? displayName.trim().charAt(0).toUpperCase() : "U"}
                  </span>
                )}
              </div>

              {/* Clickable camera/edit badge on avatar */}
              <button
                type="button"
                onClick={handleOpenEdit}
                className="absolute -top-1.5 -right-1.5 p-2 rounded-full bg-[#073624] text-white hover:bg-[#0a4d33] shadow-md border-2 border-white transition-transform hover:scale-110 cursor-pointer"
                title="ছবি পরিবর্তন ও আপলোড করুন"
              >
                <Camera className="w-4 h-4 text-[#e5b144]" />
              </button>

              {/* Verification badge */}
              <span
                className={`absolute -bottom-1 -right-1 p-1.5 rounded-full text-white shadow-md ${
                  user.emailVerified ? "bg-emerald-500" : "bg-amber-500"
                }`}
                title={user.emailVerified ? "ইমেইল ভেরিফাইড" : "ভেরিফিকেশন অপেক্ষমাণ"}
              >
                <BadgeCheck className="w-5 h-5" />
              </span>
            </div>

            {/* User Primary Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mb-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                  {displayName || "নামহীন ব্যবহারকারী"}
                </h1>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${roleConfig.bg}`}
                >
                  <Shield className="w-3.5 h-3.5" />
                  {roleConfig.label}
                </span>
                {user.emailVerified ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <UserCheck className="w-3.5 h-3.5" />
                    ভেরিফাইড
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                    অপেক্ষমাণ
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-y-2 gap-x-5 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="font-mono">{user.email}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span>যুক্ত হয়েছেন: {formatBengaliDate(userCreatedAt)}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-500 max-w-2xl">
                {roleConfig.description}
              </p>
            </div>

            {/* Action Buttons: Edit, Logout */}
            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 w-full md:w-auto">
              <button
                type="button"
                onClick={handleOpenEdit}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-white font-medium bg-gradient-to-r from-emerald-700 to-[#073624] hover:from-[#073624] hover:to-emerald-800 shadow-sm transition cursor-pointer"
              >
                <Pencil className="w-4 h-4 text-[#e5b144]" />
                প্রোফাইল এডিট
              </button>

              <button
                type="button"
                onClick={handleSignOut}
                disabled={isLoggingOut}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition disabled:opacity-50 cursor-pointer"
              >
                {isLoggingOut ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    লগআউট হচ্ছে...
                  </>
                ) : (
                  <>
                    <LogOut className="w-4 h-4" />
                    লগআউট
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 sm:gap-4 mt-8 pt-6 border-t border-gray-100 overflow-x-auto">
            <button
              onClick={() => setActiveTab("overview")}
              className={`pb-3 px-3 text-sm font-semibold border-b-2 whitespace-nowrap transition flex items-center gap-2 cursor-pointer ${
                activeTab === "overview"
                  ? "border-[#073624] text-[#073624]"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              <User className="w-4 h-4" />
              ব্যক্তিগত তথ্য ও ওভারভিউ
            </button>
            <button
              onClick={() => setActiveTab("activities")}
              className={`pb-3 px-3 text-sm font-semibold border-b-2 whitespace-nowrap transition flex items-center gap-2 cursor-pointer ${
                activeTab === "activities"
                  ? "border-[#073624] text-[#073624]"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              <Users className="w-4 h-4" />
              দায়িত্ব ও কার্যক্রম
            </button>
            <button
              onClick={() => setActiveTab("security")}
              className={`pb-3 px-3 text-sm font-semibold border-b-2 whitespace-nowrap transition flex items-center gap-2 cursor-pointer ${
                activeTab === "security"
                  ? "border-[#073624] text-[#073624]"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              নিরাপত্তা ও সেটিংস
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto px-4 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Quick Details & Cards */}
          <div className="space-y-6">
            {/* User ID & Account Meta Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#e5b144]" />
                একাউন্ট পরিচিতি
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-500 font-medium block mb-1">
                    ইউজার আইডি (User ID)
                  </label>
                  <div className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-200">
                    <span className="text-xs font-mono text-gray-700 truncate flex-1">
                      {user.id || "N/A"}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyId}
                      className="text-gray-500 hover:text-[#073624] p-1 rounded hover:bg-gray-200 transition cursor-pointer"
                      title="আইডি কপি করুন"
                    >
                      {copiedId ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-100">
                    <span className="text-[11px] text-emerald-700 font-medium block">
                      প্ল্যান / ধরন
                    </span>
                    <span className="text-sm font-bold text-[#073624] capitalize">
                      {userPlan}
                    </span>
                  </div>
                  <div className="bg-amber-50/60 p-3 rounded-xl border border-amber-100">
                    <span className="text-[11px] text-amber-700 font-medium block">
                      একাউন্ট স্ট্যাটাস
                    </span>
                    <span className="text-sm font-bold text-[#b65e12]">
                      সক্রিয় (Active)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Shortcuts */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4 flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-[#073624]" />
                গুরুত্বপূর্ণ লিংকসমূহ
              </h3>
              <div className="space-y-2">
                <Link
                  href={roleConfig.dashboardUrl}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-emerald-50 text-gray-700 hover:text-[#073624] transition border border-transparent hover:border-emerald-200 group"
                >
                  <span className="text-sm font-medium flex items-center gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#073624]" />
                    আমার ড্যাশবোর্ড
                  </span>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition" />
                </Link>

                {userRole === "groupleader" && (
                  <>
                    <Link
                      href="/dashboard/groupleader/addanser"
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-emerald-50 text-gray-700 hover:text-[#073624] transition border border-transparent hover:border-emerald-200 group"
                    >
                      <span className="text-sm font-medium flex items-center gap-2.5">
                        <PlusCircle className="w-4 h-4 text-emerald-600" />
                        নতুন আনসার যোগ করুন
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition" />
                    </Link>
                    <Link
                      href="/dashboard/groupleader/manageanser"
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-emerald-50 text-gray-700 hover:text-[#073624] transition border border-transparent hover:border-emerald-200 group"
                    >
                      <span className="text-sm font-medium flex items-center gap-2.5">
                        <Users className="w-4 h-4 text-amber-600" />
                        আনসার তালিকা ও ব্যবস্থাপনা
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition" />
                    </Link>
                  </>
                )}

                {userRole === "admin" && (
                  <Link
                    href="/dashboard/admin/alluser"
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-emerald-50 text-gray-700 hover:text-[#073624] transition border border-transparent hover:border-emerald-200 group"
                  >
                    <span className="text-sm font-medium flex items-center gap-2.5">
                      <Users className="w-4 h-4 text-red-600" />
                      সকল ইউজার তালিকা
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition" />
                  </Link>
                )}

                <Link
                  href="/"
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 text-gray-700 transition group"
                >
                  <span className="text-sm font-medium flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-gray-400" />
                    প্রধান ওয়েবসাইটে যান
                  </span>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </Link>
              </div>
            </div>

            {/* Darbar Helpline Notice */}
            <div className="bg-gradient-to-br from-[#073624] to-[#042418] text-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-[#e5b144]">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">সহায়তা ও যোগাযোগ</h4>
                  <p className="text-xs text-emerald-200/70">দরবার শরীফ অফিস</p>
                </div>
              </div>
              <p className="text-xs text-emerald-100/80 leading-relaxed mb-4">
                একাউন্ট বা আনসার সংক্রান্ত যেকোনো তথ্য সংশোধন ও সহযোগিতার জন্য সরাসরি যোগাযোগ করুন।
              </p>
              <div className="text-xs bg-white/10 rounded-lg p-2.5 text-center font-mono font-medium text-amber-200">
                দরবার হেল্পলাইন: +৮৮০১৭১২-৩৪৫৬৭৮
              </div>
            </div>
          </div>

          {/* Right Column: Tab Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* TAB 1: OVERVIEW */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Personal Information Table Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-7">
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        ব্যক্তিগত তথ্য বিবরণী
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500">
                        আপনার প্রোফাইলের বর্তমান সংরক্ষিত তথ্য
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleOpenEdit}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-[#073624] hover:bg-emerald-100 border border-emerald-200 transition cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5 text-[#e5b144]" />
                      তথ্য এডিট করুন
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-6">
                    <div className="border-b border-gray-100 pb-3">
                      <span className="text-xs font-semibold text-gray-400 block mb-1">
                        পূর্ণ নাম
                      </span>
                      <p className="text-base font-semibold text-gray-800">
                        {displayName || "প্রদান করা হয়নি"}
                      </p>
                    </div>

                    <div className="border-b border-gray-100 pb-3">
                      <span className="text-xs font-semibold text-gray-400 block mb-1">
                        ইমেইল এড্রেস
                      </span>
                      <p className="text-base font-mono font-medium text-gray-800 truncate">
                        {user.email}
                      </p>
                    </div>

                    <div className="border-b border-gray-100 pb-3">
                      <span className="text-xs font-semibold text-gray-400 block mb-1">
                        একাউন্ট পদবী / ভূমিকা
                      </span>
                      <p className="text-base font-semibold text-[#073624]">
                        {roleConfig.label}
                      </p>
                    </div>

                    <div className="border-b border-gray-100 pb-3">
                      <span className="text-xs font-semibold text-gray-400 block mb-1">
                        ইমেইল ভেরিফিকেশন
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                          user.emailVerified ? "text-emerald-600" : "text-amber-600"
                        }`}
                      >
                        {user.emailVerified ? "ভেরিফাইড" : "ভেরিফিকেশন অপেক্ষমাণ"}
                      </span>
                    </div>

                    <div className="border-b border-gray-100 pb-3">
                      <span className="text-xs font-semibold text-gray-400 block mb-1">
                        রেজিস্ট্রেশন তারিখ
                      </span>
                      <p className="text-sm font-medium text-gray-700">
                        {formatBengaliDate(userCreatedAt)}
                      </p>
                    </div>

                    <div className="border-b border-gray-100 pb-3">
                      <span className="text-xs font-semibold text-gray-400 block mb-1">
                        সংস্থা / প্রতিষ্ঠান
                      </span>
                      <p className="text-sm font-medium text-gray-700">
                        চন্দ্রপাড়া পাক দরবার শরীফ
                      </p>
                    </div>
                  </div>
                </div>

                {/* Role Specific Stats Card */}
                {(userRole === "groupleader" || userRole === "admin") && (
                  <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-white rounded-2xl border border-emerald-100 p-6 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                          {userRole === "groupleader" ? "গ্রুপ লিডার স্ট্যাটাস" : "এডমিন সামারি"}
                        </span>
                        <h4 className="text-xl font-extrabold text-gray-900 mt-1">
                          {userRole === "groupleader"
                            ? "আমার নথিভুক্ত আনসার সদস্য"
                            : "সিস্টেম আনসার ডাটাবেজ"}
                        </h4>
                        <p className="text-xs text-gray-600 mt-1">
                          {userRole === "groupleader"
                            ? "আপনার মাধ্যমে ডাটাবেজে এন্ট্রি করা মোট আনসার সদস্য সংখ্যা"
                            : "সর্বমোট এন্ট্রি ও পরিচালনা"}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-emerald-200 text-center min-w-[100px]">
                          <span className="text-2xl sm:text-3xl font-extrabold text-[#073624]">
                            {anserCount !== null ? anserCount : "—"}
                          </span>
                          <span className="block text-[11px] text-gray-500 font-medium">
                            জন আনসার
                          </span>
                        </div>

                        {userRole === "groupleader" && (
                          <Link
                            href="/dashboard/groupleader/addanser"
                            className="inline-flex items-center gap-2 px-4 py-3 bg-[#073624] hover:bg-[#0a4d33] text-white rounded-xl text-sm font-semibold shadow-sm transition"
                          >
                            <PlusCircle className="w-4 h-4 text-[#e5b144]" />
                            নতুন যোগ করুন
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: ACTIVITIES & ROLES */}
            {activeTab === "activities" && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-7">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    দায়িত্ব ও সুযোগ-সুবিধা
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    চন্দ্রপাড়া পাক দরবার শরীফের ওয়েব পোর্টালে আপনার ভূমিকার বিস্তারিত
                  </p>

                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-emerald-100 text-[#073624] mt-0.5">
                          <Shield className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800 text-sm">
                            অ্যাসাইন করা পদবী: {roleConfig.label}
                          </h4>
                          <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                            {roleConfig.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {userRole === "groupleader" && (
                      <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200">
                        <h4 className="font-bold text-amber-900 text-sm mb-2 flex items-center gap-2">
                          <Users className="w-4 h-4 text-[#b65e12]" />
                          গ্রুপ লিডারের করণীয় নির্দেশনা:
                        </h4>
                        <ul className="text-xs text-amber-950 space-y-1.5 list-disc list-inside">
                          <li>আনসার সদস্যদের ফর্ম ও রেজিস্টার খাতার তথ্য নির্ভুলভাবে সিস্টেমে যুক্ত করা।</li>
                          <li>নাম, আইডি নম্বর, কোড নম্বর এবং ব্যাজের ধরন সঠিকভাবে যাচাই করা।</li>
                          <li>প্রয়োজনে পূর্বের যোগ করা আনসারের তথ্যে ভুল থাকলে তা সম্পাদন (Edit) করা।</li>
                        </ul>
                      </div>
                    )}

                    {userRole === "admin" && (
                      <div className="p-4 rounded-xl bg-red-50/50 border border-red-200">
                        <h4 className="font-bold text-red-900 text-sm mb-2 flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-red-600" />
                          অ্যাডমিন বিশেষ ক্ষমতা:
                        </h4>
                        <ul className="text-xs text-red-950 space-y-1.5 list-disc list-inside">
                          <li>যেকোনো ইউজারের রোল পরিবর্তন (admin, groupleader, user)।</li>
                          <li>সকল আনসার তালিকা তদারকি ও অপপ্রয়োগ রোধে একাউন্ট নিয়ন্ত্রণ।</li>
                        </ul>
                      </div>
                    )}

                    {userRole === "groupleader" && (
                      <div className="pt-4 flex flex-wrap gap-3">
                        <Link
                          href="/dashboard/groupleader/manageanser"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-sm font-semibold transition"
                        >
                          <Users className="w-4 h-4" />
                          আমার আনসারদের তালিকা দেখুন
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: SECURITY & SETTINGS */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-7">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    নিরাপত্তা ও একাউন্ট সেটিংস
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    আপনার একাউন্টের গোপনীয়তা ও নিরাপদ অধিবেশন সংক্রান্ত সেটিংস
                  </p>

                  <div className="space-y-5">
                    {/* Email Verification status item */}
                    <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-gray-50/50">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-lg bg-emerald-100 text-[#073624]">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-gray-800">
                            ইমেইল নিরাপত্তা
                          </h4>
                          <p className="text-xs text-gray-500 font-mono">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          user.emailVerified
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {user.emailVerified ? "ভেরিফাইড" : "অপেক্ষমাণ"}
                      </span>
                    </div>

                    {/* Session Information */}
                    <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-gray-50/50">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-lg bg-blue-100 text-blue-800">
                          <Lock className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-gray-800">
                            বর্তমান সেশন ও অথেনটিকেশন
                          </h4>
                          <p className="text-xs text-gray-500">
                            Better-Auth সিকিউর সেশনের মাধ্যমে নিরাপদে কানেক্টেড আছেন
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                        সক্রিয় (Active)
                      </span>
                    </div>

                    {/* Logout Section */}
                    <div className="p-5 rounded-xl border border-red-200 bg-red-50/40">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <h4 className="font-bold text-sm text-red-900">
                            একাউন্ট থেকে লগআউট
                          </h4>
                          <p className="text-xs text-red-700/80 mt-0.5">
                            কাজ শেষ হলে আপনার একাউন্টের নিরাপত্তা বজায় রাখতে লগআউট করুন
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleSignOut}
                          disabled={isLoggingOut}
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition shadow-sm disabled:opacity-50 cursor-pointer"
                        >
                          <LogOut className="w-4 h-4" />
                          {isLoggingOut ? "লগআউট হচ্ছে..." : "এখনই লগআউট করুন"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* EDIT PROFILE MODAL WITH IMGBB UPLOAD */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-100 animate-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-gradient-to-r from-[#031d14] to-[#073624] text-white flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-white/10 text-[#e5b144]">
                  <Pencil className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">প্রোফাইল তথ্য সংশোধন</h3>
                  <p className="text-xs text-emerald-200/80">
                    আপনার নাম এবং প্রোফাইল ছবি আপডেট বা আপলোড করুন
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="text-white/70 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Hidden native file input for ImgBB upload */}
            <input
              type="file"
              ref={fileInputRef}
              accept="image/png, image/jpeg, image/jpg, image/webp"
              onChange={handleImageFileChange}
              className="hidden"
            />

            {/* Modal Form */}
            <form onSubmit={handleSaveProfile} className="p-6 space-y-4 overflow-y-auto flex-1">
              {/* Avatar Live Preview & Upload Area */}
              <div className="p-4 bg-slate-50/80 rounded-2xl border border-gray-200 space-y-3">
                <div className="flex items-center gap-4">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-[#073624] to-[#0a4d33] flex items-center justify-center text-white ring-2 ring-emerald-500/30 flex-shrink-0 shadow-sm">
                    {isUploadingImage ? (
                      <div className="flex flex-col items-center justify-center p-2 text-center">
                        <Loader2 className="w-6 h-6 animate-spin text-[#e5b144]" />
                        <span className="text-[10px] mt-1 text-emerald-100">আপলোড হচ্ছে</span>
                      </div>
                    ) : editImage.trim() ? (
                      <Image
                        src={editImage.trim()}
                        alt="Avatar Preview"
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                    ) : (
                      <span className="text-3xl font-bold text-[#e5b144]">
                        {editName.trim() ? editName.trim().charAt(0).toUpperCase() : "U"}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleTriggerFileInput}
                        disabled={isUploadingImage}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-[#073624] hover:bg-[#0a4d33] shadow-xs transition cursor-pointer disabled:opacity-50"
                      >
                        {isUploadingImage ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-[#e5b144]" />
                            আপলোড হচ্ছে...
                          </>
                        ) : (
                          <>
                            <UploadCloud className="w-4 h-4 text-[#e5b144]" />
                            নতুন ছবি আপলোড করুন
                          </>
                        )}
                      </button>

                      {editImage && (
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-red-600 hover:bg-red-50 border border-red-200 transition cursor-pointer"
                          title="ছবি মুছে ফেলুন"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          মুছে ফেলুন
                        </button>
                      )}
                    </div>

                    <p className="text-[11px] text-gray-500">
                      সাপোর্টেড ফরম্যাট: JPG, PNG, WEBP (সর্বোচ্চ ১০ মেগাবাইট)। ImgBB ক্লাউডে সংরক্ষিত হবে।
                    </p>
                  </div>
                </div>

                {/* Optional toggle for URL input */}
                <div className="pt-2 border-t border-gray-200/80 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => setShowUrlInput(!showUrlInput)}
                    className="text-emerald-800 hover:text-[#073624] font-medium flex items-center gap-1 cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    {showUrlInput ? "ছবির লিংক বক্স লুকান" : "অথবা সরাসরি ছবির লিংক দিতে চান?"}
                  </button>
                  {editImage && (
                    <span className="text-[11px] text-emerald-600 font-medium">
                      ✓ ছবি নির্বাচিত আছে
                    </span>
                  )}
                </div>

                {showUrlInput && (
                  <div className="pt-2">
                    <input
                      type="url"
                      value={editImage}
                      onChange={(e) => setEditImage(e.target.value)}
                      placeholder="https://i.ibb.co/.../photo.jpg"
                      className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#073624] transition font-mono"
                    />
                  </div>
                )}
              </div>

              {/* Name Field */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  পূর্ণ নাম <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="আপনার পূর্ণ নাম লিখুন (যেমন: সজীব সরদার)"
                    className="w-full pl-9 pr-3.5 py-2.5 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#073624] focus:border-transparent transition"
                  />
                </div>
              </div>

              {/* Email (Readonly) */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  ইমেইল এড্রেস
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-gray-100 text-gray-500 border border-gray-200 rounded-xl cursor-not-allowed font-mono"
                  />
                </div>
                <span className="text-[11px] text-gray-400 mt-1 block">
                  নিরাপত্তার স্বার্থে ইমেইল সরাসরি পরিবর্তনযোগ্য নয়।
                </span>
              </div>

              {/* Role Info Notice */}
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200/80 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-[#b65e12] mt-0.5 flex-shrink-0" />
                <p className="text-xs text-amber-900 leading-relaxed">
                  আপনার বর্তমান পদবী <strong>&ldquo;{roleConfig.label}&rdquo;</strong>। পদবী বা রোল সংক্রান্ত পরিবর্তনের জন্য দরবার শরীফ প্রধান অ্যাডমিনের সাথে যোগাযোগ করুন।
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  disabled={isSaving || isUploadingImage}
                  className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-xl transition cursor-pointer disabled:opacity-50"
                >
                  বাতিল করুন
                </button>
                <button
                  type="submit"
                  disabled={isSaving || isUploadingImage}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#073624] to-[#0a4d33] hover:from-[#0a4d33] hover:to-[#073624] rounded-xl shadow-md transition cursor-pointer disabled:opacity-50"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      সংরক্ষণ হচ্ছে...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 text-[#e5b144]" />
                      পরিবর্তন সংরক্ষণ করুন
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
