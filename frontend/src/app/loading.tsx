import React from "react";
import Image from "next/image";

export default function Loading() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 py-16 bg-gradient-to-b from-emerald-50/40 via-white to-emerald-50/30">
      <div className="relative flex items-center justify-center mb-6">
        {/* Outer Rotating Glowing Ring */}
        <div className="absolute w-28 h-28 rounded-full border-2 border-dashed border-[#e5b144] animate-spin [animation-duration:8s] opacity-75" />

        {/* Pulsing Concentric Ring */}
        <div className="absolute w-24 h-24 rounded-full border-2 border-t-[#073a27] border-r-[#073a27] border-b-transparent border-l-transparent animate-spin [animation-duration:1.5s]" />

        {/* Soft Background Emerald Glow */}
        <div className="absolute w-20 h-20 bg-emerald-400/20 rounded-full blur-xl animate-pulse" />

        {/* Center Logo */}
        <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg border-2 border-[#e5b144] bg-amber-50 relative z-10">
          <Image
            src="/img/logo.jpg"
            alt="চন্দ্রপাড়া পাক দরবার শরীফ লোগো"
            width={64}
            height={64}
            className="w-full h-full object-cover"
            priority
          />
        </div>
      </div>

      {/* Spiritual Header */}
      <span className="text-[#b65e12] text-xs sm:text-sm font-semibold tracking-wider mb-1.5">
        বিসমিল্লাহির রাহমানির রাহিম
      </span>

      {/* Main Loading Title */}
      <h2 className="text-xl sm:text-2xl font-bold text-[#073624] tracking-tight mb-2">
        তথ্য লোড হচ্ছে...
      </h2>

      {/* Subtitle */}
      <p className="text-gray-600 text-xs sm:text-sm max-w-sm text-center mb-6 leading-relaxed">
        চন্দ্রপাড়া পাক দরবার শরীফের অফিসিয়াল পোর্টালে অনুগ্রহ করে কিছুক্ষণ অপেক্ষা করুন।
      </p>

      {/* Animated Gradient Progress Bar */}
      <div className="w-44 sm:w-56 h-1.5 bg-gray-200/80 rounded-full overflow-hidden relative shadow-inner">
        <div className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-[#073a27] via-[#e5b144] to-[#073a27] rounded-full animate-[progress_1.4s_ease-in-out_infinite]" />
      </div>

      <style>{`
        @keyframes progress {
          0% { left: -50%; }
          100% { left: 100%; }
        }
      `}</style>
    </div>
  );
}
