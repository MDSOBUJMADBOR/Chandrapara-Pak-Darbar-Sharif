import React from "react";
import { BookOpen, Sparkles, ScrollText, Quote, CheckCircle2 } from "lucide-react";

const quranVerses = [
  {
    reference: "সূরা ইউনুস (১০: ৬২–৬৪)",
    arabic:
      "أَلَا إِنَّ أَوْلِيَاءَ اللَّهِ لَا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ ۝ الَّذِينَ آمَنُوا وَكَانُوا يَتَّقُونَ ۝ لَهُمُ الْبُشْرَىٰ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ",
    translation:
      "“সাবধান! নিশ্চয়ই আল্লাহর অলী (বন্ধু)-দের কোনো ভয় নেই এবং তারা চিন্তিতও হবে না। যারা ঈমান এনেছে এবং তাকওয়া (আল্লাহভীতি) অবলম্বন করে চলেছে। তাদের জন্য দুনিয়ার জীবনে এবং আখিরাতে সুসংবাদ রয়েছে।”",
  },
  {
    reference: "সূরা আল-আনফাল (৮: ৩৪)",
    arabic: "إِنْ أَوْلِيَاؤُهُ إِلَّا الْمُتَّقُونَ",
    translation:
      "“তাঁর (আল্লাহর) অলী তো কেবল মুত্তাকীগণই (যারা আল্লাহকে ভয় করে ও তাঁর বিধান মেনে চলে)।”",
  },
  {
    reference: "সূরা আল-মায়েদা (৫: ৫৫)",
    arabic:
      "إِنَّمَا وَلِيُّكُمُ اللَّهُ وَرَسُولُهُ وَالَّذِينَ آمَنُوا الَّذِينَ يُقِيمُونَ الصَّلَاةَ وَيُؤْتُونَ الزَّكَاةَ وَهُمْ رَاكِعُونَ",
    translation:
      "“তোমাদের প্রকৃত বন্ধু তো কেবল আল্লাহ, তাঁর রাসূল এবং সেইসব ঈমানদার, যারা সালাত কায়েম করে, যাকাত আদায় করে এবং আল্লাহর সমীপে বিনয়াবনত থাকে।”",
  },
];

const hadithNarrations = [
  {
    title: "হাদীসে কুদসী: অলীর মর্যাদা ও আল্লাহর নৈকট্য",
    source: "সহীহ বুখারী, হাদীস নং ৬৫০২",
    narrator: "হযরত আবূ হুরায়রা (রা.) থেকে বর্ণিত",
    text: "আল্লাহ তা‘আলা ইরশাদ করেন— “যে ব্যক্তি আমার কোনো অলীর সাথে শত্রুতা পোষণ করে, আমি তার বিরুদ্ধে যুদ্ধ ঘোষণা করি। আমার বান্দা ফরজ ইবাদতের মাধ্যমে যে নৈকট্য অর্জন করে, তার চেয়ে প্রিয় কোনো আমল আমার কাছে নেই। আর আমার বান্দা নফল ইবাদতের মাধ্যমে আমার এত নিকটবর্তী হতে থাকে যে, শেষ পর্যন্ত আমি তাকে ভালোবাসতে শুরু করি। যখন আমি তাকে ভালোবাসি, তখন আমি তার কান, চোখ, হাত ও পা হয়ে যাই... সে আমার কাছে চাইলে আমি অবশ্যই তাকে দান করি।”",
  },
  {
    title: "আসমান ও জমিনে আল্লাহর প্রিয় বান্দার গ্রহণযোগ্যতা",
    source: "সহীহ বুখারী (৩২০৯) ও সহীহ মুসলিম (২৬৩৭)",
    narrator: "হযরত আবূ হুরায়রা (রা.) থেকে বর্ণিত",
    text: "রাসূলুল্লাহ (সা.) বলেন— “আল্লাহ তা‘আলা যখন কোনো বান্দাকে ভালোবাসেন, তখন জিবরাঈল (আ.)-কে ডেকে বলেন: নিশ্চয়ই আল্লাহ অমুক ব্যক্তিকে ভালোবাসেন, অতএব তুমিও তাকে ভালোবাসো। তখন জিবরাঈল (আ.) আসমানবাসীদের মাঝে ঘোষণা করে দেন। ফলে আসমানবাসীরা তাকে ভালোবাসেন এবং পৃথিবীতেও মানুষের অন্তরে তার জন্য গ্রহণযোগ্যতা স্থাপন করে দেওয়া হয়।”",
  },
  {
    title: "আল্লাহর সন্তুষ্টির জন্য ভালোবাসা ও নূরের মিম্বর",
    source: "সুনানে আবূ দাউদ, হাদীস নং ৩৫২৭",
    narrator: "হযরত উমর ইবনুল খাত্তাব (রা.) থেকে বর্ণিত",
    text: "রাসূলুল্লাহ (সা.) বলেন— “আল্লাহর বান্দাদের মধ্যে এমন কিছু মানুষ আছেন, যারা নবী নন এবং শহীদও নন, কিন্তু কিয়ামতের দিন আল্লাহর নিকট তাদের মর্যাদা দেখে নবী ও শহীদগণও প্রশংসায় ঈর্ষান্বিত হবেন। তারা কোনো রক্তের সম্পর্ক বা পার্থিব স্বার্থ ছাড়াই কেবল আল্লাহর সন্তুষ্টির জন্য একে অপরকে ভালোবাসে। তাদের মুখমণ্ডল হবে নূরানী এবং তারা নূরের মিম্বরের ওপর উপবিষ্ট থাকবে।”",
  },
  {
    title: "বিনয়ী ও দোয়া কবুল হওয়া প্রিয় বান্দা",
    source: "সহীহ মুসলিম, হাদীস নং ২৬২২",
    narrator: "হযরত আবূ হুরায়রা (রা.) থেকে বর্ণিত",
    text: "রাসূলুল্লাহ (সা.) বলেন— “অনেক এলোমেলো চুল ও ধূলিমলিন দেহের অধিকারী বিনয়ী মানুষ (যারা দুনিয়ার দৃষ্টিতে নগণ্য) এমন আছেন, যাদেরকে মানুষ দরজা থেকে ফিরিয়ে দেয়, অথচ তারা আল্লাহর নামে কোনো শপথ করলে (দোয়া করলে) আল্লাহ তা অবশ্যই পূর্ণ করে দেন।”",
  },
];

const coreTakeaways = [
  "বিশুদ্ধ ঈমান ও তাকওয়া (আল্লাহভীতি)",
  "শরিয়ত ও সুন্নাহর পরিপূর্ণ অনুসরণ",
  "ফরজ ও অধিক পরিমাণে নফল ইবাদত এবং জিকির",
  "বিনয়, আত্মশুদ্ধি ও কেবল আল্লাহর সন্তুষ্টির জন্য ভালোবাসা",
];

const AwliyaQuranHadithSection = () => {
  return (
    <section
      id="awliya"
      className="relative w-full py-14 sm:py-20 bg-gradient-to-b from-amber-50/40 via-[#fcfaf4] to-emerald-50/30 border-t border-amber-200/60 overflow-hidden scroll-mt-20"
    >
      {/* Subtle Ambient Islamic Glow */}
      <div className="absolute top-12 left-0 w-80 h-80 bg-amber-200/20 rounded-full blur-3xl pointer-events-none -translate-x-1/2" />
      <div className="absolute bottom-12 right-0 w-80 h-80 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none translate-x-1/2" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-amber-300/70 text-[#b65e12] text-xs sm:text-sm font-semibold shadow-xs">
            <BookOpen className="w-4 h-4 text-[#073624]" />
            <span>কুরআন ও হাদীসের আলোকে অলী-আল্লাহ</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#073624] leading-snug">
            আউলিয়ায়ে কিরামের পরিচয়, গুণাবলি ও মর্যাদা
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            পবিত্র কুরআনুল কারীম ও সহীহ হাদীস শরীফে আল্লাহর প্রিয় বান্দা তথা
            অলী-আল্লাহদের যে মর্যাদা ও বৈশিষ্ট্যের কথা বর্ণিত হয়েছে।
          </p>
        </div>

        {/* Part 1: Quranic Verses Grid */}
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-[#073624] text-[#f5bf53] flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#073624]">
                পবিত্র কুরআনের বাণী
              </h3>
              <p className="text-xs text-gray-500">
                অলী-আল্লাহদের প্রতি আল্লাহর ঘোষণা ও সুসংবাদ
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {quranVerses.map((verse) => (
              <div
                key={verse.reference}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-amber-200/80 shadow-sm hover:shadow-md hover:border-[#e5b144] transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 border-b border-amber-100 pb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#073624] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                      {verse.reference}
                    </span>
                    <Quote className="w-4 h-4 text-[#e5b144] flex-shrink-0" />
                  </div>

                  {/* Arabic Text */}
                  <p
                    dir="rtl"
                    lang="ar"
                    className="text-right text-lg sm:text-xl leading-[2] font-semibold text-[#073624] bg-amber-50/40 rounded-xl p-3.5 border border-amber-100/80"
                  >
                    {verse.arabic}
                  </p>

                  {/* Bengali Translation */}
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                    {verse.translation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Authentic Hadiths Grid */}
        <div className="mb-10">
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 border border-amber-300 text-[#b65e12] flex items-center justify-center shadow-xs">
              <ScrollText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#073624]">
                সহীহ হাদীস শরীফের বাণী
              </h3>
              <p className="text-xs text-gray-500">
                হাদীসে কুদসী ও রাসূলুল্লাহ (সা.)-এর পবিত্র বিবরণ
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {hadithNarrations.map((hadith) => (
              <div
                key={hadith.title}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-emerald-100 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#b65e12] bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                    {hadith.source}
                  </span>
                  <span className="text-[11px] text-gray-500 font-medium">
                    {hadith.narrator}
                  </span>
                </div>

                <h4 className="text-base sm:text-lg font-bold text-[#073624]">
                  {hadith.title}
                </h4>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-justify">
                  {hadith.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Banner: Key Conditions */}
        <div className="rounded-2xl bg-[#073624] text-white p-5 sm:p-7 border border-[#0e4e35] shadow-md">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#f5bf53] uppercase tracking-wide">
                কুরআন ও হাদীসের সারসংক্ষেপ
              </p>
              <h3 className="text-lg sm:text-xl font-bold">
                অলী-আল্লাহ হওয়ার মূল ভিত্তিসমূহ
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 flex-1 lg:max-w-3xl">
              {coreTakeaways.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2 bg-[#0a442e]/80 border border-emerald-700/60 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-gray-100"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#f5bf53] flex-shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwliyaQuranHadithSection;
