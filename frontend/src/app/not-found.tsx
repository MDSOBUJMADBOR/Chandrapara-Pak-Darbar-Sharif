"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Home, BookOpen, Compass, ChevronRight } from "lucide-react";

export default function NotFound() {
  const helpfulLinks = [
    { title: "দরবার পরিচিতি", href: "/about" },
    { title: "প্রতিষ্ঠাতা পীর", href: "/founder" },
    { title: "শিক্ষা ও আমল", href: "/teachings" },
    { title: "বাৎসরিক ওরস", href: "/urs" },
  ];

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-b from-emerald-50/40 via-white to-emerald-50/30 px-4 py-16">
      <div className="w-full max-w-xl text-center">
        {/* Top Logo / Badge */}
        <div className="inline-flex items-center justify-center mb-6 relative">
          <div className="w-20 h-20 rounded-full overflow-hidden shadow-lg border-2 border-[#e5b144] bg-amber-50 relative z-10">
            <Image
              src="/img/logo.jpg"
              alt="চন্দ্রপাড়া পাক দরবার শরীফ লোগো"
              width={80}
              height={80}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <div className="absolute -inset-2 bg-emerald-300/30 rounded-full blur-md" />
        </div>

        {/* 404 Huge Stylized Number */}
        <div className="relative mb-3">
          <span className="text-7xl sm:text-8xl md:text-9xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-[#073624] via-[#0d593c] to-[#b65e12] select-none">
            ৪০৪
          </span>
          <span className="block text-xs uppercase font-bold tracking-widest text-[#b65e12] -mt-2 sm:-mt-4">
            Error 404 • Page Not Found
          </span>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-bold text-[#073624] tracking-tight mb-3">
          পৃষ্ঠাটি খুঁজে পাওয়া যায়নি
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base text-gray-600 max-w-md mx-auto mb-8 leading-relaxed">
          দুঃখিত, আপনি যে পৃষ্ঠাটি খুঁজছেন তার ঠিকানা পরিবর্তিত হয়েছে অথবা পৃষ্ঠাটি বর্তমানে উপলব্ধ নেই।
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#073a27] to-[#0c4e35] hover:from-[#094831] hover:to-[#0f5c3f] shadow-md shadow-emerald-950/20 hover:shadow-lg transition-all duration-200 active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>হোমপেজে ফিরে যান</span>
          </Link>

          <Link
            href="/allanser"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm sm:text-base font-semibold text-[#073624] border border-[#073624]/30 hover:border-[#073624] hover:bg-[#073624] hover:text-white transition-all duration-200 bg-white shadow-xs"
          >
            <BookOpen className="w-4 h-4" />
            <span>সকল আনসার দেখুন</span>
          </Link>
        </div>

        {/* Helpful Links Box */}
        <div className="bg-white/80 backdrop-blur-xs rounded-xl p-5 border border-emerald-900/10 shadow-sm max-w-md mx-auto text-left">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-[#073624]" />
            <span>দরবারের প্রয়োজনীয় লিংকসমূহ</span>
          </p>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {helpfulLinks.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="inline-flex items-center gap-1 text-gray-700 hover:text-[#073624] hover:font-semibold py-1 transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5 text-[#b65e12]" />
                <span>{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
