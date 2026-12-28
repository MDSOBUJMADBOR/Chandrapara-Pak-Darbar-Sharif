"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  Users,
  UserPlus,
  Award,
  RefreshCw,
  Loader2,
  AlertCircle,
  ArrowRight,
  Phone,
  Sparkles,
  Calendar,
  FileSpreadsheet,
  User,
  ClipboardCheck,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

interface AnsarItem {
  _id: string;
  name: string;
  mobile?: string;
  badgeNo: string;
  badgeType: string;
  idNo?: string;
  codeNo?: string;
  fatherName?: string;
  motherName?: string;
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

export default function GroupLeaderOverviewPage() {
  const { data: session, isPending: isSessionPending } =
    authClient.useSession();
  const currentUser = session?.user;
  const userEmail = currentUser?.email;
  const userRole = (currentUser as { role?: string } | undefined)?.role;

  const roleLabel =
    userRole === "assistantgroupleader"
      ? "সহকারী গ্রুপ লিডার"
      : "গ্রুপ লিডার";

  const [ansers, setAnsers] = useState<AnsarItem[]>([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const isLoading = isSessionPending || (Boolean(userEmail) && fetching);

  const fetchMyAnsers = async () => {
    if (!userEmail) return;
    try {
      setFetching(true);
      setError(null);
      const res = await fetch(
        `${API_URL}/api/anser?email=${encodeURIComponent(userEmail)}`,
        { cache: "no-store" }
      );

      if (!res.ok) {
        throw new Error(`সার্ভার এরর (${res.status})`);
      }

      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setAnsers(data.data);
      } else {
        throw new Error(data.message || "আনসারদের তথ্য পাওয়া যায়নি");
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "সার্ভারের সাথে যোগাযোগ করা যাচ্ছে না।";
      setError(msg);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (!userEmail) return;
    let isMounted = true;

    async function loadMyAnsers() {
      try {
        const res = await fetch(
          `${API_URL}/api/anser?email=${encodeURIComponent(userEmail as string)}`,
          { cache: "no-store" }
        );

        if (!res.ok) {
          throw new Error(`সার্ভার এরর (${res.status})`);
        }

        const data = await res.json();
        if (isMounted) {
          if (data.success && Array.isArray(data.data)) {
            setAnsers(data.data);
            setError(null);
          } else {
            setError(data.message || "আনসারদের তথ্য পাওয়া যায়নি");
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
          setFetching(false);
        }
      }
    }

    loadMyAnsers();
    return () => {
      isMounted = false;
    };
  }, [API_URL, userEmail]);

  const stats = useMemo(() => {
    const total = ansers.length;
    const orange = ansers.filter((a) => a.badgeType === "কমলা").length;
    const red = ansers.filter((a) => a.badgeType === "লাল").length;
    const green = ansers.filter((a) => a.badgeType === "সবুজ").length;
    const other = Math.max(0, total - orange - red);
    const nonRedOrangeGreen = Math.max(0, total - orange - red - green);

    return {
      total,
      orange,
      red,
      other,
      breakdown: [
        {
          label: "লাল ব্যাজ",
          count: red,
          barColor: "bg-rose-500",
          textColor: "text-rose-700",
        },
        {
          label: "কমলা ব্যাজ",
          count: orange,
          barColor: "bg-amber-500",
          textColor: "text-amber-800",
        },
        {
          label: "সবুজ ব্যাজ",
          count: green,
          barColor: "bg-emerald-500",
          textColor: "text-emerald-800",
        },
        {
          label: "অন্যান্য ব্যাজ",
          count: nonRedOrangeGreen,
          barColor: "bg-slate-500",
          textColor: "text-slate-700",
        },
      ],
    };
  }, [ansers]);

  const recentAnsers = useMemo(() => ansers.slice(0, 5), [ansers]);

  const quickActions = [
    {
      title: "নতুন আনসার যোগ করুন",
      subtitle: "ব্যাজ, আইডি ও পারিবারিক তথ্য এন্ট্রি",
      href: "/dashboard/groupleader/addanser",
      icon: UserPlus,
      iconClass: "bg-emerald-100 text-[#073624]",
    },
    {
      title: "আমার আনসার ব্যবস্থাপনা",
      subtitle: "তথ্য দেখা, সম্পাদনা ও সিরিয়াল সর্টিং",
      href: "/dashboard/groupleader/manageanser",
      icon: Users,
      iconClass: "bg-amber-100 text-amber-800",
    },
    {
      title: "সকল আনসার তালিকা",
      subtitle: "রেজিস্টার বইয়ে সকল আনসারদের তালিকা",
      href: "/allanser",
      icon: FileSpreadsheet,
      iconClass: "bg-sky-100 text-sky-800",
    },
    {
      title: "আমার প্রোফাইল",
      subtitle: "ব্যক্তিগত তথ্য ও অ্যাকাউন্ট সেটিংস",
      href: "/profile",
      icon: User,
      iconClass: "bg-rose-100 text-rose-700",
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
              <span>
                চন্দ্রপাড়া পাক দরবার শরীফ (দায়রা শরীফ - ০৫) • {roleLabel}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight">
              আসসালামু আলাইকুম, {currentUser?.name || roleLabel}
            </h1>

            <p className="text-xs sm:text-sm text-gray-200 max-w-2xl leading-relaxed">
              আপনার অধীনস্থ আনসার সদস্যদের তথ্য এন্ট্রি, ব্যাজ অনুযায়ী হিসাব ও
              তালিকা পরিচালনার সারসংক্ষেপ।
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
              href="/dashboard/groupleader/addanser"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#df9d1c] to-[#f5bf53] hover:from-[#f5bf53] hover:to-[#df9d1c] text-[#031d14] text-xs sm:text-sm font-bold shadow-md transition-all"
            >
              <UserPlus className="w-4 h-4" />
              <span>আনসার যোগ করুন</span>
            </Link>

            <button
              type="button"
              onClick={fetchMyAnsers}
              disabled={isLoading || !userEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-emerald-600/50 text-white text-xs sm:text-sm font-semibold cursor-pointer transition-all disabled:opacity-50"
            >
              <RefreshCw
                className={`w-4 h-4 text-[#f5bf53] ${
                  isLoading ? "animate-spin" : ""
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
          href="/dashboard/groupleader/manageanser"
          className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex items-center gap-3.5 group"
        >
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#073624] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
            <Users className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-gray-500">আমার মোট আনসার</p>
            <p className="text-lg sm:text-2xl font-bold text-[#073624]">
              {isLoading ? "..." : `${toBnNumber(stats.total)} জন`}
            </p>
          </div>
        </Link>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center flex-shrink-0">
            <Award className="w-5 h-5 text-amber-600" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-gray-500">কমলা ব্যাজ</p>
            <p className="text-lg sm:text-2xl font-bold text-amber-700">
              {isLoading ? "..." : `${toBnNumber(stats.orange)} জন`}
            </p>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center flex-shrink-0">
            <Award className="w-5 h-5 text-rose-600" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-gray-500">লাল ব্যাজ</p>
            <p className="text-lg sm:text-2xl font-bold text-rose-700">
              {isLoading ? "..." : `${toBnNumber(stats.red)} জন`}
            </p>
          </div>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
            <ClipboardCheck className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-gray-500">অন্যান্য ধরন</p>
            <p className="text-lg sm:text-2xl font-bold text-emerald-800">
              {isLoading ? "..." : `${toBnNumber(stats.other)} জন`}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Badge Breakdown & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Badge Breakdown (6 cols) */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-gray-200 shadow-xs p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#073624]">
                আমার যুক্তকৃত ব্যাজ পরিসংখ্যান
              </h2>
              <p className="text-xs text-gray-500">
                মোট {toBnNumber(stats.total)} জন আনসারের ব্যাজ অনুযায়ী বিন্যাস
              </p>
            </div>
            <Link
              href="/dashboard/groupleader/manageanser"
              className="text-xs font-semibold text-[#073624] hover:text-[#b65e12] inline-flex items-center gap-1"
            >
              <span>ব্যবস্থাপনা</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {isLoading ? (
            <div className="py-10 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-[#073624]" />
            </div>
          ) : (
            <div className="space-y-3.5">
              {stats.breakdown.map((item) => {
                const percent =
                  stats.total > 0
                    ? Math.round((item.count / stats.total) * 100)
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

        {/* Quick Actions Grid (6 cols) */}
        <div className="lg:col-span-6 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-[#073624]">
            দ্রুত কার্যক্রমসমূহ
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.href}
                  href={action.href}
                  className="group bg-white rounded-2xl p-4 border border-gray-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl ${action.iconClass} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}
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
      </div>

      {/* 4. Recently Added Ansars */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#073624]">
              সাম্প্রতিক যুক্তকৃত আনসার সদস্য
            </h2>
            <p className="text-xs text-gray-500">
              আপনার অ্যাকাউন্ট থেকে সর্বশেষ যুক্ত হওয়া ৫ জন আনসারের তথ্য
            </p>
          </div>
          <Link
            href="/dashboard/groupleader/manageanser"
            className="text-xs font-semibold text-[#073624] hover:text-[#b65e12] inline-flex items-center gap-1"
          >
            <span>সব দেখুন</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <div className="p-10 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-[#073624]" />
          </div>
        ) : recentAnsers.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <Users className="w-10 h-10 text-gray-300 mx-auto" />
            <p className="text-sm font-medium text-gray-600">
              আপনি এখনও কোনো আনসার সদস্য যুক্ত করেননি।
            </p>
            <Link
              href="/dashboard/groupleader/addanser"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#073624] text-white text-xs font-semibold hover:bg-[#0b4b33] transition-colors"
            >
              <UserPlus className="w-4 h-4 text-[#f5bf53]" />
              <span>প্রথম আনসার যোগ করুন</span>
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {recentAnsers.map((anser) => (
              <div
                key={anser._id}
                className="p-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:bg-emerald-50/30 transition-colors"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-bold text-gray-900">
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
                    {anser.idNo && (
                      <span className="font-mono uppercase">
                        আইডি: {anser.idNo}
                      </span>
                    )}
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

                <div className="text-left sm:text-right flex-shrink-0">
                  <p className="text-[11px] text-gray-500">
                    যুক্ত হয়েছে: {formatDate(anser.createdAt)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
