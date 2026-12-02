import React from "react";
import Link from "next/link";
import {
  Bell,
  Clock,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  CalendarDays,
  CheckCircle,
} from "lucide-react";

const notices = [
  {
    tag: "ওরস ও আনসার নিবন্ধন",
    title: "বিভাগীয় আনসার ডিভিশনের তথ্য হালনাগাদ চলছে",
    description:
      "সকল গ্রুপ লিডার ও সহকারী গ্রুপ লিডারগণকে স্বীয় বিভাগের আনসার সদস্যদের নাম, ব্যাজ নং, আইডি, কোড ও সঠিক মোবাইল নম্বর ড্যাশবোর্ডে এন্ট্রি ও যাচাই করার অনুরোধ করা হচ্ছে।",
    status: "চলমান",
  },
  {
    tag: "তাবাররুক ও মেহমানদারি",
    title: "সার্বক্ষণিক লঙ্গরখানা ও জিকির-আজকার",
    description:
      "দরবার শরীফে আগত সকল আশেকান ও মুসাফিরদের জন্য নিয়মিত তাবাররুক বিতরণ ও পাঁচ ওয়াক্ত নামাজ শেষে জিকির-আজকার অনুষ্ঠিত হচ্ছে।",
    status: "নিয়মিত",
  },
  {
    tag: "প্রশাসনিক নির্দেশনা",
    title: "অফিসিয়াল রেজিস্টার তালিকা সংগ্রহ",
    description:
      "প্রশাসনিক কাজের প্রয়োজনে অনুমোদিত অ্যাডমিন প্যানেল থেকে বিভাগীয় আনসারদের ১৪-সদস্যের অফিসিয়াল A4 প্রিন্ট শিট ও PDF সংগ্রহ করা যাবে।",
    status: "সক্রিয়",
  },
];

const dailyRoutine = [
  { label: "পাঁচ ওয়াক্ত ফরজ নামাজ ও দোয়া", time: "নিয়মিত জামাত" },
  { label: "জিকির-আজকার ও খতমে খাজেগান", time: "ফজর ও মাগরিব বাদ" },
  { label: "লঙ্গরখানা ও তাবাররুক বিতরণ", time: "সার্বক্ষণিক উন্মুক্ত" },
  { label: "আশেকান ও মেহমান অভ্যর্থনা", time: "২৪ ঘণ্টা খেদমত" },
];

const NoticeSection = () => {
  return (
    <section
      id="notice"
      className="w-full py-14 sm:py-20 bg-white scroll-mt-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Column: Notices & Announcements (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[#b65e12] text-xs font-semibold mb-2">
                  <Bell className="w-3.5 h-3.5" />
                  <span>দরবার নোটিশ ও ঘোষণা</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#073624]">
                  সাম্প্রতিক বিজ্ঞপ্তি ও নির্দেশনা
                </h2>
              </div>

              <Link
                href="/allanser"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#073624] hover:text-[#b65e12] transition-colors"
              >
                <span>আনসার তালিকা দেখুন</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-4">
              {notices.map((notice) => (
                <div
                  key={notice.title}
                  className="p-5 rounded-2xl bg-emerald-50/40 hover:bg-emerald-50/80 border border-emerald-100 hover:border-emerald-300/80 transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#b65e12] bg-amber-50 border border-amber-200/80 px-2.5 py-0.5 rounded-full">
                      <CalendarDays className="w-3 h-3" />
                      {notice.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-white border border-emerald-200 px-2.5 py-0.5 rounded-full">
                      <CheckCircle className="w-3 h-3" />
                      {notice.status}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#073624] mb-1.5">
                    {notice.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {notice.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Daily Routine & Complex Location Card (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            {/* Daily Spiritual Schedule Card */}
            <div className="rounded-2xl bg-[#073624] text-white p-6 shadow-lg shadow-emerald-950/15 border border-[#0e4d35]">
              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-emerald-800/70">
                <div className="w-10 h-10 rounded-xl bg-[#0c4b34] border border-[#e5b144]/40 text-[#f5bf53] flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold">
                    দরবার শরীফের দৈনন্দিন আমল
                  </h3>
                  <p className="text-xs text-gray-300">
                    আধ্যাত্মিক পরিবেশ ও সার্বক্ষণিক মেহমানদারি
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {dailyRoutine.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 py-2 border-b border-emerald-800/40 last:border-b-0 text-xs sm:text-sm"
                  >
                    <span className="text-gray-100 font-medium">
                      {item.label}
                    </span>
                    <span className="text-[#f5bf53] font-semibold text-xs whitespace-nowrap">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location & Contact Info Card */}
            <div className="rounded-2xl bg-slate-50 border border-gray-200 p-6 space-y-4">
              <h3 className="text-base sm:text-lg font-bold text-[#073624]">
                দরবার শরীফের অবস্থান ও যোগাযোগ
              </h3>

              <div className="space-y-3 text-xs sm:text-sm text-gray-700">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#073624] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#073624]">
                      দরবার শরীফ কমপ্লেক্স
                    </p>
                    <p className="text-gray-600">
                      চন্দ্রপাড়া, সদরপুর, ফরিদপুর-৭৮২২, বাংলাদেশ
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 text-[#b65e12] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>+৮৮০ ১৭XX-XXXXXX</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 text-[#073624] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <a
                    href="mailto:info@chandraparadarbar.com"
                    className="hover:text-[#073624] hover:underline"
                  >
                    info@chandraparadarbar.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NoticeSection;
