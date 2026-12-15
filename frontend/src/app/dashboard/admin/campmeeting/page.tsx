"use client";

import React, { useState } from "react";
import {
  Printer,
  PenLine,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  FileText,
  Lock,
  Loader2,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

interface CampMeetingFormState {
  date: string;
  division: string;
  advantages: string[];
  preparations: string[];
  signatoryTitle: string;
}

const initialState: CampMeetingFormState = {
  date: "",
  division: "",
  advantages: ["", "", "", "", ""],
  preparations: ["", "", "", "", ""],
  signatoryTitle: "",
};

export default function CampMeetingPage() {
  const { data: session, isPending } = authClient.useSession();
  const userRole = (session?.user as { role?: string } | undefined)?.role;
  const isAdmin = userRole === "admin";

  const [formData, setFormData] = useState<CampMeetingFormState>(initialState);
  const [showFillPanel, setShowFillPanel] = useState(false);

  const handleListChange = (
    field: "advantages" | "preparations",
    index: number,
    value: string
  ) => {
    setFormData((prev) => {
      const updated = [...prev[field]];
      updated[index] = value;
      return { ...prev, [field]: updated };
    });
  };

  const handleReset = () => {
    setFormData(initialState);
  };

  const handlePrint = () => {
    window.print();
  };

  if (isPending) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#073624] mb-3" />
        <p className="text-sm text-gray-600">লোড হচ্ছে...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-lg mx-auto mt-10 bg-white rounded-2xl border border-red-100 shadow-sm p-6 sm:p-8 text-center space-y-3">
        <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-bold text-gray-900">অ্যাডমিন অনুমোদন প্রয়োজন</h2>
        <p className="text-xs sm:text-sm text-gray-600">
          এই পেজটি শুধুমাত্র অ্যাডমিন ব্যবহারকারীদের জন্য সংরক্ষিত।
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-5 print:max-w-none print:m-0 print:p-0">
      {/* A4 Print Stylesheet */}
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
            color: #000000 !important;
          }
          header,
          footer,
          aside,
          .Toastify,
          .no-print,
          .no-print * {
            display: none !important;
          }
          .camp-sheet-wrapper {
            overflow: visible !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .camp-sheet {
            width: 210mm !important;
            min-width: 210mm !important;
            max-width: 210mm !important;
            height: 296mm !important;
            min-height: 296mm !important;
            max-height: 296mm !important;
            box-sizing: border-box !important;
            padding: 20mm 20mm 18mm 20mm !important;
            margin: 0 auto !important;
            border: none !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            overflow: hidden !important;
            page-break-after: auto !important;
            break-after: auto !important;
          }
        }
      `,
        }}
      />

      {/* Top Controls (Hidden on Print) */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-xs p-4 sm:p-5 space-y-4 no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#073624] text-[11px] font-semibold mb-1.5">
              <FileText className="w-3.5 h-3.5 text-[#b65e12]" />
              <span>অ্যাডমিন প্যানেল • অফিসিয়াল ফরম</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#073624]">
              ক্যাম্প মিটিং ফরম
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              প্রয়োজনে অনলাইনে পূরণ করুন অথবা সরাসরি খালি ফরম A4 সাইজে প্রিন্ট /
              PDF ডাউনলোড করুন।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFillPanel((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-[#8a460b] text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
            >
              <PenLine className="w-4 h-4" />
              <span>অনলাইনে পূরণ করুন (ঐচ্ছিক)</span>
              {showFillPanel ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#073624] hover:bg-[#0b4b33] text-white text-xs sm:text-sm font-semibold shadow-sm cursor-pointer transition-colors"
            >
              <Printer className="w-4 h-4 text-[#f5bf53]" />
              <span>প্রিন্ট / PDF ডাউনলোড</span>
            </button>
          </div>
        </div>

        {/* Optional Online Fill-in Fields */}
        {showFillPanel && (
          <div className="pt-4 border-t border-gray-200 space-y-4 text-xs sm:text-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#073624]">
                এখানে লিখলে নিচের ফরমে বসে যাবে (খালি রাখলে ফাঁকা প্রিন্ট ফরম থাকবে):
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs text-red-600 hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>সব মুছুন (খালি ফরম)</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  তারিখ (তাং)
                </label>
                <input
                  type="text"
                  placeholder="উদাঃ ১৫/১২/২০২৬"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, date: e.target.value }))
                  }
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  বিভাগ
                </label>
                <input
                  type="text"
                  placeholder="বিভাগের নাম লিখুন"
                  value={formData.division}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      division: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  উঃ প্রঃ / সহঃ উঃ প্রঃ (ঐচ্ছিক)
                </label>
                <input
                  type="text"
                  placeholder="নাম বা পদবী"
                  value={formData.signatoryTitle}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      signatoryTitle: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* ৫টি পয়েন্ট: খেদমতের ক্ষেত্রে */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#073624]">
                  খেদমতের ক্ষেত্রে কি কি হলে সুবিধা হতোঃ
                </p>
                {formData.advantages.map((val, idx) => (
                  <input
                    key={`adv-${idx}`}
                    type="text"
                    placeholder={`পয়েন্ট ${idx + 1}`}
                    value={val}
                    onChange={(e) =>
                      handleListChange("advantages", idx, e.target.value)
                    }
                    className="w-full px-3 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
                  />
                ))}
              </div>

              {/* ৫টি পয়েন্ট: আগামী অনুষ্ঠানের প্রস্তুতি */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#073624]">
                  আগামী অনুষ্ঠানে কি কি প্রস্তুতি নিতে হবে?
                </p>
                {formData.preparations.map((val, idx) => (
                  <input
                    key={`prep-${idx}`}
                    type="text"
                    placeholder={`পয়েন্ট ${idx + 1}`}
                    value={val}
                    onChange={(e) =>
                      handleListChange("preparations", idx, e.target.value)
                    }
                    className="w-full px-3 py-1.5 text-xs border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Scroll Hint */}
      <div className="sm:hidden text-center text-xs text-gray-500 no-print">
        ↔ ডানে-বামে টেনে সম্পূর্ণ A4 ফরম প্রিভিউ দেখুন
      </div>

      {/* A4 Official Sheet Preview & Print Layout */}
      <div className="camp-sheet-wrapper overflow-x-auto pb-4 print:overflow-visible">
        <div className="camp-sheet w-[210mm] min-w-[210mm] min-h-[282mm] mx-auto bg-white text-black border border-gray-300 shadow-md rounded-sm p-[20mm] flex flex-col justify-between font-normal text-[14.5px]">
          <div>
            {/* 1. Top Spiritual Invocations */}
            <div className="flex items-center justify-between text-[15px] text-black mb-7">
              <span>ইয়া আল্লাহ্!</span>
              <span>ইয়া রাহমানু!!</span>
              <span>ইয়া রাহীম !!!</span>
            </div>

            {/* 2. Date & Centered Division Header */}
            <div className="mb-3">
              <div className="text-[14.5px] mb-1">
                <span>তাং </span>
                {formData.date.trim() ? (
                  <span className="border-b border-dotted border-black px-2 font-medium">
                    {formData.date.trim()}
                  </span>
                ) : (
                  <span className="inline-block border-b border-dotted border-black w-28" />
                )}
              </div>

              <div className="text-center my-2">
                <h2 className="text-[24px] sm:text-[26px] font-normal text-black tracking-wide">
                  <span>বিভাগঃ</span>
                  {formData.division.trim() ? (
                    <span className="border-b border-dotted border-black px-3">
                      {formData.division.trim()}
                    </span>
                  ) : (
                    <span className="inline-block border-b border-dotted border-black w-56" />
                  )}
                </h2>
              </div>
            </div>

            {/* 3. Addressee Block */}
            <div className="space-y-1 text-[14.5px] leading-relaxed mb-7">
              <p>বরাবর,</p>
              <p>আনসার প্রধান</p>
              <p>চন্দ্রপাড়া পাক দরবার শরীফ</p>
              <p>সদরপুর, ফরিদপুর, বাংলাদেশ</p>
            </div>

            {/* 4. Subject Line */}
            <div className="mb-8">
              <p className="text-[14.5px] leading-relaxed text-black">
                বিষয়ঃ “ক্যাম্প মিটিং” বিভাগীয় আওতাধীন এলাকার আনসারদের খেদমতের
                অসুবিধা ও জাকের ভাইদের অসুবিধা এবং আগামী অনুষ্ঠানের প্রস্তুতি
                প্রসঙ্গে ।
              </p>
            </div>

            {/* 5. Section 1: খেদমতের ক্ষেত্রে কি কি হলে সুবিধা হতোঃ */}
            <div className="mb-9">
              <h3 className="text-[15px] underline underline-offset-4 font-normal text-black mb-5">
                খেদমতের ক্ষেত্রে কি কি হলে সুবিধা হতোঃ
              </h3>
              <ul className="space-y-5 pl-2">
                {formData.advantages.map((item, idx) => (
                  <li
                    key={`sheet-adv-${idx}`}
                    className="flex items-baseline gap-4 min-h-[22px]"
                  >
                    <span className="text-[14px] leading-none select-none">
                      •
                    </span>
                    <span className="flex-1 text-[14px] leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 6. Section 2: আগামী অনুষ্ঠানে কি কি প্রস্তুতি নিতে হবে? */}
            <div>
              <h3 className="text-[15px] underline underline-offset-4 font-normal text-black mb-5">
                আগামী অনুষ্ঠানে কি কি প্রস্তুতি নিতে হবে?
              </h3>
              <ul className="space-y-5 pl-2">
                {formData.preparations.map((item, idx) => (
                  <li
                    key={`sheet-prep-${idx}`}
                    className="flex items-baseline gap-4 min-h-[22px]"
                  >
                    <span className="text-[14px] leading-none select-none">
                      •
                    </span>
                    <span className="flex-1 text-[14px] leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 7. Bottom Signature Block */}
          <div className="pt-10 mt-6">
            <div className="space-y-1.5 text-[14.5px]">
              <p>
                উঃ প্রঃ/সহঃ উঃ প্রঃ{" "}
                {formData.signatoryTitle.trim() && (
                  <span className="ml-2 font-medium">
                    ({formData.signatoryTitle.trim()})
                  </span>
                )}
              </p>
              <p>স্বাক্ষর</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
