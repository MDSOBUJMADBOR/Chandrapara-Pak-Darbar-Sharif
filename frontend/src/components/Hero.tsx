"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Users,
  ShieldCheck,
  Calendar,
  HeartHandshake,
  ArrowRight,
  Sparkles,
  MapPin,
  LogIn,
  LayoutDashboard,
  CheckCircle2,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

const HeroSection = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#021810] via-[#042419] to-[#02160f] text-white pt-6 pb-12 sm:pt-10 sm:pb-16 md:pt-14 md:pb-20">
      {/* Decorative Background Lighting & Islamic Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] sm:w-[900px] h-[350px] sm:h-[450px] bg-gradient-to-b from-emerald-600/15 via-[#e5b144]/10 to-transparent rounded-full blur-3xl pointer-events-none -translate-y-1/3" />
      <div className="absolute -bottom-24 -left-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-[#e5b144]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle Geometric Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #e5b144 1px, transparent 0)`,
          backgroundSize: "28px 28px",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headline, Description & Call-to-Actions (7 Cols) */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-5 sm:space-y-6">
            {/* Top Spiritual Tag / Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a3827]/90 border border-[#e5b144]/40 text-[#f5bf53] shadow-md shadow-black/20 text-xs sm:text-sm font-medium backdrop-blur-xs animate-in fade-in duration-500">
              <Sparkles className="w-4 h-4 text-[#e5b144] animate-pulse" />
              <span>নকশবন্দিয়া মোজাদ্দেদিয়া তরিকার মহান আধ্যাত্মিক মারকায</span>
            </div>

            {/* Main Title */}
            <div className="space-y-2">
              <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-[46px] xl:text-5xl font-extrabold tracking-tight text-white leading-[1.25] sm:leading-[1.2]">
                চন্দ্রপাড়া পাক দরবার শরীফ
                <span className="block mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#f5bf53] via-[#f7d679] to-[#df9d1c] text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold">
                  শান্তি, আত্মশুদ্ধি ও দ্বীনি খেদমতের পূণ্যভূমি
                </span>
              </h1>
            </div>

            {/* Subtitle Description */}
            <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              সুন্নতে নববীর পূর্ণ অনুসরণে আত্মশুদ্ধি, তরিকতের রূহানী তালিম, বাৎসরিক ওরস
              মোবারক ও বিভাগীয় আনসার ডিভিশনের সুশৃঙ্খল স্বেচ্ছাসেবার পবিত্র মিলনকেন্দ্র।
            </p>

            {/* Key Service Highlights Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 text-xs sm:text-sm text-gray-200 pt-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.2 rounded-lg bg-emerald-950/60 border border-emerald-800/60">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#e5b144]" />
                <span>সুশৃঙ্খল আনসার ডিভিশন</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.2 rounded-lg bg-emerald-950/60 border border-emerald-800/60">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#e5b144]" />
                <span>সার্বক্ষণিক লঙ্গরখানা সেবা</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.2 rounded-lg bg-emerald-950/60 border border-emerald-800/60">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#e5b144]" />
                <span>বাৎসরিক ওরস শরীফ</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              {/* Primary Button: View All Ansar Register */}
              <Link
                href="/allanser"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#df9d1c] via-[#f5bf53] to-[#df9d1c] hover:from-[#f5bf53] hover:to-[#f0b230] text-[#031d14] font-bold text-sm sm:text-base shadow-lg shadow-[#df9d1c]/25 hover:shadow-[#df9d1c]/40 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Users className="w-5 h-5 text-[#031d14]" />
                <span>বিভাগীয় আনসার তালিকা</span>
                <ArrowRight className="w-4 h-4 ml-0.5" />
              </Link>

              {/* Secondary Button: Dashboard or Login */}
              {user ? (
                <Link
                  href="/dashboard"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#093524] hover:bg-[#0e4832] text-white hover:text-[#f5bf53] border border-emerald-700/60 font-semibold text-sm sm:text-base transition-all duration-200 shadow-md shadow-black/20 cursor-pointer"
                >
                  <LayoutDashboard className="w-4 h-4 text-[#e5b144]" />
                  <span>ড্যাশবোর্ডে প্রবেশ</span>
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#093524] hover:bg-[#0e4832] text-white hover:text-[#f5bf53] border border-emerald-700/60 font-semibold text-sm sm:text-base transition-all duration-200 shadow-md shadow-black/20 cursor-pointer"
                >
                  <LogIn className="w-4 h-4 text-[#e5b144]" />
                  <span>লগইন করুন</span>
                </Link>
              )}

              {/* Location Tag */}
              <div className="flex items-center gap-1.5 text-xs text-gray-400 sm:ml-1 pt-1 sm:pt-0">
                <MapPin className="w-4 h-4 text-[#e5b144] flex-shrink-0" />
                <span>সদরপুর, ফরিদপুর</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Emblem & Feature Badges (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative mt-6 lg:mt-0">
            {/* Glowing Golden Circle Backdrop */}
            <div className="relative w-64 h-64 xs:w-72 xs:h-72 sm:w-80 sm:h-80 md:w-92 md:h-92 flex items-center justify-center">
              {/* Outer Golden Pulsing Rings */}
              <div className="absolute inset-0 rounded-full border border-[#e5b144]/30 animate-pulse" />
              <div className="absolute inset-3 sm:inset-4 rounded-full border border-emerald-500/30" />
              <div className="absolute inset-8 sm:inset-10 rounded-full bg-gradient-to-br from-[#073624]/80 to-[#021810]/95 backdrop-blur-md shadow-2xl shadow-emerald-950/60" />

              {/* Main Circular Logo Emblem */}
              <div className="relative z-10 w-44 h-44 xs:w-48 xs:h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-[#e5b144] shadow-2xl shadow-[#e5b144]/20 group hover:scale-105 transition-transform duration-500 bg-amber-50">
                <Image
                  src="/img/logo.jpg"
                  alt="চন্দ্রপাড়া পাক দরবার শরীফ লোগো"
                  width={240}
                  height={240}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>

              {/* Floating Badge 1: আনসার খেদমত (Top Left) */}
              <div className="absolute -top-2 -left-2 sm:top-2 sm:left-0 z-20 bg-[#072d1f]/95 border border-[#e5b144]/50 rounded-xl p-2.5 sm:p-3 shadow-xl backdrop-blur-sm flex items-center gap-2.5 animate-bounce [animation-duration:4s]">
                <div className="w-8 h-8 rounded-lg bg-[#df9d1c] text-[#031d14] flex items-center justify-center font-bold">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-gray-300 leading-none">ডিভিশন</p>
                  <p className="text-xs sm:text-sm font-bold text-white">আনসার খেদমত</p>
                </div>
              </div>

              {/* Floating Badge 2: বার্ষিক ওরস মোবারক (Bottom Right) */}
              <div className="absolute -bottom-3 -right-2 sm:bottom-3 sm:right-0 z-20 bg-[#072d1f]/95 border border-[#e5b144]/50 rounded-xl p-2.5 sm:p-3 shadow-xl backdrop-blur-sm flex items-center gap-2.5 animate-bounce [animation-duration:5s]">
                <div className="w-8 h-8 rounded-lg bg-[#0e5338] text-[#f5bf53] border border-[#e5b144]/30 flex items-center justify-center font-bold">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-gray-300 leading-none">মহামিলন</p>
                  <p className="text-xs sm:text-sm font-bold text-[#f5bf53]">বার্ষিক ওরস শরীফ</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Feature Stats Grid */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-[#0e4832]/60 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          <div className="bg-[#05291c]/70 hover:bg-[#073624]/80 border border-emerald-900/60 rounded-xl p-3.5 sm:p-4 text-center transition-colors">
            <div className="w-8 h-8 rounded-full bg-emerald-900/60 text-[#f5bf53] mx-auto flex items-center justify-center mb-2">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <p className="text-base sm:text-xl font-bold text-white">আনসার ডিভিশন</p>
            <p className="text-[11px] sm:text-xs text-gray-400 mt-0.5">শৃঙ্খলা ও নিরাপত্তা ব্যবস্থাপনা</p>
          </div>

          <div className="bg-[#05291c]/70 hover:bg-[#073624]/80 border border-emerald-900/60 rounded-xl p-3.5 sm:p-4 text-center transition-colors">
            <div className="w-8 h-8 rounded-full bg-emerald-900/60 text-[#f5bf53] mx-auto flex items-center justify-center mb-2">
              <Calendar className="w-4 h-4" />
            </div>
            <p className="text-base sm:text-xl font-bold text-white">বাৎসরিক ওরস</p>
            <p className="text-[11px] sm:text-xs text-gray-400 mt-0.5">লাখো আশেকানের সমাবেশ</p>
          </div>

          <div className="bg-[#05291c]/70 hover:bg-[#073624]/80 border border-emerald-900/60 rounded-xl p-3.5 sm:p-4 text-center transition-colors">
            <div className="w-8 h-8 rounded-full bg-emerald-900/60 text-[#f5bf53] mx-auto flex items-center justify-center mb-2">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <p className="text-base sm:text-xl font-bold text-white">লঙ্গরখানা সেবা</p>
            <p className="text-[11px] sm:text-xs text-gray-400 mt-0.5">সার্বক্ষণিক মেহমানদারি ও তাবাররুক</p>
          </div>

          <div className="bg-[#05291c]/70 hover:bg-[#073624]/80 border border-emerald-900/60 rounded-xl p-3.5 sm:p-4 text-center transition-colors">
            <div className="w-8 h-8 rounded-full bg-emerald-900/60 text-[#f5bf53] mx-auto flex items-center justify-center mb-2">
              <Sparkles className="w-4 h-4" />
            </div>
            <p className="text-base sm:text-xl font-bold text-white">রূহানী তালীম</p>
            <p className="text-[11px] sm:text-xs text-gray-400 mt-0.5">জিকির-আজকার ও আত্মশুদ্ধি</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
