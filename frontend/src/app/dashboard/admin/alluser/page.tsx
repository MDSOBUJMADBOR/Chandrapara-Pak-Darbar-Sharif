"use client";

import React, { useEffect, useState, useMemo, useCallback } from "react";
import Image from "next/image";
import {
  Users,
  Search,
  ShieldCheck,
  UserCheck,
  UserX,
  Trash2,
  RefreshCw,
  Loader2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { toast } from "react-toastify";

interface UserItem {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "groupleader" | "assistantgroupleader" | "user";
  image?: string;
  createdAt: string;
}

export default function AllUser() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingUser, setDeletingUser] = useState<UserItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const toBnNumber = (num: number) => num.toLocaleString("bn-BD");

  const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  // Fetch users function
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${API_URL}/api/users`, {
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error(`সার্ভার এরর (${res.status})`);
      }

      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setUsers(data.data);
      } else {
        throw new Error(data.message || "ইউজারদের তথ্য পাওয়া যায়নি");
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "ব্যাকএন্ড সার্ভারের সাথে যোগাযোগ করা যাচ্ছে না। অনুগ্রহ করে নিশ্চিত করুন ব্যাকএন্ড চালু আছে।";
      console.error("Fetch users error:", err);
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [API_URL]);

  // Initial fetch on mount
  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        const res = await fetch(`${API_URL}/api/users`, {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error(`সার্ভার এরর (${res.status})`);
        }

        const data = await res.json();
        if (isMounted) {
          if (data.success && Array.isArray(data.data)) {
            setUsers(data.data);
          } else {
            setError(data.message || "ইউজারদের তথ্য পাওয়া যায়নি");
          }
        }
      } catch (err: unknown) {
        if (isMounted) {
          const message =
            err instanceof Error
              ? err.message
              : "ব্যাকএন্ড সার্ভারের সাথে যোগাযোগ করা যাচ্ছে না।";
          setError(message);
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

  // Update user role
  const handleRoleChange = async (userId: string, newRole: string) => {
    try {
      setUpdatingId(userId);
      const res = await fetch(`${API_URL}/api/users/${userId}/role`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role: newRole }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success(data.message || "রোল সফলভাবে আপডেট হয়েছে");
        setUsers((prev) =>
          prev.map((u) =>
            u._id === userId ? { ...u, role: newRole as UserItem["role"] } : u
          )
        );
      } else {
        toast.error(data.message || "রোল পরিবর্তন করা যায়নি");
      }
    } catch (err) {
      console.error("Update role error:", err);
      toast.error("রোল পরিবর্তন করতে সমস্যা হয়েছে");
    } finally {
      setUpdatingId(null);
    }
  };

  // Confirm Delete user (DELETE /api/users/:id)
  const handleConfirmDelete = async () => {
    if (!deletingUser) return;

    try {
      setIsDeleting(true);
      const res = await fetch(`${API_URL}/api/users/${deletingUser._id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      if (data.success) {
        toast.success(`"${deletingUser.name}" সফলভাবে মুছে ফেলা হয়েছে`);
        setUsers((prev) => prev.filter((u) => u._id !== deletingUser._id));
        setDeletingUser(null);
      } else {
        toast.error(data.message || "ইউজার মুছতে সমস্যা হয়েছে");
      }
    } catch (err) {
      console.error("Delete user error:", err);
      toast.error("ইউজার মুছতে ব্যর্থ হয়েছে");
    } finally {
      setIsDeleting(false);
    }
  };

  // Filtered and searched users
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch =
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole =
        roleFilter === "all" ? true : u.role === roleFilter;
      return matchesSearch && matchesRole;
    });
  }, [users, searchTerm, roleFilter]);

  // Pagination calculation (15 users per page)
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedUsers = useMemo(() => {
    const start = (safeCurrentPage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, safeCurrentPage, itemsPerPage]);

  // Role Counts
  const stats = useMemo(() => {
    return {
      total: users.length,
      admin: users.filter((u) => u.role === "admin").length,
      groupleader: users.filter((u) => u.role === "groupleader").length,
      assistantgroupleader: users.filter((u) => u.role === "assistantgroupleader").length,
      user: users.filter((u) => u.role === "user").length,
    };
  }, [users]);

  // Format Date
  const formatDate = (dateString: string) => {
    if (!dateString) return "অজানা";
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString("bn-BD", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            অ্যাডমিন
          </span>
        );
      case "groupleader":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-300">
            <UserCheck className="w-3.5 h-3.5 text-amber-700" />
            গ্রুপ লিডার
          </span>
        );
      case "assistantgroupleader":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-300">
            <UserCheck className="w-3.5 h-3.5 text-blue-700" />
            সহকারী গ্রুপ লিডার
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 border border-gray-300">
            <Users className="w-3.5 h-3.5 text-gray-500" />
            সাধারণ সদস্য
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#073624] tracking-tight">
            সকল ইউজার ও রোল ব্যবস্থাপনা
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            সিস্টেমে রেজিস্টার্ড সকল ব্যবহারকারীদের তালিকা এবং তাদের ভূমিকা নির্ধারণ করুন।
          </p>
        </div>

        <button
          type="button"
          onClick={fetchUsers}
          disabled={loading}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-50 text-[#073624] hover:bg-emerald-100 border border-emerald-200 text-xs sm:text-sm font-semibold transition-all cursor-pointer self-start sm:self-auto disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          <span>রিফ্রেশ করুন</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#073624] flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-500">মোট ইউজার</p>
            <p className="text-lg sm:text-xl font-bold text-[#073624]">
              {stats.total}
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-500">অ্যাডমিন</p>
            <p className="text-lg sm:text-xl font-bold text-emerald-800">
              {stats.admin}
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-500">গ্রুপ লিডার</p>
            <p className="text-lg sm:text-xl font-bold text-amber-800">
              {stats.groupleader}
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center font-bold">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-500">সহকারী গ্রুপ লিডার</p>
            <p className="text-lg sm:text-xl font-bold text-blue-800">
              {stats.assistantgroupleader}
            </p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3 col-span-2 sm:col-span-1">
          <div className="w-10 h-10 rounded-lg bg-gray-100 text-gray-700 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-500">সাধারণ সদস্য</p>
            <p className="text-lg sm:text-xl font-bold text-gray-800">
              {stats.user}
            </p>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="নাম বা ইমেইল দিয়ে খুঁজুন..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#073a27]/20 focus:border-[#073a27]"
          />
        </div>

        {/* Role Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 text-xs">
          <span className="text-gray-500 font-medium mr-1 hidden sm:inline">
            ফিল্টার:
          </span>
          {[
            { key: "all", label: "সকল" },
            { key: "admin", label: "অ্যাডমিন" },
            { key: "groupleader", label: "গ্রুপ লিডার" },
            { key: "assistantgroupleader", label: "সহকারী গ্রুপ লিডার" },
            { key: "user", label: "সাধারণ সদস্য" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setRoleFilter(tab.key);
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap ${roleFilter === tab.key
                ? "bg-[#073624] text-white shadow-xs"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" />
          <div className="flex-1 text-xs sm:text-sm">
            <p className="font-semibold">{error}</p>
            <p className="mt-1 text-red-600 text-xs">
              অনুগ্রহ করে নিশ্চিত করুন যে ব্যাকএন্ড সার্ভার চালু রয়েছে (যেমন:{" "}
              <code className="bg-red-100 px-1 py-0.5 rounded">
                cd backend && npm run dev
              </code>
              )।
            </p>
          </div>
          <button
            type="button"
            onClick={fetchUsers}
            className="px-3 py-1 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition-colors"
          >
            আবার চেষ্টা করুন
          </button>
        </div>
      )}

      {/* Users Table / Content */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-16 flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-[#073624] mb-3" />
            <p className="text-sm font-semibold text-gray-600">
              ইউজারদের তালিকা লোড হচ্ছে...
            </p>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="py-16 px-4 text-center">
            <UserX className="w-10 h-10 text-gray-400 mx-auto mb-2" />
            <p className="text-base font-semibold text-gray-700">
              কোনো ব্যবহারকারী পাওয়া যায়নি
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {searchTerm || roleFilter !== "all"
                ? "আপনার সার্চ বা ফিল্টার শর্ত অনুযায়ী কোনো ফলাফল নেই।"
                : "ডাটাবেসে এখনও কোনো ইউজার নিবন্ধিত হয়নি।"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="py-3.5 px-3 sm:px-4 w-12 text-center">ক্রঃ</th>
                  <th className="py-3.5 px-4">ইউজার</th>
                  <th className="py-3.5 px-4">ইমেইল</th>
                  <th className="py-3.5 px-4">ভূমিকা (Role)</th>
                  <th className="py-3.5 px-4 hidden md:table-cell">
                    রেজিস্ট্রেশন তারিখ
                  </th>
                  <th className="py-3.5 px-4 text-right">পদক্ষেপ (Action)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {paginatedUsers.map((item, idx) => {
                  const serialNumber = (safeCurrentPage - 1) * itemsPerPage + idx + 1;
                  return (
                    <tr
                      key={item._id}
                      className="hover:bg-emerald-50/40 transition-colors"
                    >
                      {/* Serial Number */}
                      <td className="py-3 px-3 sm:px-4 text-center font-mono text-gray-500">
                        {toBnNumber(serialNumber)}
                      </td>

                      {/* User Profile */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          {item.image ? (
                            <Image
                              src={item.image}
                              alt={item.name}
                              width={36}
                              height={36}
                              className="w-9 h-9 rounded-full object-cover border border-emerald-200"
                            />
                          ) : (
                            <div className="w-9 h-9 rounded-full bg-[#073624] text-[#e5b144] flex items-center justify-center font-bold text-xs shadow-xs">
                              {item.name?.charAt(0) || "U"}
                            </div>
                          )}
                          <span className="font-semibold text-gray-900 truncate max-w-[150px] sm:max-w-[200px]">
                            {item.name}
                          </span>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="py-3 px-4 text-gray-600">
                        <span className="truncate block max-w-[180px] sm:max-w-none">
                          {item.email}
                        </span>
                      </td>

                      {/* Role Badge */}
                      <td className="py-3 px-4">{getRoleBadge(item.role)}</td>

                      {/* Registration Date */}
                      <td className="py-3 px-4 text-gray-500 hidden md:table-cell">
                        {formatDate(item.createdAt)}
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right relative">
                        <div className="inline-flex items-center gap-1.5">
                          {/* Quick Role Change Select */}
                          <select
                            disabled={updatingId === item._id}
                            value={item.role}
                            onChange={(e) =>
                              handleRoleChange(item._id, e.target.value)
                            }
                            className="text-xs bg-white border border-gray-300 rounded-md py-1 px-2 text-gray-700 hover:border-[#073624] focus:outline-none focus:ring-1 focus:ring-[#073624] cursor-pointer disabled:opacity-50"
                          >
                            <option value="user">সাধারণ সদস্য</option>
                            <option value="groupleader">গ্রুপ লিডার</option>
                            <option value="assistantgroupleader">সহকারী গ্রুপ লিডার</option>
                            <option value="admin">অ্যাডমিন</option>
                          </select>

                          {/* Delete Button */}
                          <button
                            type="button"
                            disabled={updatingId === item._id || isDeleting}
                            onClick={() => setDeletingUser(item)}
                            className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors cursor-pointer disabled:opacity-50"
                            title="ইউজার মুছুন"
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
        )}

        {/* Pagination Controls */}
        {!loading && filteredUsers.length > 0 && totalPages > 1 && (
          <div className="p-3.5 sm:p-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600">
            <div>
              মোট {toBnNumber(filteredUsers.length)} জন ইউজারের মধ্যে{" "}
              {toBnNumber((safeCurrentPage - 1) * itemsPerPage + 1)} থেকে{" "}
              {toBnNumber(Math.min(safeCurrentPage * itemsPerPage, filteredUsers.length))} জন দেখাচ্ছে (পৃষ্ঠা {toBnNumber(safeCurrentPage)} / {toBnNumber(totalPages)})
            </div>

            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safeCurrentPage === 1}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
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
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
              >
                <span>পরবর্তী</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deletingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="p-5 sm:p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3.5">
                <Trash2 className="w-6 h-6" />
              </div>

              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1.5">
                ইউজার মুছে ফেলতে চান?
              </h3>

              <p className="text-xs sm:text-sm text-gray-500 mb-4">
                আপনি কি নিশ্চিত যে এই ব্যবহারকারীকে সিস্টেম থেকে স্থায়ীভাবে মুছে ফেলতে চান?
              </p>

              {/* User preview card */}
              <div className="bg-gray-50 rounded-xl p-3 text-left border border-gray-200/80 mb-5 flex items-center gap-3">
                {deletingUser.image ? (
                  <Image
                    src={deletingUser.image}
                    alt={deletingUser.name}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover border border-gray-300 flex-shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#073624] text-[#e5b144] flex items-center justify-center font-bold text-sm shadow-xs flex-shrink-0">
                    {deletingUser.name?.charAt(0) || "U"}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {deletingUser.name}
                  </p>
                  <p className="text-xs text-gray-500 font-mono truncate">
                    {deletingUser.email}
                  </p>
                  <div className="mt-1">
                    {getRoleBadge(deletingUser.role)}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() => setDeletingUser(null)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs sm:text-sm font-medium transition cursor-pointer"
                >
                  বাতিল
                </button>
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={handleConfirmDelete}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold transition cursor-pointer disabled:opacity-60 shadow-xs"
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
