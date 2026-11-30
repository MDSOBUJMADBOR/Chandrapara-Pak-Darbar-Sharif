"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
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
  Plus,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import Link from "next/link";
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
  createdAt: string;
}

// Helper to convert Bengali digits (০-৯) to English digits (0-9)
const toEnDigits = (str: string) => {
  return (str || "").replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
};

// Compare badge numbers numerically & serially (e.g. 46/7 before 46/52, ১/২ before ১/১০)
const compareBadgeNo = (aStr: string, bStr: string) => {
  const aNorm = toEnDigits(aStr).trim();
  const bNorm = toEnDigits(bStr).trim();

  return aNorm.localeCompare(bNorm, undefined, {
    numeric: true,
    sensitivity: "base",
  });
};

export default function ManageAnsar() {
  const { data: session } = authClient.useSession();
  const currentUser = session?.user;
  const userEmail = currentUser?.email;

  const [ansers, setAnsers] = useState<AnsarItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // Edit Modal State
  const [editingAnser, setEditingAnser] = useState<AnsarItem | null>(null);
  const [editFormData, setEditFormData] = useState<Partial<AnsarItem>>({});
  const [isUpdating, setIsUpdating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  // Fetch only the logged-in user's added Ansers
  const fetchMyAnsers = useCallback(async () => {
    if (!userEmail) return;

    try {
      setLoading(true);
      setError(null);
      const res = await fetch(
        `${API_URL}/api/anser?email=${encodeURIComponent(userEmail)}`,
        { cache: "no-store" }
      );

      if (!res.ok) {
        throw new Error(`সার্ভার এরর (${res.status})`);
      }

      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setAnsers(data.data);
      } else {
        throw new Error(data.message || "আনসারদের তথ্য পাওয়া যায়নি");
      }
    } catch (err: unknown) {
      console.error("Fetch ansers error:", err);
      const msg =
        err instanceof Error
          ? err.message
          : "সার্ভারের সাথে যোগাযোগ করা যাচ্ছে না। নিশ্চিত করুন ব্যাকএন্ড চালু আছে।";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [API_URL, userEmail]);

  // Load on mount or when user session is available
  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      if (!userEmail) {
        return;
      }

      try {
        const res = await fetch(
          `${API_URL}/api/anser?email=${encodeURIComponent(userEmail)}`,
          { cache: "no-store" }
        );

        if (!res.ok) {
          throw new Error(`সার্ভার এরর (${res.status})`);
        }

        const data = await res.json();
        if (isMounted) {
          if (data.success && Array.isArray(data.data)) {
            setAnsers(data.data);
          } else {
            setError(data.message || "আনসারদের তথ্য পাওয়া যায়নি");
          }
        }
      } catch (err: unknown) {
        if (isMounted) {
          const msg =
            err instanceof Error
              ? err.message
              : "সার্ভারের সাথে যোগাযোগ করা যাচ্ছে না।";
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
  }, [API_URL, userEmail]);

  // Open Edit Modal
  const handleOpenEdit = (anser: AnsarItem) => {
    setEditingAnser(anser);
    setEditFormData({
      name: anser.name || "",
      mobile: anser.mobile || "",
      badgeNo: anser.badgeNo || "",
      badgeType: anser.badgeType || "লাল",
      idNo: anser.idNo || "",
      codeNo: anser.codeNo || "",
      fatherName: anser.fatherName || "",
      motherName: anser.motherName || "",
    });
  };

  // Close Edit Modal
  const handleCloseEdit = () => {
    setEditingAnser(null);
    setEditFormData({});
  };

  // Edit Form Input Change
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
      toast.warning("অনুগ্রহ করে আনসারের নাম লিখুন");
      return;
    }

    if (!editFormData.badgeNo?.trim()) {
      toast.warning("অনুগ্রহ করে ব্যাজ নং লিখুন");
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
        throw new Error(data.message || "আপডেট করতে ব্যর্থ হয়েছে");
      }

      toast.success("আনসার তথ্য সফলভাবে আপডেট করা হয়েছে");
      console.log("✅ আনসার আপডেট সফল:", data.data);

      // স্থানীয় স্টেট আপডেট
      setAnsers((prev) =>
        prev.map((item) =>
          item._id === editingAnser._id ? { ...item, ...data.data } : item
        )
      );

      handleCloseEdit();
    } catch (err: unknown) {
      console.error("Update error:", err);
      const msg =
        err instanceof Error ? err.message : "আপডেট করতে সমস্যা হয়েছে";
      toast.error(msg);
    } finally {
      setIsUpdating(false);
    }
  };

  // Delete Anser (DELETE /api/anser/:id)
  const handleDeleteAnser = async (id: string, name: string) => {
    const confirmed = window.confirm(
      `আপনি কি নিশ্চিত "${name}" আনসারের রেকর্ড মুছে ফেলতে চান?`
    );
    if (!confirmed) return;

    try {
      setDeletingId(id);
      const res = await fetch(`${API_URL}/api/anser/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "মুছে ফেলতে ব্যর্থ হয়েছে");
      }

      toast.success(`"${name}" সফলভাবে মুছে ফেলা হয়েছে`);
      console.log(`🗑️ আনসার মুছে ফেলা হয়েছে (ID: ${id})`);

      setAnsers((prev) => prev.filter((item) => item._id !== id));
    } catch (err: unknown) {
      console.error("Delete error:", err);
      const msg =
        err instanceof Error ? err.message : "মুছতে সমস্যা হয়েছে";
      toast.error(msg);
    } finally {
      setDeletingId(null);
    }
  };

  // Filter, Search & Serial Sort Logic (Sorted by badgeNo)
  const filteredAnsers = useMemo(() => {
    const list = ansers.filter((item) => {
      // Type filter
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

    // Sort by badgeNo in serial (ascending or descending)
    return list.sort((a, b) => {
      const cmp = compareBadgeNo(a.badgeNo, b.badgeNo);
      return sortOrder === "asc" ? cmp : -cmp;
    });
  }, [ansers, typeFilter, searchTerm, sortOrder]);

  // Statistics for this group leader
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

  // Badge Color Style
  const getBadgeTypeStyle = (type: string) => {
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
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-gray-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#073624] tracking-tight">
            আমার যুক্তকৃত আনসার ব্যবস্থাপনা
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            আপনার অ্যাকাউন্ট ({currentUser?.email || "লোড হচ্ছে..."}) থেকে যুক্তকৃত সকল আনসারদের তালিকা পর্যালোচনা, এডিট এবং ডিলিট করুন।
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={fetchMyAnsers}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-50 text-[#073624] hover:bg-emerald-100 border border-emerald-200 text-xs sm:text-sm font-semibold transition-all cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
            />
            <span>রিফ্রেশ</span>
          </button>

          <Link
            href="/dashboard/groupleader/addanser"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-[#073a27] to-[#0c4e35] hover:from-[#094831] hover:to-[#0f5c3f] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>নতুন যোগ করুন</span>
          </Link>
        </div>
      </div>

      {/* Summary Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#073624] flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-500">আমার মোট আনসার</p>
            <p className="text-lg sm:text-xl font-bold text-[#073624]">
              {stats.total} জন
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-500">কমলা ব্যাজ</p>
            <p className="text-lg sm:text-xl font-bold text-amber-800">
              {stats.orangeCount} জন
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-rose-100 text-rose-800 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-500">লাল ব্যাজ</p>
            <p className="text-lg sm:text-xl font-bold text-rose-800">
              {stats.redCount} জন
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-500">অন্যান্য ধরন</p>
            <p className="text-lg sm:text-xl font-bold text-emerald-800">
              {stats.otherCount} জন
            </p>
          </div>
        </div>
      </div>

      {/* Filter & Search Controls */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="নাম, ব্যাজ নং, মোবাইল, আইডি বা কোড দিয়ে খুঁজুন..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] text-gray-800 placeholder:text-gray-400"
          />
        </div>

        {/* Filter & Sort Controls */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Badge Serial Sort Button */}
          <button
            type="button"
            onClick={() => setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-emerald-50/60 text-xs font-semibold text-gray-700 transition cursor-pointer shadow-2xs"
            title="ব্যাজ নং অনুযায়ী ক্রমানুসারে সাজান"
          >
            <ArrowUpDown className="w-3.5 h-3.5 text-[#073624]" />
            <span>ব্যাজ সিরিয়াল: {sortOrder === "asc" ? "১ → ৯ (ছোট থেকে বড়)" : "৯ → ১ (বড় থেকে ছোট)"}</span>
          </button>

          {/* Filter Selection */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-gray-500 font-medium">ধরন ফিল্টার:</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium focus:outline-none focus:ring-1 focus:ring-[#073624] cursor-pointer"
            >
              <option value="all">সব ধরন</option>
              <option value="কমলা">কমলা</option>
              <option value="লাল">লাল</option>
              <option value="সবুজ">সবুজ</option>
              <option value="সাদা">সাদা</option>
            </select>
          </div>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" />
          <div className="flex-1 text-xs sm:text-sm">
            <p className="font-semibold">{error}</p>
            <p className="mt-1 text-red-600 text-xs">
              নিশ্চিত করুন ব্যাকএন্ড সার্ভার চালু রয়েছে (যেমন:{" "}
              <code className="bg-red-100 px-1 py-0.5 rounded">
                cd backend && npm run dev
              </code>
              )।
            </p>
          </div>
          <button
            type="button"
            onClick={fetchMyAnsers}
            className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition-colors cursor-pointer"
          >
            পুনরায় চেষ্টা করুন
          </button>
        </div>
      )}

      {/* Main Table / Cards Container */}
      <div className="bg-white rounded-2xl border border-gray-200/90 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-16 flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-[#073624] mb-3" />
            <p className="text-sm font-semibold text-gray-600">
              আপনার যুক্তকৃত আনসারদের তালিকা লোড হচ্ছে...
            </p>
          </div>
        ) : filteredAnsers.length === 0 ? (
          <div className="py-16 px-4 text-center">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-2" />
            <p className="text-base font-semibold text-gray-700">
              কোনো আনসার পাওয়া যায়নি
            </p>
            <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
              {searchTerm || typeFilter !== "all"
                ? "আপনার সার্চ বা ফিল্টার অনুযায়ী কোনো তথ্য পাওয়া যায়নি।"
                : "আপনার অ্যাকাউন্ট থেকে এখনও কোনো আনসার যোগ করা হয়নি। নতুন আনসার যোগ করতে পারেন।"}
            </p>
            <Link
              href="/dashboard/groupleader/addanser"
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#073624] text-white text-xs font-semibold hover:bg-[#0b4d34] transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>নতুন আনসার যোগ করুন</span>
            </Link>
          </div>
        ) : (
          <>
            {/* 1. Mobile Device Card Layout (Visible only on < md) */}
            <div className="block md:hidden p-3 space-y-3 bg-gray-50/60 divide-y divide-gray-100">
              {filteredAnsers.map((item, index) => (
                <div
                  key={item._id}
                  className="bg-white rounded-xl p-3.5 border border-gray-200/90 shadow-xs space-y-3 hover:border-emerald-300 transition-all pt-3 first:pt-3.5"
                >
                  {/* Top Header: Serial, Badge Info, Type & Actions */}
                  <div className="flex items-start justify-between gap-2 pb-2 border-b border-gray-100">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="w-6 h-6 rounded-md bg-emerald-50 text-[#073624] font-bold text-xs flex items-center justify-center">
                        #{index + 1}
                      </span>
                      <div className="flex items-center gap-1">
                        <span className="text-[11px] text-gray-500 font-medium">ব্যাজ:</span>
                        <span className="font-bold text-gray-900 text-sm">{item.badgeNo}</span>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getBadgeTypeStyle(
                          item.badgeType
                        )}`}
                      >
                        {item.badgeType || "লাল"}
                      </span>
                    </div>

                    {/* Action Buttons: Edit & Delete */}
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(item)}
                        className="p-1.5 rounded-lg text-emerald-700 bg-emerald-50 hover:bg-[#073624] hover:text-white border border-emerald-200 transition-colors cursor-pointer"
                        title="তথ্য এডিট করুন"
                        aria-label="তথ্য এডিট করুন"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={deletingId === item._id}
                        onClick={() => handleDeleteAnser(item._id, item.name)}
                        className="p-1.5 rounded-lg text-red-600 bg-red-50 hover:bg-red-600 hover:text-white border border-red-200 transition-colors cursor-pointer disabled:opacity-50"
                        title="রেকর্ড মুছে ফেলুন"
                        aria-label="রেকর্ড মুছে ফেলুন"
                      >
                        {deletingId === item._id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Name & Phone */}
                  <div className="space-y-0.5">
                    <h3 className="text-base font-bold text-[#073624] leading-tight">
                      {item.name}
                    </h3>
                    {item.mobile ? (
                      <a
                        href={`tel:${item.mobile}`}
                        className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-semibold hover:underline"
                      >
                        <Phone className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{item.mobile}</span>
                      </a>
                    ) : (
                      <span className="text-xs text-gray-400">মোবাইল নম্বর নেই</span>
                    )}
                  </div>

                  {/* Details Grid (ID, Code, Father, Mother) */}
                  <div className="grid grid-cols-2 gap-2 text-xs bg-gray-50/90 p-2.5 rounded-lg border border-gray-100">
                    <div>
                      <span className="text-[10px] text-gray-400 font-medium block">আইডি নং</span>
                      <span className="font-mono font-semibold text-gray-800 uppercase text-xs truncate block">
                        {item.idNo || "-"}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-medium block">কোড নং</span>
                      <span className="font-mono font-semibold text-gray-800 uppercase text-xs truncate block">
                        {item.codeNo || "-"}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-medium block">পিতার নাম</span>
                      <span className="text-gray-700 font-medium truncate block">
                        {item.fatherName || "-"}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-medium block">মাতার নাম</span>
                      <span className="text-gray-700 font-medium truncate block">
                        {item.motherName || "-"}
                      </span>
                    </div>
                  </div>

                  {/* Footer info: Added By */}
                  <div className="text-[11px] text-gray-400 flex items-center justify-between pt-0.5">
                    <span>যুক্তকারী:</span>
                    <span className="font-medium text-emerald-700 truncate max-w-[180px]">
                      {item.addedByName || item.addedByEmail}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* 2. Desktop Table Layout (Visible on md and larger) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#05281d] text-[#e0a83b] uppercase text-[11px] tracking-wider font-semibold">
                  <tr>
                    <th className="py-3 px-3 sm:px-4 text-center w-12">ক্র.</th>
                    <th
                      onClick={() => setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))}
                      className="py-3 px-3 sm:px-4 cursor-pointer hover:text-white transition select-none"
                      title="ব্যাজ নং অনুযায়ী ক্রমানুসারে সাজাতে ক্লিক করুন"
                    >
                      <div className="flex items-center gap-1.5">
                        <span>ব্যাজ নং / ধরন</span>
                        {sortOrder === "asc" ? (
                          <ArrowUp className="w-3.5 h-3.5 text-[#e5b144]" />
                        ) : (
                          <ArrowDown className="w-3.5 h-3.5 text-[#e5b144]" />
                        )}
                      </div>
                    </th>
                    <th className="py-3 px-3 sm:px-4">আইডি নং / কোড নং</th>
                    <th className="py-3 px-3 sm:px-4">নাম / মোবাইল</th>
                    <th className="py-3 px-3 sm:px-4 hidden lg:table-cell">
                      পিতা / মাতা
                    </th>
                    <th className="py-3 px-3 sm:px-4">যুক্তকারী</th>
                    <th className="py-3 px-3 sm:px-4 text-right">পদক্ষেপ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredAnsers.map((item, index) => (
                    <tr
                      key={item._id}
                      className="hover:bg-emerald-50/40 transition-colors"
                    >
                      {/* Serial */}
                      <td className="py-3 px-3 sm:px-4 text-center font-bold text-gray-500 text-xs">
                        {index + 1}
                      </td>

                      {/* ব্যাজ নং ও ধরন */}
                      <td className="py-3 px-3 sm:px-4">
                        <div className="flex flex-col items-start gap-1">
                          <span className="font-bold text-gray-900 text-sm">
                            {item.badgeNo}
                          </span>
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getBadgeTypeStyle(
                              item.badgeType
                            )}`}
                          >
                            {item.badgeType || "লাল"}
                          </span>
                        </div>
                      </td>

                      {/* আইডি নং ও কোড নং */}
                      <td className="py-3 px-3 sm:px-4 font-mono">
                        <div className="flex flex-col">
                          <span className="font-semibold text-gray-800 text-xs uppercase">
                            {item.idNo || "-"}
                          </span>
                          <span className="text-[11px] text-gray-500 uppercase">
                            {item.codeNo || "-"}
                          </span>
                        </div>
                      </td>

                      {/* নাম ও মোবাইল */}
                      <td className="py-3 px-3 sm:px-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-[#073624] text-sm">
                            {item.name}
                          </span>
                          <span className="text-xs text-gray-600 flex items-center gap-1 mt-0.5">
                            <Phone className="w-3 h-3 text-gray-400" />
                            {item.mobile || "নম্বর নেই"}
                          </span>
                        </div>
                      </td>

                      {/* পিতা ও মাতা */}
                      <td className="py-3 px-3 sm:px-4 hidden lg:table-cell text-xs text-gray-600">
                        <div>
                          <span className="font-medium text-gray-800">
                            {item.fatherName || "-"}
                          </span>
                          <p className="text-gray-500 text-[11px]">
                            {item.motherName || "-"}
                          </p>
                        </div>
                      </td>

                      {/* যুক্তকারী */}
                      <td className="py-3 px-3 sm:px-4 text-xs text-gray-500">
                        <span className="font-medium text-gray-800 block truncate max-w-[120px]">
                          {item.addedByName || "অজানা"}
                        </span>
                        <span className="text-[10px] text-emerald-700 font-medium block truncate max-w-[120px]">
                          {item.addedByEmail || ""}
                        </span>
                      </td>

                      {/* পদক্ষেপ (Edit & Delete Buttons) */}
                      <td className="py-3 px-3 sm:px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {/* Edit Button */}
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(item)}
                            className="p-1.5 rounded-lg text-emerald-700 hover:text-white hover:bg-[#073624] border border-emerald-300 transition-colors cursor-pointer"
                            title="তথ্য এডিট করুন"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete Button */}
                          <button
                            type="button"
                            disabled={deletingId === item._id}
                            onClick={() =>
                              handleDeleteAnser(item._id, item.name)
                            }
                            className="p-1.5 rounded-lg text-red-600 hover:text-white hover:bg-red-600 border border-red-300 transition-colors cursor-pointer disabled:opacity-50"
                            title="রেকর্ড মুছে ফেলুন"
                          >
                            {deletingId === item._id ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Trash2 className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* Edit Modal Popup */}
      {editingAnser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-emerald-50/60 to-white sticky top-0 z-10">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#073624] text-[#e5b144] flex items-center justify-center">
                  <Pencil className="w-4.5 h-4.5" />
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
            <form onSubmit={handleSaveEdit} className="p-4 sm:p-6 space-y-4">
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

                {/* ধরন */}
                <div>
                  <label
                    htmlFor="edit_badgeType"
                    className="block text-xs sm:text-sm font-medium text-gray-700 mb-1"
                  >
                    ধরন
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <Award className="w-4 h-4" />
                    </div>
                    <input
                      id="edit_badgeType"
                      name="badgeType"
                      type="text"
                      list="editBadgeTypes"
                      value={editFormData.badgeType || ""}
                      onChange={handleEditChange}
                      placeholder="উদাঃ কমলা / লাল"
                      className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624]"
                    />
                    <datalist id="editBadgeTypes">
                      <option value="কমলা" />
                      <option value="লাল" />
                      <option value="সবুজ" />
                      <option value="সাদা" />
                      <option value="হলুদ" />
                    </datalist>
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

              {/* Modal Buttons */}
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
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#073624] hover:bg-[#0a4831] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer disabled:opacity-60"
                >
                  {isUpdating ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  <span>{isUpdating ? "আপডেট হচ্ছে..." : "পরিবর্তন সংরক্ষণ করুন"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
