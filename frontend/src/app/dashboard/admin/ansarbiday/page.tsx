"use client";

import React, { useState, useMemo } from "react";
import {
  Printer,
  PenLine,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Lock,
  Loader2,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

interface RoleCountRow {
  serial: string;
  label: string;
  firstShift: string;
  secondShift: string;
  remarks: string;
}

interface SecondShiftPerson {
  responsibility: string;
  name: string;
  mobile: string;
}

interface AnsarBidayFormState {
  division: string;
  date: string;
  roleCounts: RoleCountRow[];
  totalRemarks: string;
  cleanupPersonName: string;
  cleanupPersonMobile: string;
  secondShiftStaff: SecondShiftPerson[];
}

const initialState: AnsarBidayFormState = {
  division: "",
  date: "",
  roleCounts: [
    { serial: "১", label: "উপ প্রধান", firstShift: "", secondShift: "", remarks: "" },
    { serial: "২", label: "সহ-উপ প্রধান", firstShift: "", secondShift: "", remarks: "" },
    { serial: "৩", label: "গ্রুপ লিডার", firstShift: "", secondShift: "", remarks: "" },
    { serial: "৪", label: "আনসার", firstShift: "", secondShift: "", remarks: "" },
  ],
  totalRemarks: "",
  cleanupPersonName: "",
  cleanupPersonMobile: "",
  secondShiftStaff: [
    { responsibility: "", name: "", mobile: "" },
    { responsibility: "", name: "", mobile: "" },
    { responsibility: "", name: "", mobile: "" },
  ],
};

// Convert Bengali digits (০-৯) to English digits (0-9) for calculation
const parseBnOrEnNumber = (val: string): number | null => {
  const cleaned = val
    .trim()
    .replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
  if (!cleaned || !/^\d+$/.test(cleaned)) return null;
  return parseInt(cleaned, 10);
};

// Format integer as Bengali digits (০-৯)
const toBnDigits = (num: number): string => {
  const bn = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num).replace(/\d/g, (d) => bn[parseInt(d, 10)]);
};

export default function AnsarBidayPage() {
  const { data: session, isPending } = authClient.useSession();
  const userRole = (session?.user as { role?: string } | undefined)?.role;
  const isAdmin = userRole === "admin";

  const [formData, setFormData] = useState<AnsarBidayFormState>(initialState);
  const [showFillPanel, setShowFillPanel] = useState(false);

  const totals = useMemo(() => {
    let firstSum = 0;
    let hasFirst = false;
    let secondSum = 0;
    let hasSecond = false;

    for (const row of formData.roleCounts) {
      const n1 = parseBnOrEnNumber(row.firstShift);
      if (n1 !== null) {
        firstSum += n1;
        hasFirst = true;
      }
      const n2 = parseBnOrEnNumber(row.secondShift);
      if (n2 !== null) {
        secondSum += n2;
        hasSecond = true;
      }
    }

    return {
      firstTotal: hasFirst ? toBnDigits(firstSum) : "",
      secondTotal: hasSecond ? toBnDigits(secondSum) : "",
    };
  }, [formData.roleCounts]);

  const handleRoleRowChange = (
    index: number,
    field: "firstShift" | "secondShift" | "remarks",
    value: string
  ) => {
    setFormData((prev) => {
      const updated = prev.roleCounts.map((row, idx) =>
        idx === index ? { ...row, [field]: value } : row
      );
      return { ...prev, roleCounts: updated };
    });
  };

  const handleStaffChange = (
    index: number,
    field: keyof SecondShiftPerson,
    value: string
  ) => {
    setFormData((prev) => {
      const updated = prev.secondShiftStaff.map((row, idx) =>
        idx === index ? { ...row, [field]: value } : row
      );
      return { ...prev, secondShiftStaff: updated };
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
        <h2 className="text-lg font-bold text-gray-900">
          অ্যাডমিন অনুমোদন প্রয়োজন
        </h2>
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
          .biday-sheet-wrapper {
            overflow: visible !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .biday-sheet {
            width: 210mm !important;
            min-width: 210mm !important;
            max-width: 210mm !important;
            height: 296mm !important;
            min-height: 296mm !important;
            max-height: 296mm !important;
            box-sizing: border-box !important;
            padding: 16mm 16mm 16mm 16mm !important;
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
              <ClipboardList className="w-3.5 h-3.5 text-[#b65e12]" />
              <span>অ্যাডমিন প্যানেল • অফিসিয়াল তালিকা</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#073624]">
              আনসার বিদায়ের তালিকা
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              প্রথম ও দ্বিতীয় শিফটের আনসার বিদায়, ক্যাম্প গোছানো এবং দায়িত্ববান
              ব্যক্তির তালিকা পূরণ বা সরাসরি খালি ফরম A4 প্রিন্ট করুন।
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

        {/* Optional Online Fill-in Panel */}
        {showFillPanel && (
          <div className="pt-4 border-t border-gray-200 space-y-5 text-xs sm:text-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#073624]">
                এখানে তথ্য লিখলে নিচের ছকে স্বয়ংক্রিয়ভাবে বসে যাবে (মোট সংখ্যা
                অটো হিসাব হবে):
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

            {/* Meta Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  বিভাগ
                </label>
                <input
                  type="text"
                  placeholder="উদাঃ দায়রা শরীফ-০৫"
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
                  তারিখ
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
            </div>

            {/* Table 1 Inputs */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#073624]">
                ১. পদবী অনুযায়ী প্রথম ও দ্বিতীয় শিফটের সংখ্যা:
              </p>
              <div className="grid grid-cols-1 gap-2">
                {formData.roleCounts.map((row, idx) => (
                  <div
                    key={row.serial}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2 items-center bg-gray-50 p-2 rounded-lg border border-gray-200"
                  >
                    <span className="font-semibold text-gray-800 text-xs col-span-2 sm:col-span-1">
                      {row.serial}. {row.label}
                    </span>
                    <input
                      type="text"
                      placeholder="প্রথম"
                      value={row.firstShift}
                      onChange={(e) =>
                        handleRoleRowChange(idx, "firstShift", e.target.value)
                      }
                      className="px-2.5 py-1.5 text-xs bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#073624]"
                    />
                    <input
                      type="text"
                      placeholder="দ্বিতীয়"
                      value={row.secondShift}
                      onChange={(e) =>
                        handleRoleRowChange(idx, "secondShift", e.target.value)
                      }
                      className="px-2.5 py-1.5 text-xs bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#073624]"
                    />
                    <input
                      type="text"
                      placeholder="মন্তব্য"
                      value={row.remarks}
                      onChange={(e) =>
                        handleRoleRowChange(idx, "remarks", e.target.value)
                      }
                      className="px-2.5 py-1.5 text-xs bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#073624] col-span-2 sm:col-span-1"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Cleanup Responsible Person */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  ক্যাম্প গোছানোর দায়িত্বরত ব্যক্তির নাম
                </label>
                <input
                  type="text"
                  placeholder="নাম লিখুন"
                  value={formData.cleanupPersonName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      cleanupPersonName: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  ক্যাম্প গোছানোর দায়িত্বরত ব্যক্তির মোবাইল
                </label>
                <input
                  type="tel"
                  placeholder="01XXXXXXXXX"
                  value={formData.cleanupPersonMobile}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      cleanupPersonMobile: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
                />
              </div>
            </div>

            {/* Table 2 Inputs */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#073624]">
                ২. দ্বিতীয় শিফটে / ব্যাজ জমা দেয়ার পরে দায়িত্ববান ব্যক্তির তালিকা:
              </p>
              {formData.secondShiftStaff.map((person, idx) => (
                <div
                  key={`staff-input-${idx}`}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-gray-50 p-2 rounded-lg border border-gray-200"
                >
                  <input
                    type="text"
                    placeholder={`দায়িত্ব (${idx + 1})`}
                    value={person.responsibility}
                    onChange={(e) =>
                      handleStaffChange(idx, "responsibility", e.target.value)
                    }
                    className="px-2.5 py-1.5 text-xs bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#073624]"
                  />
                  <input
                    type="text"
                    placeholder="নাম"
                    value={person.name}
                    onChange={(e) =>
                      handleStaffChange(idx, "name", e.target.value)
                    }
                    className="px-2.5 py-1.5 text-xs bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#073624]"
                  />
                  <input
                    type="tel"
                    placeholder="মোবাইল নাম্বার"
                    value={person.mobile}
                    onChange={(e) =>
                      handleStaffChange(idx, "mobile", e.target.value)
                    }
                    className="px-2.5 py-1.5 text-xs bg-white border border-gray-300 rounded-md focus:outline-none focus:border-[#073624]"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile Scroll Hint */}
      <div className="sm:hidden text-center text-xs text-gray-500 no-print">
        ↔ ডানে-বামে টেনে সম্পূর্ণ A4 তালিকা প্রিভিউ দেখুন
      </div>

      {/* A4 Sheet View & Print Layout */}
      <div className="biday-sheet-wrapper overflow-x-auto pb-4 print:overflow-visible">
        <div className="biday-sheet w-[210mm] min-w-[210mm] min-h-[282mm] mx-auto bg-white text-black border border-gray-300 shadow-md rounded-sm p-[16mm] flex flex-col justify-between font-normal text-[14px]">
          <div>
            {/* 1. Top Spiritual Invocations */}
            <div className="flex items-center justify-between text-[15px] text-black mb-10">
              <span>ইয়া আল্লাহ্!</span>
              <span>ইয়া রাহমানু!!</span>
              <span>ইয়া রাহীম!!!</span>
            </div>

            {/* 2. Division, Subject & Date Header */}
            <div className="mb-1.5 text-[14px] text-black space-y-0.5">
              <div className="flex items-baseline gap-2">
                <span>বিভাগ:</span>
                {formData.division.trim() ? (
                  <span className="border-b border-dotted border-black px-2 font-medium min-w-[180px]">
                    {formData.division.trim()}
                  </span>
                ) : (
                  <span className="inline-block border-b border-dotted border-black w-52" />
                )}
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <div className="flex items-baseline gap-4">
                  <span>বিষয়ঃ</span>
                  <span className="font-bold">আনসার বিদায়ের তালিকা</span>
                </div>

                <div className="flex items-baseline gap-2 pr-28">
                  <span>তারিখ:</span>
                  {formData.date.trim() && (
                    <span className="font-medium">{formData.date.trim()}</span>
                  )}
                </div>
              </div>
            </div>

            {/* 3. Main Combined Table 1 */}
            <table className="w-full border-collapse border border-black text-center text-[13.5px] table-fixed mb-7">
              <colgroup>
                <col style={{ width: "10%" }} />
                <col style={{ width: "20%" }} />
                <col style={{ width: "17%" }} />
                <col style={{ width: "17%" }} />
                <col style={{ width: "36%" }} />
              </colgroup>
              <thead>
                <tr className="border-b border-black">
                  <th className="border-r border-black py-1.5 px-1 font-normal">
                    ক্রঃ নং
                  </th>
                  <th className="border-r border-black py-1.5 px-2 font-normal">
                    ধরন
                  </th>
                  <th className="border-r border-black py-1.5 px-2 font-normal">
                    প্রথম
                  </th>
                  <th className="border-r border-black py-1.5 px-2 font-normal">
                    দ্বিতীয়
                  </th>
                  <th className="py-1.5 px-2 font-normal">মন্তব্য</th>
                </tr>
              </thead>
              <tbody>
                {formData.roleCounts.map((row) => (
                  <tr key={row.serial} className="border-b border-black h-9">
                    <td className="border-r border-black py-1.5 px-1">
                      {row.serial}
                    </td>
                    <td className="border-r border-black py-1.5 px-2">
                      {row.label}
                    </td>
                    <td className="border-r border-black py-1.5 px-2 font-medium">
                      {row.firstShift}
                    </td>
                    <td className="border-r border-black py-1.5 px-2 font-medium">
                      {row.secondShift}
                    </td>
                    <td className="py-1.5 px-2">{row.remarks}</td>
                  </tr>
                ))}

                {/* Total Row */}
                <tr className="border-b border-black h-9">
                  <td className="border-r border-black py-1.5 px-1" />
                  <td className="border-r border-black py-1.5 px-2 font-medium">
                    মোট:
                  </td>
                  <td className="border-r border-black py-1.5 px-2 font-medium">
                    {totals.firstTotal}
                  </td>
                  <td className="border-r border-black py-1.5 px-2 font-medium">
                    {totals.secondTotal}
                  </td>
                  <td className="py-1.5 px-2">{formData.totalRemarks}</td>
                </tr>

                {/* Attached Camp Cleanup Section (Row 1: Headers) */}
                <tr className="border-b border-black">
                  <td
                    rowSpan={2}
                    colSpan={2}
                    className="border-r border-black py-2 px-2 text-center align-middle leading-snug text-[13px]"
                  >
                    অনুষ্ঠান শেষে ক্যাম্প গোছানোর কাজের দায়িত্বরত ব্যক্তি
                  </td>
                  <td
                    colSpan={2}
                    className="border-r border-black py-1.5 px-2 text-center font-normal"
                  >
                    নাম
                  </td>
                  <td className="py-1.5 px-2 text-center font-normal">
                    মোবাইল নাম্বার
                  </td>
                </tr>

                {/* Attached Camp Cleanup Section (Row 2: Data) */}
                <tr className="h-10">
                  <td
                    colSpan={2}
                    className="border-r border-black py-2 px-2 text-center font-medium"
                  >
                    {formData.cleanupPersonName}
                  </td>
                  <td className="py-2 px-2 text-center font-mono font-medium">
                    {formData.cleanupPersonMobile}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* 4. Second Section Caption */}
            <p className="text-[12.5px] text-black mb-2">
              দ্বিতীয় শিফটে যারা থাকবে বা ব্যাজ জমা দেয়ার পরে যারা থাকবে তাদের
              মধ্যে দায়িত্ববান ব্যক্তির নাম এবং ফোন নাম্বার
            </p>

            {/* 5. Table 2 (3 Columns, 3 Data Rows) */}
            <table className="w-full border-collapse border border-black text-center text-[13.5px] table-fixed">
              <colgroup>
                <col style={{ width: "22%" }} />
                <col style={{ width: "42%" }} />
                <col style={{ width: "36%" }} />
              </colgroup>
              <thead>
                <tr className="border-b border-black">
                  <th className="border-r border-black py-1.5 px-2 font-normal">
                    দায়িত্ব
                  </th>
                  <th className="border-r border-black py-1.5 px-2 font-normal">
                    নাম
                  </th>
                  <th className="py-1.5 px-2 font-normal">মোবাইল নাম্বার</th>
                </tr>
              </thead>
              <tbody>
                {formData.secondShiftStaff.map((person, idx) => (
                  <tr
                    key={`sheet-staff-${idx}`}
                    className="border-b last:border-b-0 border-black h-9"
                  >
                    <td className="border-r border-black py-1.5 px-2">
                      {person.responsibility}
                    </td>
                    <td className="border-r border-black py-1.5 px-2 font-medium">
                      {person.name}
                    </td>
                    <td className="py-1.5 px-2 font-mono font-medium">
                      {person.mobile}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 6. Bottom Signature Area */}
          <div className="pt-12 mt-8">
            <div className="flex justify-end pr-6 mb-10">
              <div className="text-center w-64">
                <div className="border-t border-black pt-1.5 text-[13.5px]">
                  স্বাক্ষরঃ উপ-প্রধান/ সহঃ উপ-প্রধান
                </div>
              </div>
            </div>
            <div className="text-right text-[12px] text-black">৫নং</div>
          </div>
        </div>
      </div>
    </div>
  );
}
