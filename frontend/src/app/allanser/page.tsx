"use client";

import React, { useEffect, useState, useMemo } from "react";
import {
    Printer,
    Search,
    RefreshCw,
    Loader2,
    AlertCircle,
    FileSpreadsheet,
    Filter,
    Lock,
    ChevronLeft,
    ChevronRight,
    ChevronUp,
    ChevronDown,
    X,
    SlidersHorizontal,
} from "lucide-react";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";

interface AnsarItem {
    _id: string;
    name: string;
    mobile?: string;
    badgeNo: string;
    badgeType: string;
    idNo?: string;
    codeNo?: string;
    fatherName?: string;
    motherName?: string;
    addedByName?: string;
    addedByEmail?: string;
    createdAt?: string;
}

const ITEMS_PER_PAGE = 14;

// Convert Bengali digits (০-৯) to English digits (0-9) for natural sorting
const toEnDigits = (str: string) => {
    return (str || "").replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
};

// Natural serial comparison for badge numbers (e.g. 46/7 before 46/52)
const compareBadgeNo = (aStr: string, bStr: string) => {
    const aNorm = toEnDigits(aStr).trim();
    const bNorm = toEnDigits(bStr).trim();

    return aNorm.localeCompare(bNorm, undefined, {
        numeric: true,
        sensitivity: "base",
    });
};

export default function AllAnsarPage() {
    const { data: session } = authClient.useSession();
    const currentUser = session?.user;
    const userRole = (currentUser as { role?: string } | undefined)?.role;
    const isAdmin = userRole === "admin";

    const [ansers, setAnsers] = useState<AnsarItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const [viewMode, setViewMode] = useState<"single" | "all">("single");
    const [printTarget, setPrintTarget] = useState<"all" | "current">("all");
    const [showMetaInputs, setShowMetaInputs] = useState(false);

    // Editable header fields (can be typed or edited before printing)
    const [eventName, setEventName] = useState("");
    const [divisionName, setDivisionName] = useState("");
    const [recordDate, setRecordDate] = useState(() => {
        try {
            return new Date().toLocaleDateString("bn-BD", {
                year: "numeric",
                month: "long",
                day: "numeric",
            });
        } catch {
            return "";
        }
    });

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    // Fetch all ansars from API (used for manual refresh button)
    const fetchAllAnsers = async () => {
        try {
            setLoading(true);
            setError(null);
            const res = await fetch(`${API_URL}/api/anser`, {
                cache: "no-store",
            });

            if (!res.ok) {
                throw new Error(`সার্ভার এরর (${res.status})`);
            }

            const data = await res.json();
            if (data.success && Array.isArray(data.data)) {
                setAnsers(data.data);
            } else {
                throw new Error(data.message || "আনসারদের তালিকা পাওয়া যায়নি");
            }
        } catch (err: unknown) {
            console.error("Fetch all anser error:", err);
            const msg =
                err instanceof Error
                    ? err.message
                    : "সার্ভারের সাথে যোগাযোগ করা যায়নি। নিশ্চিত করুন ব্যাকএন্ড পোর্ট ৫০০০-এ চালু আছে।";
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let isMounted = true;

        async function loadData() {
            try {
                const res = await fetch(`${API_URL}/api/anser`, {
                    cache: "no-store",
                });

                if (!res.ok) {
                    throw new Error(`সার্ভার এরর (${res.status})`);
                }

                const data = await res.json();
                if (isMounted) {
                    if (data.success && Array.isArray(data.data)) {
                        setAnsers(data.data);
                    } else {
                        setError(data.message || "আনসারদের তালিকা পাওয়া যায়নি");
                    }
                }
            } catch (err: unknown) {
                if (isMounted) {
                    const msg =
                        err instanceof Error
                            ? err.message
                            : "সার্ভারের সাথে যোগাযোগ করা যায়নি। নিশ্চিত করুন ব্যাকএন্ড পোর্ট ৫০০০-এ চালু আছে।";
                    setError(msg);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        }

        loadData();

        return () => {
            isMounted = false;
        };
    }, [API_URL]);

    // Filter and natural serial sort by badgeNo
    const filteredAnsers = useMemo(() => {
        const list = ansers.filter((item) => {
            // Filter by Badge Type
            if (typeFilter !== "all" && item.badgeType !== typeFilter) {
                return false;
            }

            // Search term filter
            if (searchTerm.trim()) {
                const term = searchTerm.toLowerCase();
                const matchName = item.name?.toLowerCase().includes(term);
                const matchBadge = item.badgeNo?.toLowerCase().includes(term);
                const matchMobile = item.mobile?.toLowerCase().includes(term);
                const matchId = item.idNo?.toLowerCase().includes(term);
                const matchCode = item.codeNo?.toLowerCase().includes(term);
                const matchFather = item.fatherName?.toLowerCase().includes(term);
                const matchMother = item.motherName?.toLowerCase().includes(term);
                return (
                    matchName ||
                    matchBadge ||
                    matchMobile ||
                    matchId ||
                    matchCode ||
                    matchFather ||
                    matchMother
                );
            }

            return true;
        });

        // Natural serial sort by badgeNo (১ → ৯)
        return list.sort((a, b) => compareBadgeNo(a.badgeNo, b.badgeNo));
    }, [ansers, typeFilter, searchTerm]);

    // Split ansars into pages of exactly 14 items
    const pages = useMemo(() => {
        const chunks: AnsarItem[][] = [];
        for (let i = 0; i < filteredAnsers.length; i += ITEMS_PER_PAGE) {
            chunks.push(filteredAnsers.slice(i, i + ITEMS_PER_PAGE));
        }
        return chunks;
    }, [filteredAnsers]);

    const totalPages = Math.max(1, pages.length);
    // Ensure currentPage does not exceed totalPages when filters reduce item count
    const safeCurrentPage = Math.min(currentPage, totalPages);

    // Intercept keyboard shortcut or browser print menu (Ctrl + P)
    useEffect(() => {
        const handleBeforePrint = (e: Event) => {
            if (!isAdmin) {
                e.preventDefault();
                toast.error("শুধুমাত্র অ্যাডমিন প্রিন্ট বা PDF ডাউনলোড করতে পারবেন।");
            }
        };
        window.addEventListener("beforeprint", handleBeforePrint);
        return () => window.removeEventListener("beforeprint", handleBeforePrint);
    }, [isAdmin]);

    // Convert numbers to Bengali digits
    const toBnNumber = (num: number) => {
        return num.toLocaleString("bn-BD");
    };

    // Format serial number as 2 digits in Bengali (০১, ০২, ... ১৪, ১৫)
    const toBnSerial = (num: number) => {
        const padded = num < 10 ? `0${num}` : `${num}`;
        const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
        return padded.replace(/\d/g, (d) => bnDigits[parseInt(d, 10)]);
    };

    // Print handler (Only Admin allowed)
    const handlePrint = (target: "all" | "current" = "all") => {
        if (!isAdmin) {
            toast.error("শুধুমাত্র অ্যাডমিন প্রিন্ট বা PDF ডাউনলোড করতে পারবেন।");
            return;
        }
        setPrintTarget(target);
        setTimeout(() => {
            window.print();
        }, 100);
    };

    // Render a single sheet page (exactly 14 items, matching the physical register sheet)
    const renderSheet = (pageItems: AnsarItem[], pageIdx: number) => {
        // Pad pageItems to exactly 14 rows so the printed sheet always has 14 rows
        const rowsToRender: (AnsarItem | null)[] = [...pageItems];
        while (rowsToRender.length < ITEMS_PER_PAGE) {
            rowsToRender.push(null);
        }

        return (
            <div
                key={pageIdx}
                className="sheet-container page-sheet container mx-auto bg-white rounded-xl shadow-md sm:shadow-lg border border-gray-300 p-3 sm:p-6 md:p-8 mb-6 sm:mb-8 print:shadow-none print:border-none print:mb-0 print:rounded-none font-normal text-black"
            >
                {/* 1. Top Spiritual Invocations */}
                <div className="flex items-center justify-between text-xs sm:text-base pb-1.5 sm:pb-2 print:text-[10.5pt] print:pb-1 font-normal text-black">
                    <div className="text-left font-normal text-black">ইয়া আল্লাহ্!</div>
                    <div className="text-center font-normal text-black">ইয়া রাহমানু!!</div>
                    <div className="text-right font-normal text-black">ইয়া রাহীম!!!</div>
                </div>

                {/* 2. Main Center Title */}
                <div className="text-center my-1.5 sm:my-3 print:my-1.5">
                    <h2 className="text-sm sm:text-xl md:text-2xl print:text-[14pt] tracking-normal text-black uppercase font-normal">
                        বিভাগীয় আনসার ডিভিশনের ব্যাজ বিতরণের নামীয় তালিকা
                    </h2>
                </div>

                {/* 3. Sub-header (অনুষ্ঠানের নাম, বিভাগ, তারিখ) */}
                <div className="flex flex-wrap items-center justify-between text-[11px] sm:text-sm print:text-[9.5pt] text-black mb-2.5 sm:mb-3 print:mb-2 px-0.5 sm:px-1 print:px-0 gap-1 sm:gap-2 font-normal">
                    <div>
                        <span>অনুষ্ঠানের নাম: </span>
                        <span className="font-normal">{eventName || ""}</span>
                    </div>
                    <div>
                        <span>বিভাগ: </span>
                        <span className="font-normal">{divisionName || ""}</span>
                    </div>
                    <div>
                        <span>তারিখ: </span>
                        <span className="font-normal">{recordDate || ""}</span>
                    </div>
                </div>

                {/* Mobile Scroll Indicator Helper (Only on phones, hidden on print & desktop) */}
                <div className="sm:hidden flex items-center justify-between text-[11px] text-gray-500 pb-1.5 px-0.5 no-print">
                    <span className="inline-flex items-center gap-1">
                        ↔ ডানে-বামে টেনে সম্পূর্ণ তালিকা দেখুন
                    </span>
                    <span className="text-gray-400 font-mono">
                        (পৃষ্ঠা {toBnNumber(pageIdx + 1)})
                    </span>
                </div>

                {/* 4. The Two-Row Structured Register Table */}
                <div className="overflow-x-auto print:overflow-visible -mx-1 sm:mx-0 pb-1 sm:pb-0">
                    <table className="w-full min-w-[620px] sm:min-w-full print:min-w-0 border-collapse border border-black text-center text-xs sm:text-sm font-normal print-table table-fixed">
                        <colgroup>
                            <col style={{ width: "6%" }} />
                            <col style={{ width: "11%" }} />
                            <col style={{ width: "19%" }} />
                            <col style={{ width: "22%" }} />
                            <col style={{ width: "20%" }} />
                            <col style={{ width: "11%" }} />
                            <col style={{ width: "11%" }} />
                        </colgroup>
                        <thead>
                            <tr className="bg-white border-b border-black font-normal text-black">
                                <th className="border-r border-black py-1 px-1 text-center font-normal">
                                    ক্রঃ
                                </th>
                                <th className="border-r border-black py-1 px-2 text-center font-normal">
                                    ব্যাজ নং
                                </th>
                                <th className="border-r border-black py-1 px-2 text-center font-normal">
                                    আই ডি নং
                                </th>
                                <th className="border-r border-black py-1 px-2 text-center font-normal">
                                    নাম
                                </th>
                                <th className="border-r border-black py-1 px-2 text-center font-normal">
                                    মাতা
                                </th>
                                <th
                                    rowSpan={2}
                                    className="border-r border-black py-1 px-2 text-center align-middle font-normal"
                                >
                                    স্বাক্ষর
                                </th>
                                <th
                                    rowSpan={2}
                                    className="border-r-0 border-black py-1 px-2 text-center align-middle font-normal"
                                >
                                    মন্তব্য
                                </th>
                            </tr>
                            <tr className="bg-white border-b border-black font-normal text-black">
                                <th className="border-r border-black py-1 px-1 text-center font-normal">
                                    নং
                                </th>
                                <th className="border-r border-black py-1 px-2 text-center font-normal">
                                    ধরন
                                </th>
                                <th className="border-r border-black py-1 px-2 text-center font-normal">
                                    কোড নং
                                </th>
                                <th className="border-r border-black py-1 px-2 text-center font-normal">
                                    মোবাইল নং
                                </th>
                                <th className="border-r border-black py-1 px-2 text-center font-normal">
                                    পিতা
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-black font-normal text-black">
                            {rowsToRender.map((item, itemIdx) => {
                                const serialNo = pageIdx * ITEMS_PER_PAGE + itemIdx + 1;
                                const hasData = Boolean(item);

                                return (
                                    <React.Fragment key={item?._id || `empty-${pageIdx}-${itemIdx}`}>
                                        {/* Row 1 */}
                                        <tr className="border-t border-black font-normal hover:bg-gray-50/50 print:hover:bg-transparent">
                                            <td
                                                rowSpan={2}
                                                className="border-r border-black py-1 px-1 text-center align-middle font-normal font-mono text-black"
                                            >
                                                {hasData ? toBnSerial(serialNo) : ""}
                                            </td>
                                            <td className="border-r border-black py-1 px-2 text-xs sm:text-sm text-black font-normal truncate">
                                                {item?.badgeNo || ""}
                                            </td>
                                            <td className="border-r border-black py-1 px-2 font-mono text-xs sm:text-sm uppercase text-black font-normal truncate">
                                                {item?.idNo || ""}
                                            </td>
                                            <td className="border-r border-black py-1 px-2 text-xs sm:text-sm text-black text-center font-normal truncate">
                                                {item?.name || ""}
                                            </td>
                                            <td className="border-r border-black py-1 px-2 text-xs sm:text-sm text-black text-center font-normal truncate">
                                                {item?.motherName || ""}
                                            </td>
                                            <td
                                                rowSpan={2}
                                                className="border-r border-black py-1 px-2 text-center align-middle text-black text-xs font-normal"
                                            ></td>
                                            <td
                                                rowSpan={2}
                                                className="py-1 px-2 text-center align-middle text-black text-xs font-normal"
                                            ></td>
                                        </tr>

                                        {/* Row 2 */}
                                        <tr className="border-b border-black font-normal hover:bg-gray-50/50 print:hover:bg-transparent">
                                            <td className="border-r border-black py-1 px-2 text-xs sm:text-sm text-black font-normal truncate">
                                                {item?.badgeType || ""}
                                            </td>
                                            <td className="border-r border-black py-1 px-2 font-mono text-xs sm:text-sm uppercase text-black font-normal truncate">
                                                {item?.codeNo || ""}
                                            </td>
                                            <td className="border-r border-black py-1 px-2 font-mono text-xs sm:text-sm text-black text-center font-normal truncate">
                                                {item?.mobile || ""}
                                            </td>
                                            <td className="border-r border-black py-1 px-2 text-xs sm:text-sm text-black text-center font-normal truncate">
                                                {item?.fatherName || ""}
                                            </td>
                                        </tr>
                                    </React.Fragment>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Footer Note (Only visible on screen, hidden during print/PDF) */}
                <div className="mt-3.5 pt-2.5 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-2 font-normal print:hidden">
                    <div className="font-normal">
                        পৃষ্ঠা: <span className="font-mono">{toBnNumber(pageIdx + 1)} / {toBnNumber(totalPages)}</span> |
                        এই পাতায়: <span className="text-black font-mono font-normal">{toBnNumber(pageItems.length)}</span> জন |
                        সর্বমোট: <span className="text-black font-mono font-normal">{toBnNumber(filteredAnsers.length)}</span> জন
                    </div>

                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen print:min-h-0 bg-slate-100/70 py-3 sm:py-8 px-2 sm:px-4 md:px-6 pb-24 sm:pb-12 print:p-0 print:bg-white text-gray-900 font-sans font-normal">
            {/* Print stylesheet override */}
            <style dangerouslySetInnerHTML={{
                __html: `
        @page {
          size: A4 portrait;
          margin: 0;
        }
        @media print {
          ${!isAdmin ? `
            body * {
              display: none !important;
            }
            body::before {
              content: "অননুমোদিত: শুধুমাত্র অ্যাডমিন এই তালিকাটি প্রিন্ট বা PDF ডাউনলোড করতে পারবেন।";
              display: block !important;
              text-align: center !important;
              font-size: 16pt !important;
              margin-top: 40mm !important;
              color: #000000 !important;
            }
          ` : `
          html, body, main {
            display: block !important;
            height: auto !important;
            min-height: 0 !important;
            overflow: visible !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            color: #000000 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            font-family: Arial, "SolaimanLipi", "Kalpurush", sans-serif !important;
          }
          header,
          footer,
          .Toastify,
          .no-print,
          .no-print *,
          .screen-only-sheets {
            display: none !important;
          }
          .print-only-sheets {
            display: block !important;
            width: 100% !important;
          }
          .sheet-container {
            width: 210mm !important;
            max-width: 210mm !important;
            margin: 0 auto !important;
            box-shadow: none !important;
            border: none !important;
            background: #ffffff !important;
          }
          .page-sheet {
            display: flex !important;
            flex-direction: column !important;
            justify-content: flex-start !important;
            width: 210mm !important;
            min-width: 210mm !important;
            max-width: 210mm !important;
            height: 296mm !important;
            min-height: 296mm !important;
            max-height: 296mm !important;
            box-sizing: border-box !important;
            page-break-before: auto !important;
            page-break-after: always !important;
            break-after: page !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
            overflow: hidden !important;
            margin: 0 auto !important;
            padding: 8mm 9mm 8mm 9mm !important;
          }
          .page-sheet:last-of-type,
          .page-sheet:last-child {
            page-break-after: auto !important;
            break-after: auto !important;
          }
          .print-table {
            width: 100% !important;
            min-width: 0 !important;
            border-collapse: collapse !important;
            table-layout: fixed !important;
            border: 1px solid #000000 !important;
          }
          .print-table th,
          .print-table td {
            border: 1px solid #000000 !important;
            padding: 1px 3px !important;
            height: 8.3mm !important;
            font-size: 8.5pt !important;
            line-height: 1.15 !important;
            font-weight: normal !important;
            color: #000000 !important;
            text-align: center !important;
            vertical-align: middle !important;
            background: #ffffff !important;
            white-space: normal !important;
            overflow: visible !important;
            text-overflow: clip !important;
            word-break: break-word !important;
            overflow-wrap: anywhere !important;
          }
          .print-table thead th {
            height: 6.5mm !important;
            font-size: 9pt !important;
          }
          * {
            font-weight: normal !important;
            color: #000000 !important;
          }
          `}
        }
      `}} />

            {/* Control Bar (Top Controls - Hidden during Print) */}
            <div className="container mx-auto mb-4 sm:mb-6 bg-white rounded-xl sm:rounded-2xl border border-gray-200/90 shadow-sm p-3.5 sm:p-5 no-print">
                <div className="flex flex-col gap-3 sm:gap-4">
                    {/* Header line: Title & Refresh button */}
                    <div className="flex items-start sm:items-center justify-between gap-2">
                        <div className="flex-1 min-w-0">
                            <h1 className="text-lg sm:text-2xl text-[#073624] flex items-center gap-2 font-normal">
                                <FileSpreadsheet className="w-5 h-5 sm:w-6 sm:h-6 text-[#e5b144] flex-shrink-0" />
                                <span>বিভাগীয় আনসার ব্যাজ বিতরণের রেজিস্টার তালিকা</span>
                            </h1>
                            <p className="text-[11px] sm:text-sm text-gray-500 mt-0.5 sm:mt-1 font-normal">
                                প্রতি পৃষ্ঠায় ১৪ জনের হিসাব | কাগজের মূল রেজিস্টার তালিকার হুবহু লেআউট।
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={fetchAllAnsers}
                            disabled={loading}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-emerald-50 text-[#073624] hover:bg-emerald-100 border border-emerald-200 text-xs sm:text-sm font-normal transition cursor-pointer disabled:opacity-50 flex-shrink-0"
                            title="তালিকা রিফ্রেশ করুন"
                        >
                            <RefreshCw className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${loading ? "animate-spin" : ""}`} />
                            <span className="hidden xs:inline">রিফ্রেশ</span>
                        </button>
                    </div>

                    {/* Toolbar Actions: View Mode, Print buttons */}
                    <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-gray-100">
                        {/* View Mode Toggle */}
                        <div className="inline-flex items-center rounded-xl border border-gray-300 p-0.5 bg-gray-50 text-xs font-normal">
                            <button
                                type="button"
                                onClick={() => setViewMode("single")}
                                className={`px-2.5 py-1 sm:py-1.5 rounded-lg transition cursor-pointer ${viewMode === "single"
                                    ? "bg-[#073624] text-white shadow-xs"
                                    : "text-gray-600 hover:text-gray-900"
                                    }`}
                            >
                                পাতাভিত্তিক
                            </button>
                            <button
                                type="button"
                                onClick={() => setViewMode("all")}
                                className={`px-2.5 py-1 sm:py-1.5 rounded-lg transition cursor-pointer ${viewMode === "all"
                                    ? "bg-[#073624] text-white shadow-xs"
                                    : "text-gray-600 hover:text-gray-900"
                                    }`}
                            >
                                সব পাতা
                            </button>
                        </div>

                        {isAdmin ? (
                            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                                <button
                                    type="button"
                                    onClick={() => handlePrint("all")}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-[#073624] hover:bg-[#0b4d34] text-white text-xs sm:text-sm font-normal shadow-md transition cursor-pointer"
                                    title="সকল পাতা একসাথে প্রিন্ট বা PDF ডাউনলোড করুন"
                                >
                                    <Printer className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#e5b144]" />
                                    <span>প্রিন্ট / PDF (সব পাতা)</span>
                                </button>
                                {totalPages > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => handlePrint("current")}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 text-xs sm:text-sm font-normal transition cursor-pointer"
                                        title={`শুধুমাত্র বর্তমান পৃষ্ঠা (${toBnNumber(safeCurrentPage)}) প্রিন্ট করুন`}
                                    >
                                        <Printer className="w-3.5 h-3.5 text-[#073624]" />
                                        <span>পৃষ্ঠা {toBnNumber(safeCurrentPage)}</span>
                                    </button>
                                )}
                            </div>
                        ) : (
                            <button
                                type="button"
                                onClick={() => handlePrint("all")}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:py-2 rounded-xl bg-gray-100 text-gray-500 border border-gray-200 text-xs sm:text-sm font-normal cursor-pointer hover:bg-gray-200 transition"
                                title="শুধুমাত্র অ্যাডমিন প্রিন্ট করতে পারবেন"
                            >
                                <Lock className="w-3.5 h-3.5 text-gray-500" />
                                <span>প্রিন্ট (শুধু অ্যাডমিন)</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* Search & Filter Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-3 pt-3 border-t border-gray-100 font-normal">
                    <div className="relative sm:col-span-2">
                        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                            placeholder="নাম, ব্যাজ নং, মোবাইল, আইডি বা কোড দিয়ে খুঁজুন..."
                            className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] font-normal"
                        />
                        {searchTerm && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchTerm("");
                                    setCurrentPage(1);
                                }}
                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-0.5"
                                title="সার্চ মুছুন"
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
                        <select
                            value={typeFilter}
                            onChange={(e) => {
                                setTypeFilter(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] cursor-pointer font-normal"
                        >
                            <option value="all">সব ব্যাজের ধরন</option>
                            <option value="কমলা">কমলা</option>
                            <option value="লাল">লাল</option>
                            <option value="সবুজ">সবুজ</option>
                            <option value="সাদা">সাদা</option>
                            <option value="হলুদ">হলুদ</option>
                        </select>
                    </div>
                </div>

                {/* Editable Sheet Metadata Toggle on Mobile */}
                <div className="mt-3 pt-2.5 border-t border-dashed border-gray-200 font-normal">
                    <button
                        type="button"
                        onClick={() => setShowMetaInputs((prev) => !prev)}
                        className="md:hidden flex items-center justify-between w-full text-xs text-gray-600 hover:text-gray-900 py-1 transition cursor-pointer"
                    >
                        <span className="flex items-center gap-1.5">
                            <SlidersHorizontal className="w-3.5 h-3.5 text-[#073624]" />
                            <span>
                                {eventName || divisionName
                                    ? "অনুষ্ঠান ও প্রিন্ট তথ্য (সেট করা আছে)"
                                    : "অনুষ্ঠানের নাম, বিভাগ ও তারিখ (প্রিন্টের জন্য)"}
                            </span>
                        </span>
                        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${showMetaInputs ? "rotate-180" : ""}`} />
                    </button>

                    <div className={`${showMetaInputs ? "grid" : "hidden"} md:grid grid-cols-1 md:grid-cols-3 gap-2.5 mt-2 md:mt-0 font-normal`}>
                        <div>
                            <label className="text-[11px] text-gray-500 block mb-1 font-normal">
                                অনুষ্ঠানের নাম (প্রিন্টের জন্য):
                            </label>
                            <input
                                type="text"
                                value={eventName}
                                onChange={(e) => setEventName(e.target.value)}
                                placeholder="উদাঃ পবিত্র ওরস শরীফ ২০২৬"
                                className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-[#073624] font-normal"
                            />
                        </div>
                        <div>
                            <label className="text-[11px] text-gray-500 block mb-1 font-normal">
                                বিভাগ:
                            </label>
                            <input
                                type="text"
                                value={divisionName}
                                onChange={(e) => setDivisionName(e.target.value)}
                                placeholder="উদাঃ দায়রা শরিফ - ৫"
                                className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-[#073624] font-normal"
                            />
                        </div>
                        <div>
                            <label className="text-[11px] text-gray-500 block mb-1 font-normal">
                                তারিখ:
                            </label>
                            <input
                                type="text"
                                value={recordDate}
                                onChange={(e) => setRecordDate(e.target.value)}
                                placeholder="তারিখ লিখুন"
                                className="w-full px-3 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-[#073624] font-normal"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Error Notice */}
            {error && (
                <div className="container mx-auto mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3 no-print font-normal">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" />
                    <div className="flex-1 text-xs sm:text-sm">
                        <p className="font-normal">{error}</p>
                        <p className="mt-1 text-red-600 text-xs font-normal">
                            ব্যাকএন্ড সার্ভার চালু করতে টার্মিনালে{" "}
                            <code className="bg-red-100 px-1 py-0.5 rounded font-mono font-normal">
                                cd backend && npm run dev
                            </code>{" "}
                            কমান্ড দিন।
                        </p>
                    </div>
                </div>
            )}

            {/* Loading / Empty States */}
            {loading ? (
                <div className="container mx-auto bg-white rounded-2xl border border-gray-200 p-20 flex flex-col items-center justify-center font-normal">
                    <Loader2 className="w-8 h-8 animate-spin text-[#073624] mb-3" />
                    <p className="text-sm text-gray-600 font-normal">
                        ডাটাবেজ থেকে আনসারদের তথ্য লোড হচ্ছে...
                    </p>
                </div>
            ) : filteredAnsers.length === 0 ? (
                <div className="container mx-auto bg-white rounded-2xl border border-gray-200 p-16 text-center text-gray-500 font-normal">
                    <p className="text-base font-normal">কোনো আনসার তথ্য পাওয়া যায়নি</p>
                    <p className="text-xs text-gray-400 mt-1 font-normal">
                        {searchTerm
                            ? "আপনার অনুসন্ধানের সাথে কোনো তথ্য মেলেনি।"
                            : "ডাটাবেজে এখনও কোনো আনসার সদস্য যুক্ত করা হয়নি।"}
                    </p>
                </div>
            ) : (
                <>
                    {/* On-Screen View: Either Paginated (14 items) or All Pages */}
                    <div className="print:hidden screen-only-sheets">
                        {viewMode === "single" ? (
                            <>
                                {renderSheet(pages[safeCurrentPage - 1] || [], safeCurrentPage - 1)}

                                {/* Pagination Controls */}
                                {totalPages > 1 && (
                                    <div className="container mx-auto mt-4 sm:mt-6 bg-white rounded-xl sm:rounded-2xl border border-gray-200/90 shadow-sm p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 font-normal mb-16 sm:mb-0">
                                        <div className="text-xs text-gray-600 text-center sm:text-left">
                                            মোট {toBnNumber(filteredAnsers.length)} জনের মধ্যে{" "}
                                            {toBnNumber((safeCurrentPage - 1) * ITEMS_PER_PAGE + 1)} থেকে{" "}
                                            {toBnNumber(Math.min(safeCurrentPage * ITEMS_PER_PAGE, filteredAnsers.length))} জন
                                            (পৃষ্ঠা {toBnNumber(safeCurrentPage)} / {toBnNumber(totalPages)})
                                        </div>

                                        <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap justify-center">
                                            <button
                                                type="button"
                                                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                                disabled={safeCurrentPage === 1}
                                                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg border border-gray-300 text-xs hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                                            >
                                                <ChevronLeft className="w-4 h-4" />
                                                <span>পূর্ববর্তী</span>
                                            </button>

                                            {/* Page Number Buttons */}
                                            {Array.from({ length: totalPages }).map((_, idx) => {
                                                const pageNum = idx + 1;
                                                // Show first, last, and pages close to current
                                                if (
                                                    pageNum === 1 ||
                                                    pageNum === totalPages ||
                                                    (pageNum >= safeCurrentPage - 1 && pageNum <= safeCurrentPage + 1)
                                                ) {
                                                    return (
                                                        <button
                                                            key={pageNum}
                                                            type="button"
                                                            onClick={() => setCurrentPage(pageNum)}
                                                            className={`min-w-[34px] h-[34px] sm:w-8 sm:h-8 rounded-lg text-xs font-mono transition cursor-pointer flex items-center justify-center ${safeCurrentPage === pageNum
                                                                ? "bg-[#073624] text-white"
                                                                : "border border-gray-200 hover:bg-gray-50 text-gray-700"
                                                                }`}
                                                        >
                                                            {toBnNumber(pageNum)}
                                                        </button>
                                                    );
                                                }
                                                if (pageNum === safeCurrentPage - 2 || pageNum === safeCurrentPage + 2) {
                                                    return <span key={pageNum} className="text-gray-400 px-1 text-xs">...</span>;
                                                }
                                                return null;
                                            })}

                                            <button
                                                type="button"
                                                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                                disabled={safeCurrentPage === totalPages}
                                                className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg border border-gray-300 text-xs hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                                            >
                                                <span>পরবর্তী</span>
                                                <ChevronRight className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </>
                        ) : (
                            /* All pages viewed together on screen */
                            pages.map((chunk, idx) => renderSheet(chunk, idx))
                        )}
                    </div>

                    {/* Mobile Floating Sticky Quick Bar (Only on phones, hidden during print) */}
                    <div className="sm:hidden fixed bottom-3 left-3 right-3 z-30 bg-white/95 backdrop-blur-md shadow-xl rounded-2xl border border-gray-200/90 p-2 flex items-center justify-between gap-2 no-print">
                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                disabled={safeCurrentPage === 1}
                                className="w-9 h-9 rounded-xl flex items-center justify-center border border-gray-300 text-gray-700 bg-white active:bg-gray-100 disabled:opacity-30 transition"
                                aria-label="পূর্ববর্তী পৃষ্ঠা"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <span className="text-xs text-gray-700 font-mono px-1">
                                {toBnNumber(safeCurrentPage)} / {toBnNumber(totalPages)}
                            </span>
                            <button
                                type="button"
                                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                disabled={safeCurrentPage === totalPages}
                                className="w-9 h-9 rounded-xl flex items-center justify-center border border-gray-300 text-gray-700 bg-white active:bg-gray-100 disabled:opacity-30 transition"
                                aria-label="পরবর্তী পৃষ্ঠা"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex items-center gap-1.5">
                            {isAdmin && (
                                <button
                                    type="button"
                                    onClick={() => handlePrint("current")}
                                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#073624] text-white text-xs font-normal shadow-xs active:bg-[#0b4d34] transition cursor-pointer"
                                >
                                    <Printer className="w-3.5 h-3.5 text-[#e5b144]" />
                                    <span>প্রিন্ট</span>
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                                className="w-9 h-9 rounded-xl flex items-center justify-center border border-gray-300 text-gray-600 bg-white active:bg-gray-100 transition"
                                aria-label="উপরে যান"
                                title="উপরে যান"
                            >
                                <ChevronUp className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Print Output (Clean A4 pages matching the physical sheets, exactly 14 rows per page) */}
                    <div className="hidden print:block print-only-sheets">
                        {(printTarget === "current" ? [pages[safeCurrentPage - 1] || []] : pages).map((chunk, idx) =>
                            renderSheet(chunk, printTarget === "current" ? safeCurrentPage - 1 : idx)
                        )}
                    </div>
                </>
            )}
        </div>
    );
}
