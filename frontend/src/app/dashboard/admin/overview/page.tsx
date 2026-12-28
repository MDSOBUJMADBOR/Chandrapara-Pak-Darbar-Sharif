"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  Users,
  UserCheck,
  ShieldCheck,
  Award,
  RefreshCw,
  Loader2,
  AlertCircle,
  Printer,
  FileText,
  ClipboardList,
  Wrench,
  ArrowRight,
  Phone,
  Sparkles,
  Calendar,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

interface AnsarItem {
  _id: string;
  name: string;
  mobile?: string;
  badgeNo: string;
  badgeType: string;
  addedByName?: string;
  addedByEmail?: string;
  createdAt?: string;
}

interface UserItem {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "groupleader" | "assistantgroupleader" | "user";
  createdAt?: string;
}

const toBnNumber = (num: number): string => num.toLocaleString("bn-BD");

const getBadgePillClass = (type?: string) => {
  switch (type) {
    case "কমলা":
      return "bg-amber-100 text-amber-900 border-amber-300";
    case "লাল":
      return "bg-rose-100 text-rose-800 border-rose-300";
    case "সবুজ":
      return "bg-emerald-100 text-emerald-800 border-emerald-300";
    case "সাদা":
      return "bg-gray-100 text-gray-800 border-gray-300";
    case "হলুদ":
      return "bg-yellow-100 text-yellow-800 border-yellow-300";
    default:
      return "bg-slate-100 text-slate-700 border-slate-300";
  }
};

const getRoleBadge = (role: string) => {
  switch (role) {
    case "admin":
      return {
        label: "অ্যাডমিন",
        className: "bg-emerald-100 text-emerald-800 border-emerald-300",
      };
    case "groupleader":
      return {
        label: "গ্রুপ লিডার",
        className: "bg-amber-100 text-amber-800 border-amber-300",
      };
    case "assistantgroupleader":
      return {
        label: "সহকারী গ্রুপ লিডার",
        className: "bg-blue-100 text-blue-800 border-blue-300",
      };
    default:
      return {
        label: "সাধারণ সদস্য",
        className: "bg-gray-100 text-gray-700 border-gray-300",
      };
  }
};

const formatDate = (dateStr?: string) => {
  if (!dateStr) return "-";
  try {
    return new Date(dateStr).toLocaleDateString("bn-BD", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
};

export default function AdminOverviewPage() {
  const { data: session } = authClient.useSession();
  const currentUser = session?.user;

  const [ansers, setAnsers] = useState<AnsarItem[]>([]);
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const fetchOverviewData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [anserRes, userRes] = await Promise.all([
        fetch(`${API_URL}/api/anser`, { cache: "no-store" }),
        fetch(`${API_URL}/api/users`, { cache: "no-store" }),
      ]);

      if (!anserRes.ok || !userRes.ok) {
        throw new Error("ডাটাবেজ থেকে সম্পূর্ণ তথ্য লোড করা যায়নি");
      }

      const [anserJson, userJson] = await Promise.all([
        anserRes.json(),
        userRes.json(),
      ]);

      if (anserJson.success && Array.isArray(anserJson.data)) {
        setAnsers(anserJson.data);
      }
      if (userJson.success && Array.isArray(userJson.data)) {
        setUsers(userJson.data);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "সার্ভারের সাথে যোগাযোগ করা যাচ্ছে না।";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    async function loadInitialData() {
      try {
        const [anserRes, userRes] = await Promise.all([
          fetch(`${API_URL}/api/anser`, { cache: "no-store" }),
          fetch(`${API_URL}/api/users`, { cache: "no-store" }),
        ]);

        if (!anserRes.ok || !userRes.ok) {
          throw new Error("ডাটাবেজ থেকে সম্পূর্ণ তথ্য লোড করা যায়নি");
        }

        const [anserJson, userJson] = await Promise.all([
          anserRes.json(),
          userRes.json(),
        ]);

        if (isMounted) {
          if (anserJson.success && Array.isArray(anserJson.data)) {
            setAnsers(anserJson.data);
          }
          if (userJson.success && Array.isArray(userJson.data)) {
            setUsers(userJson.data);
          }
        }
      } catch (err: unknown) {
        if (isMounted) {
          const msg =
            err instanceof Error
              ? err.message
              : "সার্ভারের সাথে যোগাযোগ করা যাচ্ছে না।";
          setError(msg);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadInitialData();
    return () => {
      isMounted = false;
    };
  }, [API_URL]);

  const badgeBreakdown = useMemo(() => {
    const total = ansers.length;
    const orange = ansers.filter((a) => a.badgeType === "কমলা").length;
    const red = ansers.filter((a) => a.badgeType === "লাল").length;
    const green = ansers.filter((a) => a.badgeType === "সবুজ").length;
    const others = Math.max(0, total - orange - red - green);

    return [
      {
        label: "লাল ব্যাজ",
        count: red,
        barColor: "bg-rose-500",
        bgColor: "bg-rose-50",
        textColor: "text-rose-700",
      },
      {
        label: "কমলা ব্যাজ",
        count: orange,
        barColor: "bg-amber-500",
        bgColor: "bg-amber-50",
        textColor: "text-amber-800",
      },
      {
        label: "সবুজ ব্যাজ",
        count: green,
        barColor: "bg-emerald-500",
        bgColor: "bg-emerald-50",
        textColor: "text-emerald-800",
      },
      {
        label: "অন্যান্য ব্যাজ",
        count: others,
        barColor: "bg-slate-500",
        bgColor: "bg-slate-100",
        textColor: "text-slate-700",
      },
    ];
  }, [ansers]);

  const roleStats = useMemo(() => {
    const total = users.length;
    const admin = users.filter((u) => u.role === "admin").length;
    const groupleader = users.filter((u) => u.role === "groupleader").length;
    const assistantgroupleader = users.filter(
      (u) => u.role === "assistantgroupleader"
    ).length;
    const user = users.filter((u) => u.role === "user").length;

    return {
      total,
      admin,
      groupleader,
      assistantgroupleader,
      leadersTotal: groupleader + assistantgroupleader,
      user,
      items: [
        {
          label: "অ্যাডমিন",
          count: admin,
          barColor: "bg-[#073624]",
          textColor: "text-[#073624]",
        },
        {
          label: "গ্রুপ লিডার",
          count: groupleader,
          barColor: "bg-amber-500",
          textColor: "text-amber-800",
        },
        {
          label: "সহকারী গ্রুপ লিডার",
          count: assistantgroupleader,
          barColor: "bg-blue-500",
          textColor: "text-blue-700",
        },
        {
          label: "সাধারণ সদস্য",
          count: user,
          barColor: "bg-gray-500",
          textColor: "text-gray-700",
        },
      ],
    };
  }, [users]);

  const recentAnsers = useMemo(() => ansers.slice(0, 5), [ansers]);
  const recentUsers = useMemo(() => users.slice(0, 5), [users]);

  const quickActions = [
    {
      title: "সকল আনসার",
      subtitle: "সম্পাদনা ও তালিকা পরিচালনা",
      href: "/dashboard/admin/allanser",
      icon: Users,
      iconClass: "bg-emerald-100 text-[#073624]",
    },
    {
      title: "সকল ইউজার ও রোল",
      subtitle: "পদবী নির্ধারণ ও নিয়ন্ত্রণ",
      href: "/dashboard/admin/alluser",
      icon: UserCheck,
      iconClass: "bg-amber-100 text-amber-800",
    },
    {
      title: "রেজিস্টার প্রিন্ট (A4)",
      subtitle: "১৪ জন প্রতি পাতায় PDF শিট",
      href: "/allanser",
      icon: Printer,
      iconClass: "bg-rose-100 text-rose-700",
    },
    {
      title: "ক্যাম্প মিটিং ফরম",
      subtitle: "সুবিধা ও প্রস্তুতি আরজি",
      href: "/dashboard/admin/campmeeting",
      icon: FileText,
      iconClass: "bg-sky-100 text-sky-800",
    },
    {
      title: "আনসার বিদায়ের তালিকা",
      subtitle: "শিফট ও ক্যাম্প গোছানো হিসাব",
      href: "/dashboard/admin/ansarbiday",
      icon: ClipboardList,
      iconClass: "bg-indigo-100 text-indigo-800",
    },
    {
      title: "ক্যাম্প সরঞ্জাম তালিকা",
      subtitle: "ওরা, দা, কোদাল, খন্তা হিসাব",
      href: "/dashboard/admin/campitems",
      icon: Wrench,
      iconClass: "bg-teal-100 text-teal-800",
    },
  ];

  const todayDisplay = (() => {
    try {
      return new Date().toLocaleDateString("bn-BD", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return "";
    }
  })();

  return (
    <div className="space-y-6">
      {/* 1. Welcome Hero Header */}
      <div className="bg-gradient-to-r from-[#031d14] via-[#073624] to-[#042419] rounded-2xl p-5 sm:p-7 text-white shadow-lg border border-emerald-800/60 relative overflow-hidden">
        <div className="absolute -right-12 -top-12 w-56 h-56 bg-[#e5b144]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0c4831] border border-[#e5b144]/40 text-[#f5bf53] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>চন্দ্রপাড়া পাক দরবার শরীফ (দায়রা শরীফ - ০৫)</span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight">
              স্বাগতম, {currentUser?.name || "অ্যাডমিন"}
            </h1>

            <p className="text-xs sm:text-sm text-gray-200 max-w-2xl leading-relaxed">
              বিভাগীয় আনসার ডিভিশন, নিবন্ধিত ব্যবহারকারী, ক্যাম্প মিটিং এবং
              সরঞ্জাম ব্যবস্থাপনার সার্বিক পরিসংখ্যান ও দ্রুত নিয়ন্ত্রণ কেন্দ্র।
            </p>

            {todayDisplay && (
              <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-[#f5bf53]/90 pt-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>আজ: {todayDisplay}</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
            <Link
              href="/allanser"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#df9d1c] to-[#f5bf53] hover:from-[#f5bf53] hover:to-[#df9d1c] text-[#031d14] text-xs sm:text-sm font-bold shadow-md transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>রেজিস্টার প্রিন্ট</span>
            </Link>

            <button
              type="button"
              onClick={fetchOverviewData}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-emerald-600/50 text-white text-xs sm:text-sm font-semibold cursor-pointer transition-all disabled:opacity-50"
            >
              <RefreshCw
                className={`w-4 h-4 text-[#f5bf53] ${
                  loading ? "animate-spin" : ""
                }`}
              />
              <span>রিফ্রেশ</span>
            </button>
          </div>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" />
          <div className="text-xs sm:text-sm">
            <p className="font-semibold">{error}</p>
            <p className="mt-1 text-red-600 text-xs">
              নিশ্চিত করুন ব্যাকএন্ড সার্ভার পোর্ট ৫০০০-এ চালু আছে।
            </p>
          </div>
        </div>
      )}

      {/* 2. Top KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Link
          href="/dashboard/admin/allanser"
          className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex items-center gap-3.5 group"
        >
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#073624] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
            <Users className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-gray-500">মোট আনসার সদস্য</p>
            <p className="text-lg sm:text-2xl font-bold text-[#073624]">
              {loading ? "..." : `${toBnNumber(ansers.length)} জন`}
            </p>
          </div>
        </Link>

        <Link
          href="/dashboard/admin/alluser"
          className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-xs hover:border-amber-300 hover:shadow-md transition-all flex items-center gap-3.5 group"
        >
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-[#b65e12] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
            <UserCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-gray-500">মোট নিবন্ধিত ইউজার</p>
            <p className="text-lg sm:text-2xl font-bold text-[#b65e12]">
              {loading ? "..." : `${toBnNumber(roleStats.total)} জন`}
            </p>
          </div>
        </Link>

        <Link
          href="/dashboard/admin/alluser"
          className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-xs hover:border-blue-300 hover:shadow-md transition-all flex items-center gap-3.5 group"
        >
          <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
            <Award className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-gray-500">গ্রুপ ও সহঃ লিডার</p>
            <p className="text-lg sm:text-2xl font-bold text-blue-700">
              {loading ? "..." : `${toBnNumber(roleStats.leadersTotal)} জন`}
            </p>
          </div>
        </Link>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-gray-500">অ্যাডমিন সংখ্যা</p>
            <p className="text-lg sm:text-2xl font-bold text-emerald-800">
              {loading ? "..." : `${toBnNumber(roleStats.admin)} জন`}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Distribution Charts: Badge Breakdown & User Role Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Badge Distribution */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#073624]">
                ব্যাজ অনুযায়ী আনসার পরিসংখ্যান
              </h2>
              <p className="text-xs text-gray-500">
                সর্বমোট {toBnNumber(ansers.length)} জন আনসারের ব্যাজ বিন্যাস
              </p>
            </div>
            <Link
              href="/dashboard/admin/allanser"
              className="text-xs font-semibold text-[#073624] hover:text-[#b65e12] inline-flex items-center gap-1"
            >
              <span>তালিকা</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="py-10 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-[#073624]" />
            </div>
          ) : (
            <div className="space-y-3.5">
              {badgeBreakdown.map((item) => {
                const percent =
                  ansers.length > 0
                    ? Math.round((item.count / ansers.length) * 100)
                    : 0;
                return (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className={`font-semibold ${item.textColor}`}>
                        {item.label}
                      </span>
                      <span className="text-gray-700 font-medium">
                        {toBnNumber(item.count)} জন ({toBnNumber(percent)}%)
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.barColor} transition-all duration-500`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* User Role Distribution */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#073624]">
                ভূমিকা অনুযায়ী ইউজার পরিসংখ্যান
              </h2>
              <p className="text-xs text-gray-500">
                মোট {toBnNumber(roleStats.total)} জন ব্যবহারকারীর রোল বিন্যাস
              </p>
            </div>
            <Link
              href="/dashboard/admin/alluser"
              className="text-xs font-semibold text-[#073624] hover:text-[#b65e12] inline-flex items-center gap-1"
            >
              <span>ব্যবস্থাপনা</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="py-10 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-[#073624]" />
            </div>
          ) : (
            <div className="space-y-3.5">
              {roleStats.items.map((item) => {
                const percent =
                  roleStats.total > 0
                    ? Math.round((item.count / roleStats.total) * 100)
                    : 0;
                return (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className={`font-semibold ${item.textColor}`}>
                        {item.label}
                      </span>
                      <span className="text-gray-700 font-medium">
                        {toBnNumber(item.count)} জন ({toBnNumber(percent)}%)
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.barColor} transition-all duration-500`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 4. Quick Access Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-[#073624]">
            দ্রুত কার্যক্রম ও অফিসিয়াল ফরমসমূহ
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.href}
                href={action.href}
                className="group bg-white rounded-2xl p-4 border border-gray-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-xl ${action.iconClass} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#073624] truncate group-hover:text-[#0c5439]">
                      {action.title}
                    </h3>
                    <p className="text-xs text-gray-500 truncate">
                      {action.subtitle}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#073624] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* 5. Recent Ansars & Recent Users */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Recent Ansars */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#073624]">
                সাম্প্রতিক যুক্ত আনসার সদস্য
              </h2>
              <p className="text-xs text-gray-500">
                সর্বশেষ যুক্ত হওয়া ৫ জন আনসারের তথ্য
              </p>
            </div>
            <Link
              href="/dashboard/admin/allanser"
              className="text-xs font-semibold text-[#073624] hover:text-[#b65e12] inline-flex items-center gap-1"
            >
              <span>সব দেখুন</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="p-10 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-[#073624]" />
            </div>
          ) : recentAnsers.length === 0 ? (
            <div className="p-10 text-center text-xs text-gray-500">
              এখনও কোনো আনসার সদস্য যুক্ত করা হয়নি।
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {recentAnsers.map((anser) => (
                <div
                  key={anser._id}
                  className="p-3.5 sm:px-5 flex items-center justify-between gap-3 hover:bg-emerald-50/30 transition-colors"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-bold text-gray-900 truncate">
                        {anser.name}
                      </p>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getBadgePillClass(
                          anser.badgeType
                        )}`}
                      >
                        {anser.badgeType || "লাল"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-500 flex-wrap">
                      <span className="font-mono font-semibold text-[#073624]">
                        ব্যাজ: {anser.badgeNo}
                      </span>
                      {anser.mobile && (
                        <a
                          href={`tel:${anser.mobile}`}
                          className="inline-flex items-center gap-1 hover:text-[#073624] font-mono"
                        >
                          <Phone className="w-3 h-3" />
                          <span>{anser.mobile}</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p className="text-[11px] text-gray-500">
                      {formatDate(anser.createdAt)}
                    </p>
                    {anser.addedByName && (
                      <p className="text-[10px] text-gray-400 truncate max-w-[110px]">
                        {anser.addedByName}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Users */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#073624]">
                সাম্প্রতিক নিবন্ধিত ইউজার
              </h2>
              <p className="text-xs text-gray-500">
                সর্বশেষ সাইন-আপ করা ৫ জন ব্যবহারকারী
              </p>
            </div>
            <Link
              href="/dashboard/admin/alluser"
              className="text-xs font-semibold text-[#073624] hover:text-[#b65e12] inline-flex items-center gap-1"
            >
              <span>সব দেখুন</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="p-10 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-[#073624]" />
            </div>
          ) : recentUsers.length === 0 ? (
            <div className="p-10 text-center text-xs text-gray-500">
              এখনও কোনো ইউজার পাওয়া যায়নি।
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {recentUsers.map((u) => {
                const roleInfo = getRoleBadge(u.role);
                return (
                  <div
                    key={u._id}
                    className="p-3.5 sm:px-5 flex items-center justify-between gap-3 hover:bg-emerald-50/30 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-[#073624] text-[#e5b144] flex items-center justify-center font-bold text-xs flex-shrink-0">
                        {u.name?.charAt(0) || "U"}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate">
                          {u.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                          {u.email}
                        </p>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0 space-y-1">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold border ${roleInfo.className}`}
                      >
                        {roleInfo.label}
                      </span>
                      <p className="text-[10px] text-gray-400">
                        {formatDate(u.createdAt)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
