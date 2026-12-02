import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Utensils,
  Calendar,
  HandHeart,
  BookOpenCheck,
  Database,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const services = [
  {
    id: "ansar-division",
    title: "বিভাগীয় আনসার ডিভিশন",
    description:
      "ওরস মোবারক ও সকল মাহফিলে আগত আশেকানদের নিরাপত্তা, শৃঙ্খলা এবং পথনির্দেশনায় নিয়োজিত সুশৃঙ্খল স্বেচ্ছাসেবক দল।",
    icon: ShieldCheck,
    href: "/allanser",
    linkLabel: "আনসার তালিকা দেখুন",
    badge: "শৃঙ্খলা ও সেবা",
    iconClass: "bg-[#073624] text-[#f5bf53]",
  },
  {
    id: "langar",
    title: "লঙ্গরখানা ও তাবাররুক সেবা",
    description:
      "দরবার শরীফে আগত প্রতিটি মেহমান, জাকেরান ও আশেকানের জন্য দিনরাত সার্বক্ষণিক পবিত্র তাবাররুক ও আতিথেয়তার সুব্যবস্থা।",
    icon: Utensils,
    href: "/#notice",
    linkLabel: "সেবার বিস্তারিত",
    badge: "সার্বক্ষণিক উন্মুক্ত",
    iconClass: "bg-amber-100 text-[#b65e12]",
  },
  {
    id: "urs",
    title: "বাৎসরিক ওরস মোবারক ও কুলখানি",
    description:
      "প্রতি বছর দেশ-বিদেশ থেকে আগত লাখো ভক্ত-আশেকানের উপস্থিতিতে কুরআন খতম, জিকির-আজকার ও আখেরি মোনাজাত অনুষ্ঠিত হয়।",
    icon: Calendar,
    href: "/#notice",
    linkLabel: "ওরস তথ্য জানুন",
    badge: "মহামিলন",
    iconClass: "bg-emerald-100 text-emerald-800",
  },
  {
    id: "welfare",
    title: "এতিম ও দুঃস্থ কল্যাণ ফান্ড",
    description:
      "সমাজের অসহায়, এতিম ও দরিদ্র মানুষের শিক্ষা, চিকিৎসা ও মৌলিক মানবিক সহায়তায় দরবার শরীফের কল্যাণমূলক কার্যক্রম।",
    icon: HandHeart,
    href: "/#notice",
    linkLabel: "মানবকল্যাণ",
    badge: "সামাজিক খেদমত",
    iconClass: "bg-rose-100 text-rose-700",
  },
  {
    id: "zikir",
    title: "দৈনন্দিন জিকির-আজকার ও খতম",
    description:
      "মসজিদ ও খানকা শরীফে নিয়মিত পাঁচ ওয়াক্ত নামাজ, খতমে খাজেগান, তিলাওয়াত ও আত্মশুদ্ধিমূলক তালীম পরিচালনা।",
    icon: BookOpenCheck,
    href: "/#about",
    linkLabel: "আমল ও শিক্ষা",
    badge: "রূহানী তালীম",
    iconClass: "bg-sky-100 text-sky-800",
  },
  {
    id: "digital-registry",
    title: "ডিজিটাল আনসার রেজিস্ট্রি পোর্টাল",
    description:
      "গ্রুপ লিডার ও অ্যাডমিনদের মাধ্যমে আনসার সদস্যদের ব্যাজ নম্বর, কোড ও পরিচয় অনলাইন ডাটাবেজে নিবন্ধন এবং প্রিন্ট সুবিধা।",
    icon: Database,
    href: "/dashboard",
    linkLabel: "ড্যাশবোর্ডে যান",
    badge: "ডিজিটাল সেবা",
    iconClass: "bg-indigo-100 text-indigo-800",
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative w-full py-14 sm:py-20 bg-slate-50 border-y border-emerald-100/80"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-200 text-[#073624] text-xs sm:text-sm font-semibold shadow-xs">
            <Sparkles className="w-4 h-4 text-[#e5b144]" />
            <span>কার্যক্রম ও খেদমতসমূহ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#073624]">
            দ্বীনি তালীম ও মানবসেবার সমন্বিত প্রয়াস
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            চন্দ্রপাড়া পাক দরবার শরীফে সারা বছরব্যাপী পরিচালিত প্রধান আধ্যাত্মিক ও
            সেবামূলক কার্যক্রমসমূহ।
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                id={service.id}
                className="group bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs hover:shadow-lg hover:border-emerald-300 transition-all duration-200 flex flex-col justify-between scroll-mt-24"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl ${service.iconClass} flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-[#073624] border border-emerald-100 text-[11px] font-semibold">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#073624] mb-2 group-hover:text-[#0c5439] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-gray-100">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#073624] hover:text-[#b65e12] transition-colors"
                  >
                    <span>{service.linkLabel}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
