import React from "react";
import {
  BookOpen,
  Compass,
  Heart,
  Shield,
  Sparkles,
  Award,
  UserCheck,
} from "lucide-react";

const spiritualPillars = [
  {
    title: "শরিয়ত ও সুন্নাহর অনুসরণ",
    description:
      "পবিত্র কুরআন ও সুন্নতে নববীর পূর্ণ অনুসরণের মাধ্যমে দৈনন্দিন জীবনের প্রতিটি আমল পরিশুদ্ধ করা।",
    icon: BookOpen,
    accent: "bg-emerald-100 text-[#073624]",
  },
  {
    title: "কলবী জিকির ও মোরাকাবা",
    description:
      "নকশবন্দিয়া মোজাদ্দেদিয়া তরিকার নিসবত অনুযায়ী নিরব ও অন্তরের জিকিরের মাধ্যমে আল্লাহর নৈকট্য লাভ।",
    icon: Sparkles,
    accent: "bg-amber-100 text-amber-800",
  },
  {
    title: "তাযকিয়ায়ে নফস (আত্মশুদ্ধি)",
    description:
      "অন্তরের কালিমা, অহংকার ও হিংসা দূর করে বিনয়, তাকওয়া এবং উত্তম চরিত্র গঠন করা।",
    icon: Heart,
    accent: "bg-rose-100 text-rose-700",
  },
  {
    title: "খেদমতে খালক ও মানবসেবা",
    description:
      "মেহমানদারি, অসহায়-দুঃস্থ মানুষের কল্যাণ এবং সুশৃঙ্খল স্বেচ্ছাসেবার মাধ্যমে মানবতার সেবা করা।",
    icon: Shield,
    accent: "bg-teal-100 text-teal-800",
  },
];

const DarbarAboutSection = () => {
  return (
    <section
      id="about"
      className="relative w-full py-14 sm:py-20 bg-gradient-to-b from-white via-emerald-50/30 to-white overflow-hidden"
    >
      {/* Subtle Background Accent */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-100/50 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-100/40 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Darbar Heritage & Leadership */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#073624] text-xs sm:text-sm font-semibold">
              <Compass className="w-4 h-4 text-[#b65e12]" />
              <span>দরবার পরিচিতি ও আধ্যাত্মিক ঐতিহ্য</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#073624] leading-snug">
              নকশবন্দিয়া মোজাদ্দেদিয়া তরিকার এক পবিত্র রূহানী কেন্দ্র
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify">
              মোজাদ্দেদে যামান হযরত শাহ্ সূফী সৈয়দ আবুল ফজল সুলতান আহমদ চন্দ্রপুরী
              নকশবন্দী মোজাদ্দেদী (রহ.) কর্তৃক প্রতিষ্ঠিত{" "}
              <strong className="text-[#073624] font-semibold">
                চন্দ্রপাড়া পাক দরবার শরীফ
              </strong>{" "}
              সত্য, শান্তি ও আধ্যাত্মিক হেদায়াতের এক উজ্জ্বল আলোকবর্তিকা। যুগ যুগ ধরে
              এখানে আগত আশেকান ও মুরিদানদের অন্তরের জিকির, আত্মশুদ্ধি এবং শরিয়ত ও
              সুন্নাহর আলোকে জীবন পরিচালনার দীক্ষা দেওয়া হয়ে থাকে।
            </p>

            {/* Lineage / Key Personalities Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-sm hover:shadow-md hover:border-emerald-300/80 transition-all">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-[#073624] text-[#f5bf53] flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-[#b65e12] uppercase tracking-wide">
                      প্রতিষ্ঠাতা পীর কেবলা
                    </p>
                    <h3 className="text-sm font-bold text-[#073624]">
                      হযরত চন্দ্রপুরী (রহ.)
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  হযরত শাহ্ সূফী সৈয়দ আবুল ফজল সুলতান আহমদ চন্দ্রপুরী নকশবন্দী
                  মোজাদ্দেদী (রহ.)
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-amber-200/70 shadow-sm hover:shadow-md hover:border-amber-300 transition-all">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-[#b65e12] flex items-center justify-center flex-shrink-0">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-[#b65e12] uppercase tracking-wide">
                      বর্তমান গদীনশীন পীর
                    </p>
                    <h3 className="text-sm font-bold text-[#073624]">
                      শাহ্ সূফী সৈয়দ কামরুজ্জামান
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  সুযোগ্য তত্ত্বাবধানে দরবার শরীফের সকল দ্বীনি ও মানবকল্যাণমূলক
                  খেদমত পরিচালিত হচ্ছে।
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Four Core Spiritual Teachings */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-5 sm:p-7 border border-emerald-100 shadow-lg shadow-emerald-950/5">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#073624]">
                    শিক্ষা ও আদর্শের মূল স্তম্ভসমূহ
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    শরিয়ত, তরিকত ও মানবতার সমন্বিত অনুশীলন
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[#b65e12] text-xs font-semibold hidden xs:inline-flex">
                  ৪ মূলনীতি
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {spiritualPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="p-4 rounded-2xl bg-slate-50/70 hover:bg-emerald-50/60 border border-gray-100 hover:border-emerald-200 transition-all duration-200 group"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl ${pillar.accent} flex items-center justify-center mb-3 group-hover:scale-105 transition-transform`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-[#073624] mb-1.5">
                        {pillar.title}
                      </h4>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DarbarAboutSection;
