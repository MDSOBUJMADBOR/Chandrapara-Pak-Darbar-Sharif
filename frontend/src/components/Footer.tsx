"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronRight,
  ArrowUp,
  Calendar,
  Sparkles,
} from "lucide-react";

const Footer = () => {
  const pathname = usePathname();

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Do not show public Footer on dashboard pages
  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  const quickLinks = [
    { title: "প্রধান পাতা", href: "/" },
    { title: "দরবার পরিচিতি", href: "/about" },
    { title: "প্রতিষ্ঠাতা পীর কেবলা", href: "/founder" },
    { title: "শিক্ষা ও আমল", href: "/teachings" },
    { title: "বাৎসরিক ওরস শরীফ", href: "/urs" },
    { title: "সকল আনসার", href: "/allanser" },
  ];

  const spiritualActivities = [
    { title: "বাৎসরিক ওরস মোবারক ও কুলখানি", href: "/urs" },
    { title: "দৈনন্দিন জিকির-আজকার ও খতম", href: "/teachings" },
    { title: "লঙ্গরখানা ও তাবাররুক সেবা", href: "/#langar" },
    { title: "তাযকিয়ায়ে নফস ও আত্মশুদ্ধি", href: "/teachings" },
    { title: "এতিম ও দুঃস্থ কল্যাণ ফান্ড", href: "/#welfare" },
    { title: "দরবার নোটিশ ও সংবাদ", href: "/#notice" },
  ];

  return (
    <footer className="w-full bg-[#031d14] text-gray-300 relative border-t border-[#0e4b33]/60 overflow-hidden">
      {/* Decorative Golden Top Line */}
      <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#e5b144] to-transparent opacity-75" />

      {/* Background Decorative Islamic Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#0a4831]/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0a4831]/20 rounded-full blur-3xl pointer-events-none translate-y-1/2" />

      {/* 1. Spiritual Quote / Headline Banner */}
      <div className="border-b border-[#0f3d2a]/80 bg-[#021811]/70">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#073a27] border border-[#e5b144]/30 flex items-center justify-center flex-shrink-0 text-[#e5b144]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-semibold text-base sm:text-lg">
                  নকশবন্দিয়া মোজাদ্দেদিয়া তরিকার মহান আধ্যাত্মিক মারকায
                </p>
                <p className="text-xs sm:text-sm text-[#e5b144]/90">
                  শরিয়ত ও সুন্নাহর পরিপূর্ণ অনুসরণে আত্মশুদ্ধি ও খোদাভীতি অর্জন
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/urs"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#073a27] hover:bg-[#0c4e35] text-[#e5b144] hover:text-white border border-[#e5b144]/40 text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>বাৎসরিক ওরস শরীফ</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Footer Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Brand & About (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 border-2 border-[#e5b144] shadow-md bg-amber-50">
                <Image
                  src="/img/logo.jpg"
                  alt="চন্দ্রপাড়া পাক দরবার শরীফ লোগো"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-white font-bold text-xl sm:text-2xl leading-tight tracking-tight">
                  চন্দ্রপাড়া পাক দরবার শরীফ
                </h3>
                <p className="text-[#e5b144] text-xs sm:text-sm font-semibold tracking-wide">
                  সদরপুর, ফরিদপুর, বাংলাদেশ
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-300/90 leading-relaxed text-justify">
              মোজাদ্দেদে যামান হযরত শাহ্ সূফী সৈয়দ আবুল ফজল সুলতান আহমদ চন্দ্রপুরী নকশবন্দী মোজাদ্দেদী (রহ.) কর্তৃক প্রতিষ্ঠিত নকশবন্দিয়া মোজাদ্দেদিয়া তরিকার এক পুণ্যভূমি। এখানে মানুষকে অন্তরের জিকির, আত্মশুদ্ধি, কোরআন-সুন্নাহ মোতাবেক জীবনযাপন ও মানবসেবার শিক্ষা প্রদান করা হয়।
            </p>

            {/* Social / Information Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1.5 rounded-lg bg-[#073624] border border-[#0e4e34] text-[#e5b144] text-xs font-semibold">
                প্রতিষ্ঠাতা: হযরত চন্দ্রপুরী পীর কেবলা (রহ.)
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-[#073624] border border-[#0e4e34] text-gray-200 text-xs font-medium">
                গদীনশীন: শাহ্ সূফী সৈয়দ কামরুজ্জামান
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-bold text-base sm:text-lg border-b border-[#0f3d2a] pb-2 inline-block">
              প্রয়োজনীয় লিংক
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-gray-300 hover:text-[#e5b144] hover:translate-x-1 transition-all duration-150"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#e5b144]/70" />
                    <span>{link.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Spiritual Activities (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-bold text-base sm:text-lg border-b border-[#0f3d2a] pb-2 inline-block">
              কার্যক্রম ও খেদমত
            </h4>
            <ul className="space-y-2.5 text-sm">
              {spiritualActivities.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-gray-300 hover:text-[#e5b144] hover:translate-x-1 transition-all duration-150"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#e5b144]/70" />
                    <span>{item.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Location (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-base sm:text-lg border-b border-[#0f3d2a] pb-2 inline-block">
              যোগাযোগ ও অবস্থান
            </h4>
            <div className="space-y-3.5 text-xs sm:text-sm">
              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#073a27] border border-[#0e4e34] flex items-center justify-center flex-shrink-0 text-[#e5b144] mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-white">দরবার শরীফ কমপ্লেক্স</p>
                  <p className="text-gray-300">চন্দ্রপাড়া, সদরপুর, ফরিদপুর-৭৮২২, বাংলাদেশ</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#073a27] border border-[#0e4e34] flex items-center justify-center flex-shrink-0 text-[#e5b144]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <a
                    href="tel:+8801700000000"
                    className="hover:text-[#e5b144] transition-colors"
                  >
                    +৮৮০ ১৭XX-XXXXXX
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#073a27] border border-[#0e4e34] flex items-center justify-center flex-shrink-0 text-[#e5b144]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <a
                    href="mailto:info@chandraparadarbar.com"
                    className="hover:text-[#e5b144] transition-colors"
                  >
                    info@chandraparadarbar.com
                  </a>
                </div>
              </div>

              {/* Service Hours */}
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-[#073a27] border border-[#0e4e34] flex items-center justify-center flex-shrink-0 text-[#e5b144]">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-gray-300">সার্বক্ষণিক তাবাররুক ও খেদমত উন্মুক্ত</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Bar: Copyright & Scroll to Top */}
      <div className="border-t border-[#0e3b29] bg-[#02140e]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            {/* Copyright */}
            <div className="text-center sm:text-left">
              <p>
                © 2026 <strong>চন্দ্রপাড়া পাক দরবার শরীফ</strong>।
              </p>

            </div>

            {/* Scroll To Top Button */}
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#073a27] hover:bg-[#0c4e35] text-[#e5b144] hover:text-white border border-[#e5b144]/30 text-xs font-semibold transition-all duration-200 cursor-pointer shadow-sm group"
                aria-label="Scroll to top"
              >
                <span>উপরে উঠুন</span>
                <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;