import React from "react";
import Link from "next/link";
import {
  Users,
  Printer,
  BadgeCheck,
  UserPlus,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
} from "lucide-react";

const AnsarShowcaseSection = () => {
  return (
    <section className="relative w-full py-14 sm:py-20 bg-gradient-to-br from-[#031d14] via-[#062d20] to-[#02160f] text-white overflow-hidden">
      {/* Decorative Lighting */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-[#e5b144]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Content (6 cols) */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a3827] border border-[#e5b144]/40 text-[#f5bf53] text-xs sm:text-sm font-semibold">
              <BadgeCheck className="w-4 h-4 text-[#e5b144]" />
              <span>বিভাগীয় আনসার ডিভিশন ও ডিজিটাল রেজিস্ট্রি</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold leading-snug">
              সুশৃঙ্খল আনসার ব্যবস্থাপনা ও{" "}
              <span className="text-[#f5bf53]">অফিসিয়াল প্রিন্ট সিস্টেম</span>
            </h2>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              দরবার শরীফের বাৎসরিক ওরস ও মাহফিলগুলোতে শৃঙ্খলা রক্ষায় নিয়োজিত বিভাগীয়
              আনসার সদস্যদের সকল তথ্য এখন এক ক্লিকেই সংরক্ষণ ও তদারকি করা যায়। আসল
              রেজিস্টার খাতার ছকের সাথে মিল রেখে প্রতি পাতায় ১৪ জনের তালিকা প্রিন্ট বা
              PDF ডাউনলোড করার আধুনিক ব্যবস্থা রয়েছে।
            </p>

            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-200 pt-1">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#f5bf53] flex-shrink-0 mt-0.5" />
                <span>
                  কমলা ও লাল ব্যাজ ক্যাটাগরি অনুযায়ী আলাদা অনুসন্ধান এবং স্বাভাবিক
                  সিরিয়াল বিন্যাস
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#f5bf53] flex-shrink-0 mt-0.5" />
                <span>
                  প্রতি পাতায় ঠিক ১৪ জন করে আনসারের নাম, ব্যাজ, আইডি, কোড ও মোবাইল সহ
                  A4 প্রিন্ট ফরম্যাট
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#f5bf53] flex-shrink-0 mt-0.5" />
                <span>
                  গ্রুপ লিডার, সহকারী গ্রুপ লিডার ও অ্যাডমিনের মাধ্যমে নিরাপদ রোল-ভিত্তিক
                  ডাটা এন্ট্রি
                </span>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3">
              <Link
                href="/allanser"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#df9d1c] to-[#f5bf53] hover:from-[#f5bf53] hover:to-[#df9d1c] text-[#031d14] font-bold text-sm shadow-lg shadow-[#df9d1c]/20 transition-all"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>রেজিস্টার তালিকা দেখুন</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-emerald-600/50 text-white font-semibold text-sm transition-all"
              >
                <UserPlus className="w-4 h-4 text-[#f5bf53]" />
                <span>সদস্য হিসেবে যুক্ত হোন</span>
              </Link>
            </div>
          </div>

          {/* Right Cards (6 cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#083424]/90 border border-emerald-700/50 rounded-2xl p-5 space-y-3 hover:border-[#e5b144]/50 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-orange-500/20 border border-orange-400/40 text-orange-300 flex items-center justify-center">
                <BadgeCheck className="w-6 h-6" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                কমলা ও লাল ব্যাজ বিন্যাস
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                ব্যাজ নং ও ধরন (কমলা/লাল) অনুযায়ী প্রতিটি আনসারের কোড নং ও আইডি নং
                নিখুঁতভাবে সংরক্ষিত থাকে।
              </p>
            </div>

            <div className="bg-[#083424]/90 border border-emerald-700/50 rounded-2xl p-5 space-y-3 hover:border-[#e5b144]/50 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-[#e5b144]/20 border border-[#e5b144]/40 text-[#f5bf53] flex items-center justify-center">
                <Printer className="w-6 h-6" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                ১৪ জন প্রতি পাতা প্রিন্ট
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                শুধুমাত্র অনুমোদিত অ্যাডমিন সরাসরি A4 পেজে ছবির মতো রেজিস্টার খাতা
                প্রিন্ট ও PDF করতে পারেন।
              </p>
            </div>

            <div className="bg-[#083424]/90 border border-emerald-700/50 rounded-2xl p-5 space-y-3 hover:border-[#e5b144]/50 transition-colors sm:col-span-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      লিডার ও অ্যাডমিন ড্যাশবোর্ড
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 mt-1 leading-relaxed">
                      মোবাইল ও ডেস্কটপ থেকে যেকোনো সময় নতুন আনসার যোগ, তথ্য সংশোধন ও
                      সদস্যদের তালিকা পরিচালনা করা সহজ।
                    </p>
                  </div>
                </div>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0c4b34] hover:bg-[#116345] border border-emerald-500/40 text-[#f5bf53] text-xs font-semibold whitespace-nowrap transition-colors"
                >
                  <span>প্যানেলে প্রবেশ</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnsarShowcaseSection;
