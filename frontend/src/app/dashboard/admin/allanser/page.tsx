"use client";

import React, { useEffect, useState, useMemo } from "react";
import {
    Users,
    Search,
    Pencil,
    Trash2,
    RefreshCw,
    Loader2,
    AlertCircle,
    X,
    Save,
    Award,
    Hash,
    Fingerprint,
    Phone,
    User,
    Filter,
    ShieldCheck,
    Printer,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { toast } from "react-toastify";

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
    createdAt: string;
}

// Convert Bengali digits (০-৯) to English digits (0-9) for sorting
const toEnDigits = (str: string) => {
    return (str || "").replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
};

// Compare badge numbers numerically & serially (e.g. 46/7 before 46/52)
const compareBadgeNo = (aStr: string, bStr: string) => {
    const aNorm = toEnDigits(aStr).trim();
    const bNorm = toEnDigits(bStr).trim();

    return aNorm.localeCompare(bNorm, undefined, {
        numeric: true,
        sensitivity: "base",
    });
};

const toBnNumber = (num: number) => {
    return num.toLocaleString("bn-BD");
};

export default function AllAnsarAdmin() {
    const [ansers, setAnsers] = useState<AnsarItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [typeFilter, setTypeFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 15;

    // Edit Modal State
    const [editingAnser, setEditingAnser] = useState<AnsarItem | null>(null);
    const [editFormData, setEditFormData] = useState<Partial<AnsarItem>>({});
    const [isUpdating, setIsUpdating] = useState(false);

    // Delete Modal State
    const [deletingAnser, setDeletingAnser] = useState<AnsarItem | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);

    const API_URL =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    // Manual refresh function for the refresh button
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
                throw new Error(data.message || "আনসারদের তালিকা পাওয়া যায়নি");
            }
        } catch (err: unknown) {
            console.error("Fetch all ansers error:", err);
            const msg =
                err instanceof Error
                    ? err.message
                    : "সার্ভারের সাথে যোগাযোগ করা যাচ্ছে না। ব্যাকএন্ড পোর্ট ৫০০০ চালু আছে কিনা নিশ্চিত করুন।";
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
                        setError(data.message || "আনসারদের তালিকা পাওয়া যায়নি");
                    }
                }
            } catch (err: unknown) {
                if (isMounted) {
                    const msg =
                        err instanceof Error
                            ? err.message
                            : "সার্ভারের সাথে যোগাযোগ করা যাচ্ছে না। ব্যাকএন্ড পোর্ট ৫০০০ চালু আছে কিনা নিশ্চিত করুন।";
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

    // Format created date
    const formatDate = (dateString?: string) => {
        if (!dateString) return "-";
        try {
            return new Date(dateString).toLocaleDateString("bn-BD", {
                year: "numeric",
                month: "short",
                day: "numeric",
            });
        } catch {
            return dateString;
        }
    };

    // Badge Color Style
    const getBadgeTypeStyle = (type?: string) => {
        switch (type) {
            case "কমলা":
                return "bg-amber-100 text-amber-900 border-amber-300";
            case "লাল":
                return "bg-rose-100 text-rose-800 border-rose-300";
            case "সবুজ":
                return "bg-emerald-100 text-emerald-800 border-emerald-300";
            case "সাদা":
                return "bg-gray-100 text-gray-800 border-gray-300";
            case "হলুদ":
                return "bg-yellow-100 text-yellow-800 border-yellow-300";
            default:
                return "bg-slate-100 text-slate-700 border-slate-300";
        }
    };

    // Open Edit Modal
    const handleOpenEdit = (item: AnsarItem) => {
        setEditingAnser(item);
        setEditFormData({
            name: item.name || "",
            mobile: item.mobile || "",
            badgeNo: item.badgeNo || "",
            badgeType: item.badgeType || "লাল",
            idNo: item.idNo || "",
            codeNo: item.codeNo || "",
            fatherName: item.fatherName || "",
            motherName: item.motherName || "",
        });
    };

    // Close Edit Modal
    const handleCloseEdit = () => {
        setEditingAnser(null);
        setEditFormData({});
        setIsUpdating(false);
    };

    // Handle Edit Input Changes
    const handleEditChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setEditFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Save Edit (PUT /api/anser/:id)
    const handleSaveEdit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingAnser) return;

        if (!editFormData.name?.trim()) {
            toast.error("অনুগ্রহ করে আনসারের নাম লিখুন");
            return;
        }
        if (!editFormData.badgeNo?.trim()) {
            toast.error("অনুগ্রহ করে ব্যাজ নম্বর লিখুন");
            return;
        }

        try {
            setIsUpdating(true);
            const res = await fetch(`${API_URL}/api/anser/${editingAnser._id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(editFormData),
            });

            const data = await res.json();
            if (!res.ok || !data.success) {
                throw new Error(data.message || "আপডেট ব্যর্থ হয়েছে");
            }

            toast.success("আনসার তথ্য সফলভাবে আপডেট করা হয়েছে!");
            setAnsers((prev) =>
                prev.map((item) =>
                    item._id === editingAnser._id ? { ...item, ...data.data } : item
                )
            );
            handleCloseEdit();
        } catch (err: unknown) {
            console.error("Update error:", err);
            const msg =
                err instanceof Error ? err.message : "তথ্য আপডেট করতে সমস্যা হয়েছে";
            toast.error(msg);
        } finally {
            setIsUpdating(false);
        }
    };

    // Delete Anser (DELETE /api/anser/:id)
    const handleConfirmDelete = async () => {
        if (!deletingAnser) return;

        try {
            setIsDeleting(true);
            const res = await fetch(`${API_URL}/api/anser/${deletingAnser._id}`, {
                method: "DELETE",
            });

            const data = await res.json();
            if (!res.ok || !data.success) {
                throw new Error(data.message || "মুছে ফেলতে ব্যর্থ হয়েছে");
            }

            toast.success(`"${deletingAnser.name}" সফলভাবে মুছে ফেলা হয়েছে!`);
            setAnsers((prev) => prev.filter((item) => item._id !== deletingAnser._id));
            setDeletingAnser(null);
        } catch (err: unknown) {
            console.error("Delete error:", err);
            const msg =
                err instanceof Error ? err.message : "মুছতে সমস্যা হয়েছে";
            toast.error(msg);
        } finally {
            setIsDeleting(false);
        }
    };

    // Filter, Search & Serial Sort
    const filteredAnsers = useMemo(() => {
        const list = ansers.filter((item) => {
            // Badge type filter
            if (typeFilter !== "all" && item.badgeType !== typeFilter) {
                return false;
            }

            // Search term
            if (searchTerm.trim()) {
                const term = searchTerm.toLowerCase();
                const matchName = item.name?.toLowerCase().includes(term);
                const matchBadge = item.badgeNo?.toLowerCase().includes(term);
                const matchMobile = item.mobile?.toLowerCase().includes(term);
                const matchId = item.idNo?.toLowerCase().includes(term);
                const matchCode = item.codeNo?.toLowerCase().includes(term);
                const matchFather = item.fatherName?.toLowerCase().includes(term);
                const matchMother = item.motherName?.toLowerCase().includes(term);
                const matchAddedBy =
                    item.addedByName?.toLowerCase().includes(term) ||
                    item.addedByEmail?.toLowerCase().includes(term);

                return (
                    matchName ||
                    matchBadge ||
                    matchMobile ||
                    matchId ||
                    matchCode ||
                    matchFather ||
                    matchMother ||
                    matchAddedBy
                );
            }

            return true;
        });

        // Natural serial sort by badgeNo (১ → ৯)
        return list.sort((a, b) => compareBadgeNo(a.badgeNo, b.badgeNo));
    }, [ansers, typeFilter, searchTerm]);

    // Pagination calculation
    const totalPages = Math.max(1, Math.ceil(filteredAnsers.length / itemsPerPage));
    const safeCurrentPage = Math.min(currentPage, totalPages);
    const paginatedAnsers = useMemo(() => {
        const start = (safeCurrentPage - 1) * itemsPerPage;
        return filteredAnsers.slice(start, start + itemsPerPage);
    }, [filteredAnsers, safeCurrentPage, itemsPerPage]);

    // Overall Statistics
    const stats = useMemo(() => {
        const orangeCount = ansers.filter((a) => a.badgeType === "কমলা").length;
        const redCount = ansers.filter((a) => a.badgeType === "লাল").length;
        const otherCount = ansers.filter(
            (a) => a.badgeType !== "কমলা" && a.badgeType !== "লাল"
        ).length;
        return {
            total: ansers.length,
            orangeCount,
            redCount,
            otherCount,
        };
    }, [ansers]);

    return (
        <div className="space-y-6">
            {/* Top Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#073624] tracking-tight flex items-center gap-2">
                        <Users className="w-6 h-6 text-[#e5b144]" />
                        <span>সকল আনসার সদস্য ব্যবস্থাপনা</span>
                    </h1>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                        সিস্টেমে রেজিস্টার্ড সকল আনসার সদস্যদের তালিকা, তথ্য সম্পাদনা (Edit) এবং অপসারণ (Delete)।
                    </p>
                </div>

                <div className="flex items-center gap-2.5 flex-wrap">
                    <Link
                        href="/allanser"
                        target="_blank"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-gray-700 hover:bg-gray-50 border border-gray-300 text-xs sm:text-sm font-medium transition shadow-2xs"
                        title="মূল অফিসিয়াল রেজিস্টার বইয়ের প্রিন্ট কপি দেখুন"
                    >
                        <Printer className="w-4 h-4 text-[#073624]" />
                        <span>রেজিস্টার প্রিন্ট ভিউ</span>
                    </Link>

                    <button
                        type="button"
                        onClick={fetchAllAnsers}
                        disabled={loading}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 text-[#073624] hover:bg-emerald-100 border border-emerald-200 text-xs sm:text-sm font-semibold transition cursor-pointer disabled:opacity-50"
                    >
                        <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
                        <span>রিফ্রেশ</span>
                    </button>
                </div>
            </div>

            {/* Stats Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#073624] flex items-center justify-center font-bold">
                        <Users className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">মোট আনসার</p>
                        <p className="text-lg sm:text-xl font-bold text-[#073624]">
                            {toBnNumber(stats.total)} জন
                        </p>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                        <Award className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">কমলা ব্যাজ</p>
                        <p className="text-lg sm:text-xl font-bold text-amber-700">
                            {toBnNumber(stats.orangeCount)} জন
                        </p>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center font-bold">
                        <Award className="w-5 h-5 text-rose-600" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">লাল ব্যাজ</p>
                        <p className="text-lg sm:text-xl font-bold text-rose-700">
                            {toBnNumber(stats.redCount)} জন
                        </p>
                    </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
                        <ShieldCheck className="w-5 h-5 text-slate-600" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">অন্যান্য ব্যাজ</p>
                        <p className="text-lg sm:text-xl font-bold text-slate-700">
                            {toBnNumber(stats.otherCount)} জন
                        </p>
                    </div>
                </div>
            </div>

            {/* Search & Filter Bar */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-xs p-3.5 sm:p-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="relative sm:col-span-2">
                        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                            placeholder="নাম, ব্যাজ নং, মোবাইল, আইডি, কোড অথবা যুক্তকারীর নাম দিয়ে খুঁজুন..."
                            className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624]"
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
                                <X className="w-4 h-4" />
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
                            className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] cursor-pointer"
                        >
                            <option value="all">সব ব্যাজের ধরন ({toBnNumber(ansers.length)})</option>
                            <option value="কমলা">কমলা ({toBnNumber(stats.orangeCount)})</option>
                            <option value="লাল">লাল ({toBnNumber(stats.redCount)})</option>
                            <option value="সবুজ">সবুজ</option>
                            <option value="সাদা">সাদা</option>
                            <option value="হলুদ">হলুদ</option>
                        </select>
                    </div>
                </div>

                {/* Active Filter Info */}
                {(searchTerm || typeFilter !== "all") && (
                    <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                        <span>
                            ফিল্টার অনুযায়ী মোট ফলাফল:{" "}
                            <strong className="text-[#073624] font-semibold">
                                {toBnNumber(filteredAnsers.length)}
                            </strong>{" "}
                            জন
                        </span>
                        <button
                            type="button"
                            onClick={() => {
                                setSearchTerm("");
                                setTypeFilter("all");
                                setCurrentPage(1);
                            }}
                            className="text-red-600 hover:underline cursor-pointer"
                        >
                            সব ফিল্টার সাফ করুন
                        </button>
                    </div>
                )}
            </div>

            {/* Error Alert */}
            {error && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" />
                    <div className="text-xs sm:text-sm">
                        <p className="font-medium">{error}</p>
                        <p className="mt-1 text-red-600 text-xs">
                            ব্যাকএন্ড সার্ভার চালু করতে টার্মিনালে <code className="bg-red-100 px-1 py-0.5 rounded font-mono">cd backend && npm run dev</code> কমান্ড দিন।
                        </p>
                    </div>
                </div>
            )}

            {/* Main Table / States */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
                {loading ? (
                    <div className="p-16 flex flex-col items-center justify-center text-gray-500">
                        <Loader2 className="w-8 h-8 animate-spin text-[#073624] mb-3" />
                        <p className="text-sm">আনসারদের তালিকা লোড হচ্ছে...</p>
                    </div>
                ) : filteredAnsers.length === 0 ? (
                    <div className="p-16 text-center text-gray-500">
                        <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-base font-semibold text-gray-700">কোনো আনসার তথ্য পাওয়া যায়নি</p>
                        <p className="text-xs text-gray-400 mt-1">
                            {searchTerm || typeFilter !== "all"
                                ? "আপনার দেওয়া ফিল্টারের সাথে কোনো রেকর্ড মেলেনি।"
                                : "ডাটাবেজে এখনও কোনো আনসার সদস্য যুক্ত করা হয়নি।"}
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs sm:text-sm border-collapse">
                                <thead>
                                    <tr className="bg-gray-50/80 border-b border-gray-200 text-gray-700 font-semibold">
                                        <th className="py-3 px-3 sm:px-4 w-12 text-center">ক্রঃ</th>
                                        <th className="py-3 px-3 sm:px-4">ব্যাজ নং ও ধরন</th>
                                        <th className="py-3 px-3 sm:px-4">নাম ও মোবাইল</th>
                                        <th className="py-3 px-3 sm:px-4">আইডি ও কোড</th>
                                        <th className="py-3 px-3 sm:px-4">পিতা ও মাতা</th>
                                        <th className="py-3 px-3 sm:px-4">যুক্ত করেছেন</th>
                                        <th className="py-3 px-3 sm:px-4">তারিখ</th>
                                        <th className="py-3 px-3 sm:px-4 text-center w-28">অ্যাকশন</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {paginatedAnsers.map((item, idx) => {
                                        const serialNumber = (safeCurrentPage - 1) * itemsPerPage + idx + 1;
                                        return (
                                            <tr
                                                key={item._id}
                                                className="hover:bg-emerald-50/20 transition-colors"
                                            >
                                                {/* Serial */}
                                                <td className="py-3 px-3 sm:px-4 text-center font-mono text-gray-500">
                                                    {toBnNumber(serialNumber)}
                                                </td>

                                                {/* Badge No & Type */}
                                                <td className="py-3 px-3 sm:px-4">
                                                    <div className="flex flex-col gap-1 items-start">
                                                        <span className="font-semibold text-gray-900 font-mono text-xs sm:text-sm">
                                                            {item.badgeNo || "-"}
                                                        </span>
                                                        <span
                                                            className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium border ${getBadgeTypeStyle(
                                                                item.badgeType
                                                            )}`}
                                                        >
                                                            {item.badgeType || "লাল"}
                                                        </span>
                                                    </div>
                                                </td>

                                                {/* Name & Mobile */}
                                                <td className="py-3 px-3 sm:px-4">
                                                    <div className="font-semibold text-gray-900">{item.name}</div>
                                                    {item.mobile ? (
                                                        <a
                                                            href={`tel:${item.mobile}`}
                                                            className="inline-flex items-center gap-1 text-xs text-gray-600 hover:text-[#073624] font-mono mt-0.5"
                                                        >
                                                            <Phone className="w-3 h-3 text-gray-400" />
                                                            <span>{item.mobile}</span>
                                                        </a>
                                                    ) : (
                                                        <span className="text-xs text-gray-400">-</span>
                                                    )}
                                                </td>

                                                {/* ID No & Code */}
                                                <td className="py-3 px-3 sm:px-4 font-mono">
                                                    <div className="text-gray-900 uppercase font-medium">
                                                        {item.idNo || "-"}
                                                    </div>
                                                    <div className="text-gray-500 text-xs uppercase mt-0.5">
                                                        {item.codeNo || "-"}
                                                    </div>
                                                </td>

                                                {/* Father & Mother */}
                                                <td className="py-3 px-3 sm:px-4 text-xs text-gray-700">
                                                    <div>
                                                        <span className="text-gray-400">পিতা: </span>
                                                        {item.fatherName || "-"}
                                                    </div>
                                                    <div className="mt-0.5">
                                                        <span className="text-gray-400">মাতা: </span>
                                                        {item.motherName || "-"}
                                                    </div>
                                                </td>

                                                {/* Added By */}
                                                <td className="py-3 px-3 sm:px-4 text-xs">
                                                    <div className="font-medium text-gray-800">
                                                        {item.addedByName || "স্বয়ংক্রিয় / অজানা"}
                                                    </div>
                                                    {item.addedByEmail && (
                                                        <div className="text-gray-400 font-mono text-[11px] truncate max-w-[140px]" title={item.addedByEmail}>
                                                            {item.addedByEmail}
                                                        </div>
                                                    )}
                                                </td>

                                                {/* Date */}
                                                <td className="py-3 px-3 sm:px-4 text-xs text-gray-600 whitespace-nowrap">
                                                    {formatDate(item.createdAt)}
                                                </td>

                                                {/* Actions: Edit & Delete */}
                                                <td className="py-3 px-3 sm:px-4 text-center">
                                                    <div className="flex items-center justify-center gap-1.5">
                                                        <button
                                                            type="button"
                                                            onClick={() => handleOpenEdit(item)}
                                                            className="p-1.5 rounded-lg text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
                                                            title="সম্পাদনা করুন (Edit)"
                                                        >
                                                            <Pencil className="w-4 h-4" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => setDeletingAnser(item)}
                                                            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer"
                                                            title="মুছে ফেলুন (Delete)"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="p-3.5 sm:p-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
                                <div>
                                    মোট {toBnNumber(filteredAnsers.length)} জনের মধ্যে{" "}
                                    {toBnNumber((safeCurrentPage - 1) * itemsPerPage + 1)} থেকে{" "}
                                    {toBnNumber(Math.min(safeCurrentPage * itemsPerPage, filteredAnsers.length))} জন দেখাচ্ছে (পৃষ্ঠা {toBnNumber(safeCurrentPage)} / {toBnNumber(totalPages)})
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                        disabled={safeCurrentPage === 1}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                                    >
                                        <ChevronLeft className="w-4 h-4" />
                                        <span>পূর্ববর্তী</span>
                                    </button>

                                    {Array.from({ length: totalPages }).map((_, idx) => {
                                        const pageNum = idx + 1;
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
                                                    className={`min-w-[32px] h-8 rounded-lg font-mono transition cursor-pointer flex items-center justify-center ${safeCurrentPage === pageNum
                                                            ? "bg-[#073624] text-white"
                                                            : "border border-gray-200 hover:bg-gray-50 text-gray-700"
                                                        }`}
                                                >
                                                    {toBnNumber(pageNum)}
                                                </button>
                                            );
                                        }
                                        if (pageNum === safeCurrentPage - 2 || pageNum === safeCurrentPage + 2) {
                                            return <span key={pageNum} className="text-gray-400 px-1">...</span>;
                                        }
                                        return null;
                                    })}

                                    <button
                                        type="button"
                                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                        disabled={safeCurrentPage === totalPages}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                                    >
                                        <span>পরবর্তী</span>
                                        <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Edit Ansar Modal */}
            {editingAnser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                        {/* Modal Header */}
                        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-emerald-50/50">
                            <div className="flex items-center gap-2.5">
                                <div className="w-9 h-9 rounded-xl bg-[#073624] text-white flex items-center justify-center">
                                    <Pencil className="w-4 h-4 text-[#e5b144]" />
                                </div>
                                <div>
                                    <h3 className="text-base sm:text-lg font-bold text-[#073624]">
                                        আনসার তথ্য সম্পাদনা (Edit Ansar)
                                    </h3>
                                    <p className="text-xs text-gray-500">
                                        রেকর্ড আইডি: {editingAnser._id}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleCloseEdit}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                                aria-label="বন্ধ করুন"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Modal Form */}
                        <form onSubmit={handleSaveEdit} className="p-4 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {/* নাম */}
                                <div>
                                    <label
                                        htmlFor="edit_name"
                                        className="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                                    >
                                        নাম <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <User className="w-4 h-4" />
                                        </div>
                                        <input
                                            id="edit_name"
                                            name="name"
                                            type="text"
                                            required
                                            value={editFormData.name || ""}
                                            onChange={handleEditChange}
                                            placeholder="আনসারের পূর্ণ নাম"
                                            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624]"
                                        />
                                    </div>
                                </div>

                                {/* মোবাইল নম্বর */}
                                <div>
                                    <label
                                        htmlFor="edit_mobile"
                                        className="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                                    >
                                        মোবাইল নম্বর
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <Phone className="w-4 h-4" />
                                        </div>
                                        <input
                                            id="edit_mobile"
                                            name="mobile"
                                            type="tel"
                                            value={editFormData.mobile || ""}
                                            onChange={handleEditChange}
                                            placeholder="01XXXXXXXXX"
                                            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624]"
                                        />
                                    </div>
                                </div>

                                {/* ব্যাজ নং */}
                                <div>
                                    <label
                                        htmlFor="edit_badgeNo"
                                        className="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                                    >
                                        ব্যাজ নং <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <Hash className="w-4 h-4" />
                                        </div>
                                        <input
                                            id="edit_badgeNo"
                                            name="badgeNo"
                                            type="text"
                                            required
                                            value={editFormData.badgeNo || ""}
                                            onChange={handleEditChange}
                                            placeholder="উদাঃ ৪৬/৭"
                                            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624]"
                                        />
                                    </div>
                                </div>

                                {/* ব্যাজের ধরন */}
                                <div>
                                    <label
                                        htmlFor="edit_badgeType"
                                        className="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                                    >
                                        ব্যাজের ধরন
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <Award className="w-4 h-4" />
                                        </div>
                                        <select
                                            id="edit_badgeType"
                                            name="badgeType"
                                            value={editFormData.badgeType || "লাল"}
                                            onChange={handleEditChange}
                                            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] bg-white cursor-pointer"
                                        >
                                            <option value="কমলা">কমলা</option>
                                            <option value="লাল">লাল</option>
                                            <option value="সবুজ">সবুজ</option>
                                            <option value="সাদা">সাদা</option>
                                            <option value="হলুদ">হলুদ</option>
                                        </select>
                                    </div>
                                </div>

                                {/* আইডি নং */}
                                <div>
                                    <label
                                        htmlFor="edit_idNo"
                                        className="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                                    >
                                        আইডি নং
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <Fingerprint className="w-4 h-4" />
                                        </div>
                                        <input
                                            id="edit_idNo"
                                            name="idNo"
                                            type="text"
                                            value={editFormData.idNo || ""}
                                            onChange={handleEditChange}
                                            placeholder="উদাঃ ACFD52879M"
                                            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] uppercase"
                                        />
                                    </div>
                                </div>

                                {/* কোড নং */}
                                <div>
                                    <label
                                        htmlFor="edit_codeNo"
                                        className="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                                    >
                                        কোড নং
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <Hash className="w-4 h-4" />
                                        </div>
                                        <input
                                            id="edit_codeNo"
                                            name="codeNo"
                                            type="text"
                                            value={editFormData.codeNo || ""}
                                            onChange={handleEditChange}
                                            placeholder="উদাঃ BDSHA1256B"
                                            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] uppercase"
                                        />
                                    </div>
                                </div>

                                {/* পিতার নাম */}
                                <div>
                                    <label
                                        htmlFor="edit_fatherName"
                                        className="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                                    >
                                        পিতার নাম
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <User className="w-4 h-4" />
                                        </div>
                                        <input
                                            id="edit_fatherName"
                                            name="fatherName"
                                            type="text"
                                            value={editFormData.fatherName || ""}
                                            onChange={handleEditChange}
                                            placeholder="পিতার পূর্ণ নাম"
                                            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624]"
                                        />
                                    </div>
                                </div>

                                {/* মাতার নাম */}
                                <div>
                                    <label
                                        htmlFor="edit_motherName"
                                        className="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                                    >
                                        মাতার নাম
                                    </label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                            <User className="w-4 h-4" />
                                        </div>
                                        <input
                                            id="edit_motherName"
                                            name="motherName"
                                            type="text"
                                            value={editFormData.motherName || ""}
                                            onChange={handleEditChange}
                                            placeholder="মাতার পূর্ণ নাম"
                                            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624]"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Modal Action Buttons */}
                            <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={handleCloseEdit}
                                    className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                                >
                                    বাতিল করুন
                                </button>

                                <button
                                    type="submit"
                                    disabled={isUpdating}
                                    className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#073624] hover:bg-[#0a4831] text-white text-xs sm:text-sm font-semibold shadow-xs transition cursor-pointer disabled:opacity-60"
                                >
                                    {isUpdating ? (
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <Save className="w-4 h-4" />
                                    )}
                                    <span>{isUpdating ? "সংরক্ষণ হচ্ছে..." : "পরিবর্তন সংরক্ষণ করুন"}</span>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deletingAnser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                        <div className="p-5 text-center">
                            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3">
                                <Trash2 className="w-6 h-6" />
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
                                আনসার সদস্য মুছে ফেলতে চান?
                            </h3>
                            <p className="text-xs sm:text-sm text-gray-500 mb-4">
                                আপনি কি নিশ্চিত যে{" "}
                                <span className="font-semibold text-gray-800">
                                    &quot;{deletingAnser.name}&quot;
                                </span>{" "}
                                (ব্যাজ নং: <span className="font-mono">{deletingAnser.badgeNo}</span>)-কে ডাটাবেজ থেকে স্থায়ীভাবে মুছে ফেলতে চান? এই কাজটি পূর্বাবস্থায় ফিরিয়ে আনা যাবে না।
                            </p>

                            <div className="flex items-center justify-center gap-3">
                                <button
                                    type="button"
                                    disabled={isDeleting}
                                    onClick={() => setDeletingAnser(null)}
                                    className="px-4 py-2 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs sm:text-sm font-medium transition cursor-pointer"
                                >
                                    বাতিল
                                </button>
                                <button
                                    type="button"
                                    disabled={isDeleting}
                                    onClick={handleConfirmDelete}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold transition cursor-pointer disabled:opacity-60 shadow-xs"
                                >
                                    {isDeleting ? (
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <Trash2 className="w-4 h-4" />
                                    )}
                                    <span>{isDeleting ? "মুছে ফেলা হচ্ছে..." : "হ্যাঁ, মুছে ফেলুন"}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
