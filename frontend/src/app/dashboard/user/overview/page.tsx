"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  User,
  Mail,
  ShieldCheck,
  MapPin,
  Calendar,
  FileText,
  Users,
  MessageSquareQuote,
  Printer,
  Sparkles,
  ArrowRight,
  Clock,
  BadgeCheck,
  PenLine,
  Loader2,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const getRoleLabel = (role?: string) => {
  switch (role) {
    case "admin":
      return "অ্যাডমিন";
    case "groupleader":
      return "গ্রুপ লিডার";
    case "assistantgroupleader":
      return "সহকারী গ্রুপ লিডার";
    default:
      return "সাধারণ সদস্য";
  }
};

const formatDateBn = (dateInput?: string | Date) => {
  if (!dateInput) return "নিবন্ধিত";
  try {
    return new Date(dateInput).toLocaleDateString("bn-BD", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "নিবন্ধিত";
  }
};

export default function UserOverviewPage() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user as
    | {
        id?: string;
        name?: string;
        email?: string;
        image?: string | null;
        role?: string;
        createdAt?: string | Date;
      }
    | undefined;

  const [dayraInfo, setDayraInfo] = useState("দায়রা শরীফ - ০৫");
  const [districtInfo, setDistrictInfo] = useState("");
  const [isEditingDayra, setIsEditingDayra] = useState(false);

  const memberCode = user?.id
    ? `CPD-${user.id.slice(-6).toUpperCase()}`
    : "CPD-MEMBER";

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

  const quickServices = [
    {
      title: "সকল আবেদন ফরম",
      subtitle: "৯টি অফিসিয়াল ফরম পূরণ ও PDF ডাউনলোড",
      href: "/allform",
      icon: FileText,
      iconClass: "bg-emerald-100 text-[#073624]",
    },
    {
      title: "সকল আনসার তালিকা",
      subtitle: "বিভাগীয় আনসার ডিভিশনের তালিকা দেখুন",
      href: "/allanser",
      icon: Users,
      iconClass: "bg-amber-100 text-amber-800",
    },
    {
      title: "মতামত ও রিভিউ",
      subtitle: "দরবার ও সেবার বিষয়ে আপনার মতামত জানান",
      href: "/dashboard/user/review",
      icon: MessageSquareQuote,
      iconClass: "bg-sky-100 text-sky-800",
    },
    {
      title: "আমার প্রোফাইল",
      subtitle: "নাম, ছবি ও ব্যক্তিগত তথ্য হালনাগাদ করুন",
      href: "/profile",
      icon: User,
      iconClass: "bg-rose-100 text-rose-700",
    },
  ];

  const dailySchedule = [
    { title: "পাঁচ ওয়াক্ত নামাজ ও দোয়া", time: "নিয়মিত জামাত" },
    { title: "জিকির-আজকার ও খতমে খাজেগান", time: "ফজর ও মাগরিব বাদ" },
    { title: "লঙ্গরখানা ও তাবাররুক সেবা", time: "সার্বক্ষণিক উন্মুক্ত" },
  ];

  const handlePrintCard = () => {
    window.print();
  };

  if (isPending) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#073624] mb-3" />
        <p className="text-sm text-gray-600">ড্যাশবোর্ড লোড হচ্ছে...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 print:m-0 print:p-0">
      {/* Print Styles for Digital Member Card */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @page {
          size: A4 portrait;
          margin: 0;
        }
        @media print {
          html, body, main {
            display: block !important;
            height: auto !important;
            min-height: 0 !important;
            overflow: visible !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          header,
          footer,
          aside,
          .Toastify,
          .no-print,
          .no-print * {
            display: none !important;
          }
          .member-card-print-area {
            width: 100% !important;
            padding: 25mm 15mm !important;
            display: flex !important;
            justify-content: center !important;
          }
          .member-card-box {
            width: 100% !important;
            max-width: 145mm !important;
            box-shadow: none !important;
          }
        }
      `,
        }}
      />

      {/* 1. Welcome Banner (Hidden on Print) */}
      <div className="bg-gradient-to-r from-[#031d14] via-[#073624] to-[#042419] rounded-2xl p-5 sm:p-7 text-white shadow-lg border border-emerald-800/60 relative overflow-hidden no-print">
        <div className="absolute -right-12 -top-12 w-56 h-56 bg-[#e5b144]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0c4831] border border-[#e5b144]/40 text-[#f5bf53] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                চন্দ্রপাড়া পাক দরবার শরীফ ({dayraInfo}) •{" "}
                {getRoleLabel(user?.role)}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight">
              আসসালামু আলাইকুম, {user?.name || "সম্মানিত সদস্য"}
            </h1>

            <p className="text-xs sm:text-sm text-gray-200 max-w-2xl leading-relaxed">
              চন্দ্রপাড়া পাক দরবার শরীফের পোর্টালে আপনাকে স্বাগতম। এখান থেকে
              আপনার ডিজিটাল সদস্য পরিচয় কার্ড, প্রয়োজনীয় আবেদন ফরম ও আনসার তালিকা
              সহজেই ব্যবহার করতে পারবেন।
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
              href="/allform"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#df9d1c] to-[#f5bf53] hover:from-[#f5bf53] hover:to-[#df9d1c] text-[#031d14] text-xs sm:text-sm font-bold shadow-md transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>আবেদন ফরমসমূহ</span>
            </Link>

            <Link
              href="/profile"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-emerald-600/50 text-white text-xs sm:text-sm font-semibold transition-all"
            >
              <User className="w-4 h-4 text-[#f5bf53]" />
              <span>প্রোফাইল</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Digital Member Card + Quick Info Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Digital Member Identity Card (7 Cols) */}
        <div className="xl:col-span-7 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 no-print">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#073624] flex items-center gap-2">
                <BadgeCheck className="w-5 h-5 text-[#e5b144]" />
                <span>ডিজিটাল সদস্য পরিচয় কার্ড (Member Card)</span>
              </h2>
              <p className="text-xs text-gray-500">
                আপনার নাম, ছবি, ইমেইল ও দায়রা তথ্য সংবলিত অফিসিয়াল ডিজিটাল কার্ড
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsEditingDayra((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-[#8a460b] text-xs font-semibold cursor-pointer transition-colors"
              >
                <PenLine className="w-3.5 h-3.5" />
                <span>দায়রা/জেলা পরিবর্তন</span>
              </button>

              <button
                type="button"
                onClick={handlePrintCard}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#073624] hover:bg-[#0b4b33] text-white text-xs font-semibold shadow-xs cursor-pointer transition-colors"
              >
                <Printer className="w-3.5 h-3.5 text-[#f5bf53]" />
                <span>কার্ড প্রিন্ট / PDF</span>
              </button>
            </div>
          </div>

          {/* Optional Dayra / District Quick Edit */}
          {isEditingDayra && (
            <div className="bg-white rounded-xl border border-amber-200 p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs no-print">
              <div>
                <label className="block font-medium text-gray-700 mb-1">
                  দায়রা / শাখার নাম
                </label>
                <input
                  type="text"
                  value={dayraInfo}
                  onChange={(e) => setDayraInfo(e.target.value)}
                  placeholder="উদাঃ দায়রা শরীফ - ০৫"
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
                />
              </div>
              <div>
                <label className="block font-medium text-gray-700 mb-1">
                  জেলা / ঠিকানা (ঐচ্ছিক)
                </label>
                <input
                  type="text"
                  value={districtInfo}
                  onChange={(e) => setDistrictInfo(e.target.value)}
                  placeholder="উদাঃ সদরপুর, ফরিদপুর"
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
                />
              </div>
            </div>
          )}

          {/* The Digital Member Card */}
          <div className="member-card-print-area">
            <div className="member-card-box relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#031d14] via-[#073624] to-[#042419] text-white shadow-xl border-2 border-[#e5b144]/70">
              {/* Subtle Islamic Dot Pattern */}
              <div
                className="absolute inset-0 opacity-[0.06] pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, #e5b144 1px, transparent 0)",
                  backgroundSize: "20px 20px",
                }}
              />

              {/* Top Invocations Ribbon */}
              <div className="relative z-10 px-4 sm:px-6 py-2 bg-[#02150e]/90 border-b border-[#e5b144]/40 flex items-center justify-between text-[11px] sm:text-xs text-[#f5bf53] font-medium">
                <span>ইয়া আল্লাহ্!</span>
                <span>ইয়া রাহমানু!!</span>
                <span>ইয়া রাহীম!!!</span>
              </div>

              {/* Card Header: Emblem & Darbar Title */}
              <div className="relative z-10 px-4 sm:px-6 py-4 border-b border-emerald-800/70 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#e5b144] bg-amber-50 flex-shrink-0 shadow-md">
                    <Image
                      src="/img/logo.jpg"
                      alt="চন্দ্রপাড়া পাক দরবার শরীফ লোগো"
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <h3 className="text-sm sm:text-base font-bold text-white leading-tight">
                        চন্দ্রপাড়া পাক দরবার শরীফ
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-[#e5b144]/20 border border-[#e5b144]/60 text-[#f5bf53] text-[10px] font-bold whitespace-nowrap">
                        {dayraInfo || "দায়রা শরীফ - ০৫"}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-300 truncate mt-0.5">
                      সদরপুর, ফরিদপুর, বাংলাদেশ
                    </p>
                  </div>
                </div>

                <div className="text-right hidden xs:block flex-shrink-0">
                  <p className="text-[10px] uppercase tracking-wider text-gray-300">
                    সদস্য আইডি
                  </p>
                  <p className="text-xs sm:text-sm font-mono font-bold text-[#f5bf53]">
                    {memberCode}
                  </p>
                </div>
              </div>

              {/* Card Body: Member Photo + Details */}
              <div className="relative z-10 p-4 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
                {/* Member Photo */}
                <div className="flex flex-col items-center gap-2 flex-shrink-0">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-[#e5b144] bg-[#0a452f] shadow-lg flex items-center justify-center">
                    {user?.image ? (
                      <Image
                        src={user.image}
                        alt={user.name || "সদস্যের ছবি"}
                        width={112}
                        height={112}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl sm:text-4xl font-extrabold text-[#f5bf53]">
                        {user?.name?.charAt(0)?.toUpperCase() || "U"}
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-900/90 border border-[#e5b144]/40 text-[#f5bf53] text-[10px] font-semibold">
                    <ShieldCheck className="w-3 h-3" />
                    {getRoleLabel(user?.role)}
                  </span>
                </div>

                {/* Member Information */}
                <div className="flex-1 w-full space-y-2.5 text-center sm:text-left min-w-0">
                  <div>
                    <p className="text-[11px] text-[#f5bf53]/90 font-medium">
                      সদস্যের পূর্ণ নাম
                    </p>
                    <h4 className="text-lg sm:text-xl font-extrabold text-white truncate">
                      {user?.name || "নাম পাওয়া যায়নি"}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                    <div className="bg-[#042419]/80 border border-emerald-800/70 rounded-xl px-3 py-2 flex items-center gap-2 justify-center sm:justify-start min-w-0">
                      <Mail className="w-3.5 h-3.5 text-[#f5bf53] flex-shrink-0" />
                      <div className="min-w-0 text-left">
                        <p className="text-[10px] text-gray-400">ইমেইল</p>
                        <p className="font-medium text-gray-100 truncate">
                          {user?.email || "-"}
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#042419]/80 border border-emerald-800/70 rounded-xl px-3 py-2 flex items-center gap-2 justify-center sm:justify-start min-w-0">
                      <MapPin className="w-3.5 h-3.5 text-[#f5bf53] flex-shrink-0" />
                      <div className="min-w-0 text-left">
                        <p className="text-[10px] text-gray-400">দায়রা তথ্য</p>
                        <p className="font-semibold text-[#f5bf53] truncate">
                          {dayraInfo || "দায়রা শরীফ - ০৫"}
                          {districtInfo.trim() ? ` • ${districtInfo.trim()}` : ""}
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#042419]/80 border border-emerald-800/70 rounded-xl px-3 py-2 flex items-center gap-2 justify-center sm:justify-start min-w-0">
                      <BadgeCheck className="w-3.5 h-3.5 text-[#f5bf53] flex-shrink-0" />
                      <div className="min-w-0 text-left">
                        <p className="text-[10px] text-gray-400">সদস্য কোড</p>
                        <p className="font-mono font-bold text-gray-100 truncate">
                          {memberCode}
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#042419]/80 border border-emerald-800/70 rounded-xl px-3 py-2 flex items-center gap-2 justify-center sm:justify-start min-w-0">
                      <Calendar className="w-3.5 h-3.5 text-[#f5bf53] flex-shrink-0" />
                      <div className="min-w-0 text-left">
                        <p className="text-[10px] text-gray-400">যোগদান</p>
                        <p className="font-medium text-gray-100 truncate">
                          {formatDateBn(user?.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Bottom Footer Strip */}
              <div className="relative z-10 px-4 sm:px-6 py-2.5 bg-gradient-to-r from-[#df9d1c] via-[#f5bf53] to-[#df9d1c] text-[#031d14] flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                <span>নকশবন্দিয়া মোজাদ্দেদিয়া তরিকার পুণ্যভূমি</span>
                <span>ডিজিটাল সদস্য পরিচয়পত্র</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Quick Services & Daily Routine (5 Cols, Hidden on Print) */}
        <div className="xl:col-span-5 space-y-5 no-print">
          {/* Quick Services */}
          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-[#073624]">
              প্রয়োজনীয় সেবাসমূহ
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-3">
              {quickServices.map((service) => {
                const Icon = service.icon;
                return (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="group bg-white rounded-2xl p-3.5 sm:p-4 border border-gray-200 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl ${service.iconClass} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-[#073624] truncate group-hover:text-[#0c5439]">
                          {service.title}
                        </h3>
                        <p className="text-xs text-gray-500 truncate">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#073624] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Daily Spiritual Schedule */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-5 space-y-3">
            <div className="flex items-center gap-2.5 pb-2.5 border-b border-gray-100">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#073624] flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#073624]">
                  দরবার শরীফের দৈনন্দিন আমল ও সেবা
                </h3>
                <p className="text-[11px] text-gray-500">
                  চন্দ্রপাড়া, সদরপুর, ফরিদপুর-৭৮২২
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {dailySchedule.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between gap-2 text-xs py-1.5 border-b border-gray-100 last:border-b-0"
                >
                  <span className="text-gray-700 font-medium">
                    {item.title}
                  </span>
                  <span className="text-[#b65e12] font-semibold whitespace-nowrap">
                    {item.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
