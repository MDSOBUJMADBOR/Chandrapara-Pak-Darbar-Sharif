"use client";

import React, { useState } from "react";
import {
    User,
    Phone,
    Award,
    Hash,
    Fingerprint,
    Users,
    CheckCircle2,
    RotateCcw,
    Send,
    Loader2,
} from "lucide-react";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";

interface AnsarFormData {
    name: string;
    mobile: string;
    badgeNo: string;
    badgeType: string;
    idNo: string;
    codeNo: string;
    fatherName: string;
    motherName: string;
}

const initialFormData: AnsarFormData = {
    name: "",
    mobile: "",
    badgeNo: "",
    badgeType: "",
    idNo: "",
    codeNo: "",
    fatherName: "",
    motherName: "",
};

export default function AddAnsar() {
    const [formData, setFormData] = useState<AnsarFormData>(initialFormData);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);


    const { data: session } = authClient.useSession();
    const user = session?.user;


    const API_URL =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            toast.warning("অনুগ্রহ করে আনসারের নাম লিখুন");
            return;
        }

        if (!formData.badgeNo.trim()) {
            toast.warning("অনুগ্রহ করে ব্যাজ নং লিখুন");
            return;
        }

        try {
            setLoading(true);

            // ব্যবহারকারীর নাম ও ইমেইল সহ পেলোড তৈরি
            const payload = {
                ...formData,
                addedByName: user?.name || "",
                addedByEmail: user?.email || "",
            };

            const res = await fetch(`${API_URL}/api/anser`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (!res.ok || !data.success) {
                throw new Error(data.message || "ডাটাবেজে সংরক্ষণ করতে ব্যর্থ হয়েছে");
            }


            setIsSubmitted(true);
            toast.success("আনসার সফলভাবে ডাটাবেজে সংরক্ষণ করা হয়েছে!");

            // ফর্ম রিসেট
            setFormData(initialFormData);

            // ৪ সেকেন্ড পর সাকসেস মেসেজ হাইড করা
            setTimeout(() => {
                setIsSubmitted(false);
            }, 4000);
        } catch (err: unknown) {
            console.error("Save anser error:", err);
            const msg =
                err instanceof Error
                    ? err.message
                    : "ডাটাবেজে সংরক্ষণ করা যায়নি। অনুগ্রহ করে নিশ্চিত করুন ব্যাকএন্ড চালু রয়েছে।";
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setFormData(initialFormData);
        setIsSubmitted(false);
        toast.info("ফর্ম ক্লিয়ার করা হয়েছে");
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="pb-2 border-b border-gray-200">
                <h1 className="text-xl sm:text-2xl font-bold text-[#073624] tracking-tight">
                    নতুন আনসার যোগ করুন
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                    নিচের ফর্মে আনসারের ব্যাজ, আইডি, ব্যক্তিগত ও পারিবারিক তথ্য পূরণ করে ডাটাবেজে সংরক্ষণ করুন।
                </p>
            </div>

            {/* Success Notification Banner */}
            {isSubmitted && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-3 animate-in fade-in duration-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="font-semibold text-sm">
                            আনসার সফলভাবে ডাটাবেজে সংরক্ষণ করা হয়েছে!
                        </p>
                        <p className="text-xs text-emerald-700 mt-0.5">
                            ব্রাউজারের কনসোল (Console: F12 ➔ Console) ওপেন করে সংরক্ষিত ডাটা দেখতে পারেন।
                        </p>
                    </div>
                </div>
            )}

            {/* Main Form Card */}
            <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl border border-gray-200/90 shadow-sm p-5 sm:p-7 md:p-8 space-y-6"
            >
                {/* Section 1: আনসারের ব্যক্তিগত তথ্য */}
                <div>
                    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                        <User className="w-4.5 h-4.5 text-[#073624]" />
                        <h2 className="text-sm sm:text-base font-bold text-[#073624]">
                            ১. ব্যক্তিগত পরিচিতি
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* নাম */}
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5"
                            >
                                নাম <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <User className="w-4 h-4" />
                                </div>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    placeholder="আনসারের পূর্ণ নাম লিখুন"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] text-gray-800 transition-all placeholder:text-gray-400"
                                />
                            </div>
                        </div>

                        {/* মোবাইল */}
                        <div>
                            <label
                                htmlFor="mobile"
                                className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5"
                            >
                                মোবাইল নম্বর
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <Phone className="w-4 h-4" />
                                </div>
                                <input
                                    id="mobile"
                                    name="mobile"
                                    type="tel"
                                    placeholder="01XXXXXXXXX"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                    className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] text-gray-800 transition-all placeholder:text-gray-400"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section 2: ব্যাজ ও আইডি তথ্য */}
                <div>
                    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                        <Award className="w-4.5 h-4.5 text-[#073624]" />
                        <h2 className="text-sm sm:text-base font-bold text-[#073624]">
                            ২. ব্যাজ ও পরিচিতি কোড
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {/* ব্যাজ নং */}
                        <div>
                            <label
                                htmlFor="badgeNo"
                                className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5"
                            >
                                ব্যাজ নং <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <Hash className="w-4 h-4" />
                                </div>
                                <input
                                    id="badgeNo"
                                    name="badgeNo"
                                    type="text"
                                    required
                                    placeholder="উদাঃ ৪৬/৭"
                                    value={formData.badgeNo}
                                    onChange={handleChange}
                                    className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] text-gray-800 transition-all placeholder:text-gray-400"
                                />
                            </div>
                        </div>

                        {/* ধরন (কমলা, লাল, ইত্যাদি) */}
                        <div>
                            <label
                                htmlFor="badgeType"
                                className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5"
                            >
                                ধরন
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <Award className="w-4 h-4" />
                                </div>
                                <input
                                    id="badgeType"
                                    name="badgeType"
                                    type="text"
                                    list="badgeTypesList"
                                    placeholder="উদাঃ কমলা / লাল"
                                    value={formData.badgeType}
                                    onChange={handleChange}
                                    className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] text-gray-800 transition-all placeholder:text-gray-400 bg-white"
                                />
                                <datalist id="badgeTypesList">
                                    <option value="কমলা" />
                                    <option value="লাল" />
                                    <option value="সবুজ" />
                                    <option value="হলুদ" />
                                </datalist>
                            </div>
                        </div>

                        {/* আইডি নং */}
                        <div>
                            <label
                                htmlFor="idNo"
                                className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5"
                            >
                                আইডি নং
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <Fingerprint className="w-4 h-4" />
                                </div>
                                <input
                                    id="idNo"
                                    name="idNo"
                                    type="text"
                                    placeholder="উদাঃ ACFD52879M"
                                    value={formData.idNo}
                                    onChange={handleChange}
                                    className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] text-gray-800 transition-all placeholder:text-gray-400 uppercase"
                                />
                            </div>
                        </div>

                        {/* কোড নং */}
                        <div>
                            <label
                                htmlFor="codeNo"
                                className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5"
                            >
                                কোড নং
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <Hash className="w-4 h-4" />
                                </div>
                                <input
                                    id="codeNo"
                                    name="codeNo"
                                    type="text"
                                    placeholder="উদাঃ BDSHA1256B"
                                    value={formData.codeNo}
                                    onChange={handleChange}
                                    className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] text-gray-800 transition-all placeholder:text-gray-400 uppercase"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section 3: পারিবারিক তথ্য */}
                <div>
                    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                        <Users className="w-4.5 h-4.5 text-[#073624]" />
                        <h2 className="text-sm sm:text-base font-bold text-[#073624]">
                            ৩. পারিবারিক তথ্য
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* পিতার নাম */}
                        <div>
                            <label
                                htmlFor="fatherName"
                                className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5"
                            >
                                পিতার নাম
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <User className="w-4 h-4" />
                                </div>
                                <input
                                    id="fatherName"
                                    name="fatherName"
                                    type="text"
                                    placeholder="পিতার পূর্ণ নাম লিখুন"
                                    value={formData.fatherName}
                                    onChange={handleChange}
                                    className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] text-gray-800 transition-all placeholder:text-gray-400"
                                />
                            </div>
                        </div>

                        {/* মাতার নাম */}
                        <div>
                            <label
                                htmlFor="motherName"
                                className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5"
                            >
                                মাতার নাম
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                    <User className="w-4 h-4" />
                                </div>
                                <input
                                    id="motherName"
                                    name="motherName"
                                    type="text"
                                    placeholder="মাতার পূর্ণ নাম লিখুন"
                                    value={formData.motherName}
                                    onChange={handleChange}
                                    className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624] text-gray-800 transition-all placeholder:text-gray-400"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Buttons */}
                <div className="pt-4 border-t border-gray-100 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
                    <button
                        type="button"
                        disabled={loading}
                        onClick={handleReset}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
                    >
                        <RotateCcw className="w-4 h-4 text-gray-500" />
                        <span>রিসেট করুন</span>
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-[#073a27] to-[#0c4e35] hover:from-[#094831] hover:to-[#0f5c3f] text-white text-xs sm:text-sm font-semibold shadow-md shadow-emerald-950/20 hover:shadow-lg transition-all active:scale-[0.99] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                            <Send className="w-4 h-4" />
                        )}
                        <span>{loading ? "সংরক্ষণ হচ্ছে..." : "আনসার যোগ করুন"}</span>
                    </button>
                </div>
            </form>
        </div>
    );
}
