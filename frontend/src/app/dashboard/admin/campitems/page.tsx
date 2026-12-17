"use client";

import React, { useState, useMemo } from "react";
import {
  Wrench,
  Printer,
  Search,
  Plus,
  Minus,
  Trash2,
  RotateCcw,
  PackageCheck,
  Layers,
  Lock,
  Loader2,
  Pencil,
  Check,
  X,
} from "lucide-react";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";

interface CampItem {
  id: number;
  name: string;
  quantity: number;
  unit: string;
  remarks: string;
}

const DEFAULT_CAMP_ITEMS: CampItem[] = [
  { id: 1, name: "ওরা", quantity: 11, unit: "টি", remarks: "" },
  { id: 2, name: "দা", quantity: 10, unit: "টি", remarks: "" },
  { id: 3, name: "করাদ", quantity: 2, unit: "টি", remarks: "" },
  { id: 4, name: "প্লাজ", quantity: 4, unit: "টি", remarks: "" },
  { id: 5, name: "কাছি", quantity: 3, unit: "টা", remarks: "" },
  { id: 6, name: "কচি", quantity: 2, unit: "টি", remarks: "" },
  { id: 7, name: "বেঞ্জ", quantity: 6, unit: "টি", remarks: "" },
  { id: 8, name: "খন্তা", quantity: 21, unit: "টি", remarks: "" },
  { id: 9, name: "শাবোল", quantity: 4, unit: "টি", remarks: "" },
  { id: 10, name: "কোদাল", quantity: 13, unit: "টি", remarks: "" },
  { id: 11, name: "ঝারু", quantity: 5, unit: "টি", remarks: "" },
  { id: 12, name: "চাঙ্গারী", quantity: 7, unit: "টি", remarks: "" },
];

const toBnNumber = (num: number): string => {
  const bn = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num).replace(/\d/g, (d) => bn[parseInt(d, 10)]);
};

export default function CampItemsPage() {
  const { data: session, isPending } = authClient.useSession();
  const userRole = (session?.user as { role?: string } | undefined)?.role;
  const isAdmin = userRole === "admin";

  const [items, setItems] = useState<CampItem[]>(DEFAULT_CAMP_ITEMS);
  const [searchTerm, setSearchTerm] = useState("");
  const [division, setDivision] = useState("দায়রা শরীফ - ০৫");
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

  // Add new item inline state
  const [newName, setNewName] = useState("");
  const [newQty, setNewQty] = useState("1");
  const [newUnit, setNewUnit] = useState("টি");
  const [newRemarks, setNewRemarks] = useState("");

  // Inline edit state
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<{
    name: string;
    quantity: number;
    unit: string;
    remarks: string;
  }>({ name: "", quantity: 0, unit: "টি", remarks: "" });

  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return items;
    const term = searchTerm.toLowerCase();
    return items.filter(
      (item) =>
        item.name.toLowerCase().includes(term) ||
        item.remarks.toLowerCase().includes(term)
    );
  }, [items, searchTerm]);

  const totalQuantity = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const handleAdjustQuantity = (id: number, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + delta) }
          : item
      )
    );
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) {
      toast.warning("অনুগ্রহ করে সরঞ্জামের নাম লিখুন");
      return;
    }
    const parsedQty = Math.max(0, parseInt(newQty, 10) || 0);
    const nextId =
      items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;

    setItems((prev) => [
      ...prev,
      {
        id: nextId,
        name: newName.trim(),
        quantity: parsedQty,
        unit: newUnit.trim() || "টি",
        remarks: newRemarks.trim(),
      },
    ]);
    setNewName("");
    setNewQty("1");
    setNewRemarks("");
    toast.success(`"${newName.trim()}" তালিকায় যুক্ত করা হয়েছে`);
  };

  const handleStartEdit = (item: CampItem) => {
    setEditingId(item.id);
    setEditForm({
      name: item.name,
      quantity: item.quantity,
      unit: item.unit,
      remarks: item.remarks,
    });
  };

  const handleSaveEdit = (id: number) => {
    if (!editForm.name.trim()) {
      toast.warning("নাম খালি রাখা যাবে না");
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              name: editForm.name.trim(),
              quantity: Math.max(0, editForm.quantity),
              unit: editForm.unit.trim() || "টি",
              remarks: editForm.remarks.trim(),
            }
          : item
      )
    );
    setEditingId(null);
    toast.success("তথ্য আপডেট করা হয়েছে");
  };

  const handleDelete = (id: number, name: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    toast.info(`"${name}" তালিকা থেকে সরানো হয়েছে`);
  };

  const handleResetDefaults = () => {
    setItems(DEFAULT_CAMP_ITEMS);
    setSearchTerm("");
    setEditingId(null);
    toast.info("মূল তালিকায় রিসেট করা হয়েছে");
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
          .print-only-sheet {
            display: block !important;
            width: 210mm !important;
            min-height: 296mm !important;
            box-sizing: border-box !important;
            padding: 18mm 18mm 16mm 18mm !important;
            margin: 0 auto !important;
            background: #ffffff !important;
            color: #000000 !important;
          }
        }
      `,
        }}
      />

      {/* Screen UI (Hidden on Print) */}
      <div className="space-y-5 no-print">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#073624] text-[11px] font-semibold mb-1.5">
              <Wrench className="w-3.5 h-3.5 text-[#b65e12]" />
              <span>অ্যাডমিন প্যানেল • ক্যাম্প স্টোর</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#073624]">
              ক্যাম্প সরঞ্জাম ও মালামালের তালিকা
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              ক্যাম্প ও খেদমতের কাজের জন্য সংরক্ষিত সকল সরঞ্জামের হিসাব এবং A4
              প্রিন্ট শিট।
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleResetDefaults}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>ডিফল্ট তালিকা</span>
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

        {/* Summary Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-[#073624] flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500">মোট আইটেম ধরন</p>
              <p className="text-lg sm:text-xl font-bold text-[#073624]">
                {toBnNumber(items.length)} টি
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-[#b65e12] flex items-center justify-center">
              <PackageCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500">মোট সরঞ্জাম সংখ্যা</p>
              <p className="text-lg sm:text-xl font-bold text-[#b65e12]">
                {toBnNumber(totalQuantity)} টি
              </p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs col-span-2 sm:col-span-1 flex flex-col justify-center">
            <p className="text-[11px] text-gray-500 mb-1">বিভাগ / শাখা</p>
            <input
              type="text"
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              className="text-xs sm:text-sm font-semibold text-[#073624] border border-gray-200 rounded-lg px-2.5 py-1 focus:outline-none focus:border-[#073624]"
            />
          </div>
        </div>

        {/* Search & Print Meta Bar */}
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="সরঞ্জামের নাম লিখে খুঁজুন (যেমনঃ দা, কোদাল, খন্তা)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624]"
            />
          </div>

          <div>
            <input
              type="text"
              value={recordDate}
              onChange={(e) => setRecordDate(e.target.value)}
              placeholder="তারিখ (প্রিন্টের জন্য)"
              className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624]"
            />
          </div>
        </div>

        {/* Add New Item Quick Form */}
        <form
          onSubmit={handleAddItem}
          className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs grid grid-cols-2 sm:grid-cols-12 gap-2.5 items-end"
        >
          <div className="col-span-2 sm:col-span-4">
            <label className="block text-[11px] font-medium text-gray-600 mb-1">
              নতুন সরঞ্জামের নাম
            </label>
            <input
              type="text"
              placeholder="যেমনঃ বালতি / রশি"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
            />
          </div>

          <div className="col-span-1 sm:col-span-2">
            <label className="block text-[11px] font-medium text-gray-600 mb-1">
              সংখ্যা
            </label>
            <input
              type="number"
              min={0}
              value={newQty}
              onChange={(e) => setNewQty(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
            />
          </div>

          <div className="col-span-1 sm:col-span-2">
            <label className="block text-[11px] font-medium text-gray-600 mb-1">
              একক
            </label>
            <input
              type="text"
              value={newUnit}
              onChange={(e) => setNewUnit(e.target.value)}
              placeholder="টি / টা"
              className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
            />
          </div>

          <div className="col-span-2 sm:col-span-2">
            <label className="block text-[11px] font-medium text-gray-600 mb-1">
              মন্তব্য (ঐচ্ছিক)
            </label>
            <input
              type="text"
              placeholder="অবস্থা / নোট"
              value={newRemarks}
              onChange={(e) => setNewRemarks(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
            />
          </div>

          <div className="col-span-2 sm:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#073624] hover:bg-[#0b4b33] text-white text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4 text-[#f5bf53]" />
              <span>যুক্ত করুন</span>
            </button>
          </div>
        </form>

        {/* Items List (Mobile Cards + Desktop Table) */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
          {filteredItems.length === 0 ? (
            <div className="p-12 text-center text-gray-500 text-sm">
              কোনো সরঞ্জাম পাওয়া যায়নি।
            </div>
          ) : (
            <>
              {/* Mobile Cards (< md) */}
              <div className="block md:hidden p-3 space-y-2.5 bg-gray-50/60">
                {filteredItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl p-3.5 border border-gray-200 shadow-xs space-y-2.5"
                  >
                    {editingId === item.id ? (
                      <div className="space-y-2 text-xs">
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) =>
                              setEditForm((p) => ({ ...p, name: e.target.value }))
                            }
                            className="col-span-2 px-2.5 py-1.5 border border-gray-300 rounded-lg"
                          />
                          <input
                            type="number"
                            min={0}
                            value={editForm.quantity}
                            onChange={(e) =>
                              setEditForm((p) => ({
                                ...p,
                                quantity: parseInt(e.target.value, 10) || 0,
                              }))
                            }
                            className="px-2.5 py-1.5 border border-gray-300 rounded-lg"
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <input
                            type="text"
                            value={editForm.unit}
                            onChange={(e) =>
                              setEditForm((p) => ({ ...p, unit: e.target.value }))
                            }
                            placeholder="টি"
                            className="px-2.5 py-1.5 border border-gray-300 rounded-lg"
                          />
                          <input
                            type="text"
                            value={editForm.remarks}
                            onChange={(e) =>
                              setEditForm((p) => ({
                                ...p,
                                remarks: e.target.value,
                              }))
                            }
                            placeholder="মন্তব্য"
                            className="col-span-2 px-2.5 py-1.5 border border-gray-300 rounded-lg"
                          />
                        </div>
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="px-3 py-1 rounded-lg border border-gray-300 text-gray-600"
                          >
                            বাতিল
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(item.id)}
                            className="px-3 py-1 rounded-lg bg-[#073624] text-white"
                          >
                            সংরক্ষণ
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="w-6 h-6 rounded-md bg-emerald-50 text-[#073624] font-bold text-xs flex items-center justify-center font-mono">
                              {toBnNumber(idx + 1)}
                            </span>
                            <h3 className="font-bold text-gray-900 text-base">
                              {item.name}
                            </h3>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleStartEdit(item)}
                              className="p-1.5 rounded-lg text-gray-500 hover:text-[#073624] hover:bg-emerald-50"
                              aria-label="সম্পাদনা"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(item.id, item.name)}
                              className="p-1.5 rounded-lg text-red-500 hover:bg-red-50"
                              aria-label="মুছুন"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                          <span className="text-xs text-gray-500">
                            {item.remarks || "মন্তব্য নেই"}
                          </span>
                          <div className="inline-flex items-center gap-2 bg-emerald-50/70 border border-emerald-200 rounded-lg px-2 py-1">
                            <button
                              type="button"
                              onClick={() => handleAdjustQuantity(item.id, -1)}
                              className="w-6 h-6 rounded bg-white border border-gray-200 flex items-center justify-center text-gray-700 active:bg-gray-100"
                              aria-label="কমান"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="min-w-[52px] text-center font-bold text-[#073624] text-sm">
                              {toBnNumber(item.quantity)} {item.unit}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleAdjustQuantity(item.id, 1)}
                              className="w-6 h-6 rounded bg-white border border-gray-200 flex items-center justify-center text-gray-700 active:bg-gray-100"
                              aria-label="বাড়ান"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>

              {/* Desktop Table (>= md) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold text-xs uppercase">
                    <tr>
                      <th className="py-3.5 px-4 w-16 text-center">ক্রঃ নং</th>
                      <th className="py-3.5 px-4">সরঞ্জামের নাম</th>
                      <th className="py-3.5 px-4 text-center">পরিমাণ</th>
                      <th className="py-3.5 px-4">মন্তব্য / অবস্থা</th>
                      <th className="py-3.5 px-4 text-right">পদক্ষেপ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredItems.map((item, idx) => (
                      <tr
                        key={item.id}
                        className="hover:bg-emerald-50/40 transition-colors"
                      >
                        <td className="py-3 px-4 text-center font-mono text-gray-500">
                          {toBnNumber(idx + 1)}
                        </td>

                        <td className="py-3 px-4 font-bold text-[#073624]">
                          {editingId === item.id ? (
                            <input
                              type="text"
                              value={editForm.name}
                              onChange={(e) =>
                                setEditForm((p) => ({
                                  ...p,
                                  name: e.target.value,
                                }))
                              }
                              className="px-2.5 py-1 border border-gray-300 rounded-md text-sm w-44"
                            />
                          ) : (
                            item.name
                          )}
                        </td>

                        <td className="py-3 px-4 text-center">
                          {editingId === item.id ? (
                            <div className="inline-flex items-center gap-1.5">
                              <input
                                type="number"
                                min={0}
                                value={editForm.quantity}
                                onChange={(e) =>
                                  setEditForm((p) => ({
                                    ...p,
                                    quantity: parseInt(e.target.value, 10) || 0,
                                  }))
                                }
                                className="w-20 px-2 py-1 border border-gray-300 rounded-md text-sm text-center"
                              />
                              <input
                                type="text"
                                value={editForm.unit}
                                onChange={(e) =>
                                  setEditForm((p) => ({
                                    ...p,
                                    unit: e.target.value,
                                  }))
                                }
                                className="w-14 px-2 py-1 border border-gray-300 rounded-md text-sm text-center"
                              />
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-2 bg-emerald-50/80 border border-emerald-200 rounded-lg px-2 py-1">
                              <button
                                type="button"
                                onClick={() => handleAdjustQuantity(item.id, -1)}
                                className="w-6 h-6 rounded bg-white border border-gray-200 hover:bg-gray-100 flex items-center justify-center text-gray-700 cursor-pointer"
                                aria-label="কমান"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="min-w-[56px] text-center font-bold text-[#073624]">
                                {toBnNumber(item.quantity)} {item.unit}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleAdjustQuantity(item.id, 1)}
                                className="w-6 h-6 rounded bg-white border border-gray-200 hover:bg-gray-100 flex items-center justify-center text-gray-700 cursor-pointer"
                                aria-label="বাড়ান"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </td>

                        <td className="py-3 px-4 text-gray-600 text-xs sm:text-sm">
                          {editingId === item.id ? (
                            <input
                              type="text"
                              value={editForm.remarks}
                              onChange={(e) =>
                                setEditForm((p) => ({
                                  ...p,
                                  remarks: e.target.value,
                                }))
                              }
                              placeholder="মন্তব্য"
                              className="px-2.5 py-1 border border-gray-300 rounded-md text-sm w-full"
                            />
                          ) : (
                            item.remarks || "-"
                          )}
                        </td>

                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            {editingId === item.id ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleSaveEdit(item.id)}
                                  className="p-1.5 rounded-lg text-emerald-700 hover:bg-emerald-50 cursor-pointer"
                                  title="সংরক্ষণ"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingId(null)}
                                  className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 cursor-pointer"
                                  title="বাতিল"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleStartEdit(item)}
                                  className="p-1.5 rounded-lg text-gray-600 hover:text-[#073624] hover:bg-emerald-50 cursor-pointer"
                                  title="সম্পাদনা"
                                >
                                  <Pencil className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDelete(item.id, item.name)}
                                  className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                                  title="মুছুন"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-emerald-50/60 border-t border-emerald-200 font-bold text-[#073624]">
                    <tr>
                      <td className="py-3 px-4 text-center" colSpan={2}>
                        সর্বমোট ({toBnNumber(items.length)} ধরনের সরঞ্জাম)
                      </td>
                      <td className="py-3 px-4 text-center">
                        {toBnNumber(totalQuantity)} টি
                      </td>
                      <td colSpan={2} />
                    </tr>
                  </tfoot>
                </table>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Print-Only Official A4 Sheet */}
      <div className="hidden print:block print-only-sheet text-black bg-white">
        <div className="flex flex-col justify-between min-h-[260mm]">
          <div>
            {/* Top Invocations */}
            <div className="flex items-center justify-between text-[15px] mb-5">
              <span>ইয়া আল্লাহ্!</span>
              <span>ইয়া রাহমানু!!</span>
              <span>ইয়া রাহীম!!!</span>
            </div>

            {/* Title */}
            <div className="text-center mb-5">
              <h2 className="text-[20px] font-bold">
                চন্দ্রপাড়া পাক দরবার শরীফ
              </h2>
              <p className="text-[14px]">সদরপুর, ফরিদপুর, বাংলাদেশ</p>
              <p className="text-[16px] font-bold underline underline-offset-4 mt-2">
                ক্যাম্প সরঞ্জাম ও মালামালের হিসাব তালিকা
              </p>
            </div>

            {/* Sub-header */}
            <div className="flex items-center justify-between text-[13.5px] mb-3">
              <span>বিভাগ: {division}</span>
              <span>তারিখ: {recordDate}</span>
            </div>

            {/* Print Table */}
            <table className="w-full border-collapse border border-black text-[13.5px] text-center">
              <thead>
                <tr className="border-b border-black">
                  <th className="border-r border-black py-2 px-2 w-16 font-bold">
                    ক্রঃ নং
                  </th>
                  <th className="border-r border-black py-2 px-3 text-left font-bold">
                    সরঞ্জামের নাম
                  </th>
                  <th className="border-r border-black py-2 px-3 w-36 font-bold">
                    পরিমাণ
                  </th>
                  <th className="py-2 px-3 font-bold">মন্তব্য</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, idx) => (
                  <tr key={`print-${item.id}`} className="border-b border-black">
                    <td className="border-r border-black py-2 px-2">
                      {toBnNumber(idx + 1)}
                    </td>
                    <td className="border-r border-black py-2 px-3 text-left">
                      {item.name}
                    </td>
                    <td className="border-r border-black py-2 px-3">
                      {toBnNumber(item.quantity)} {item.unit}
                    </td>
                    <td className="py-2 px-3 text-left">{item.remarks}</td>
                  </tr>
                ))}
                <tr className="font-bold">
                  <td className="border-r border-black py-2 px-2" colSpan={2}>
                    সর্বমোট ({toBnNumber(items.length)} প্রকার)
                  </td>
                  <td className="border-r border-black py-2 px-3">
                    {toBnNumber(totalQuantity)} টি
                  </td>
                  <td className="py-2 px-3" />
                </tr>
              </tbody>
            </table>
          </div>

          {/* Signature Footer */}
          <div className="flex items-center justify-between pt-14 text-[13.5px]">
            <div className="text-center w-48">
              <div className="border-t border-black pt-1">
                দায়িত্বরত ব্যক্তির স্বাক্ষর
              </div>
            </div>
            <div className="text-center w-52">
              <div className="border-t border-black pt-1">
                উঃ প্রঃ / সহঃ উঃ প্রঃ স্বাক্ষর
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
