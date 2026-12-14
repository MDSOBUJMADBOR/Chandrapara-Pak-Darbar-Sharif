"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
    FileText,
    Printer,
    Download,
    Search,
    Eye,
    PenLine,
    RotateCcw,
    Layers,
    CheckSquare,
    Square,
    ChevronDown,
    ChevronUp,
    Info,
    Lock,
    LogIn,
    UserPlus,
    Loader2,
} from "lucide-react";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";
import {
    DARBAR_FORMS,
    DarbarFormConfig,
    FormCategory,
} from "./formsData";

interface FillFormState {
    ansarCategory: "" | "regular" | "casual";
    reasonText: string;
    prevKhasuName: string;
    prevCodeNo: string;
    newLocationReason: string;
    prevAmount: string;
    newAmount: string;
    ursDateOrYear: string;
    name: string;
    idNo: string;
    fatherName: string;
    motherName: string;
    spouseName: string;
    khasuOrBasa: string;
    codeNo: string;
    district: string;
    date: string;
    voluntaryKhidmat: string;
    mobile: string;
}

const initialFillState: FillFormState = {
    ansarCategory: "",
    reasonText: "",
    prevKhasuName: "",
    prevCodeNo: "",
    newLocationReason: "",
    prevAmount: "",
    newAmount: "",
    ursDateOrYear: "",
    name: "",
    idNo: "",
    fatherName: "",
    motherName: "",
    spouseName: "",
    khasuOrBasa: "",
    codeNo: "",
    district: "",
    date: "",
    voluntaryKhidmat: "",
    mobile: "",
};

export default function AllFormPage() {
    const { data: session, isPending } = authClient.useSession();
    const isAuthenticated = Boolean(session?.user);

    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState<"all" | FormCategory>(
        "all"
    );
    const [selectedFormId, setSelectedFormId] = useState<number>(1);
    const [printMode, setPrintMode] = useState<"single" | "all">("single");
    const [showFillPanel, setShowFillPanel] = useState(false);
    const [fillData, setFillData] = useState<FillFormState>(initialFillState);

    // Block Ctrl+P / browser print if user is not logged in
    useEffect(() => {
        const handleBeforePrint = (e: Event) => {
            if (!isAuthenticated) {
                e.preventDefault();
                toast.error("ফরম ডাউনলোড বা প্রিন্ট করতে অনুগ্রহ করে লগইন করুন।");
            }
        };
        window.addEventListener("beforeprint", handleBeforePrint);
        return () => window.removeEventListener("beforeprint", handleBeforePrint);
    }, [isAuthenticated]);

    const filteredForms = useMemo(() => {
        return DARBAR_FORMS.filter((form) => {
            if (categoryFilter !== "all" && form.category !== categoryFilter) {
                return false;
            }
            if (searchTerm.trim()) {
                const term = searchTerm.toLowerCase();
                return (
                    form.shortTitle.toLowerCase().includes(term) ||
                    form.subject.toLowerCase().includes(term) ||
                    form.categoryLabel.toLowerCase().includes(term)
                );
            }
            return true;
        });
    }, [categoryFilter, searchTerm]);

    const selectedForm =
        DARBAR_FORMS.find((f) => f.id === selectedFormId) || DARBAR_FORMS[0];

    const handleFieldChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFillData((prev) => ({ ...prev, [name]: value }));
    };

    const triggerPrint = (mode: "single" | "all", formId?: number) => {
        if (!isAuthenticated) {
            toast.error("ফরম ডাউনলোড বা প্রিন্ট করতে অনুগ্রহ করে লগইন করুন।");
            return;
        }
        if (formId) {
            setSelectedFormId(formId);
        }
        setPrintMode(mode);
        setTimeout(() => {
            window.print();
        }, 120);
    };

    const handleSelectAndScroll = (formId: number) => {
        setSelectedFormId(formId);
        setPrintMode("single");
        const previewEl = document.getElementById("form-preview-section");
        if (previewEl) {
            previewEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    const renderCheckbox = (label: string, type: "regular" | "casual") => {
        const isChecked = fillData.ansarCategory === type;
        return (
            <span className="inline-flex items-center gap-1 mx-1 align-middle">
                <span className="inline-block w-3.5 h-3.5 border border-black text-center leading-[12px] text-[11px] font-bold">
                    {isChecked ? "✓" : ""}
                </span>
                <span>{label}</span>
            </span>
        );
    };

    const renderFormBody = (form: DarbarFormConfig) => {
        switch (form.bodyType) {
            case "dotted_reason":
                return (
                    <div className="space-y-4">
                        <p className="leading-[2.1] text-justify">
                            {form.hasRegularCasualCheck ? (
                                <>
                                    {form.introBeforeCheck}{" "}
                                    {renderCheckbox("রেগুলার", "regular")}{" "}
                                    {renderCheckbox("ক্যাজুয়াল", "casual")}{" "}
                                    {form.introAfterCheck}{" "}
                                </>
                            ) : (
                                <>{form.plainIntro} </>
                            )}
                            {fillData.reasonText.trim() ? (
                                <span className="underline decoration-dotted underline-offset-4 px-1 font-medium">
                                    {fillData.reasonText.trim()}
                                </span>
                            ) : (
                                <>
                                    <span className="inline-block border-b border-dotted border-black min-w-[200px] sm:min-w-[260px]" />
                                    <span className="block border-b border-dotted border-black w-full mt-5" />
                                    <span className="block border-b border-dotted border-black w-[98%] mt-6" />
                                </>
                            )}
                            <span>।</span>
                        </p>
                        <p className="leading-relaxed pt-1">{form.closingText}</p>
                    </div>
                );

            case "location_change":
                return (
                    <div className="space-y-4">
                        <p className="leading-[2.1] text-justify">
                            বিনীত নিবেদন এই যে আমি পাক দরবার শরীফে নিয়মিত আনসার ও কল্যাণ খেদমত
                            করে আসছি। আমি বিগত দিনে খা:সু / ব:স: নাম{" "}
                            {fillData.prevKhasuName.trim() ? (
                                <span className="underline decoration-dotted underline-offset-4 px-2 font-medium">
                                    {fillData.prevKhasuName.trim()}
                                </span>
                            ) : (
                                <span className="inline-block border-b border-dotted border-black min-w-[220px]" />
                            )}{" "}
                            কোড নং{" "}
                            {fillData.prevCodeNo.trim() ? (
                                <span className="underline decoration-dotted underline-offset-4 px-2 font-medium">
                                    {fillData.prevCodeNo.trim()}
                                </span>
                            ) : (
                                <span className="inline-block border-b border-dotted border-black min-w-[85px]" />
                            )}{" "}
                            যোগাযোগ করিতাম। এখন আমার{" "}
                            {fillData.newLocationReason.trim() ? (
                                <span className="underline decoration-dotted underline-offset-4 px-1 font-medium">
                                    {fillData.newLocationReason.trim()}
                                </span>
                            ) : (
                                <>
                                    <span className="inline-block border-b border-dotted border-black min-w-[230px]" />
                                    <br />
                                    <span className="inline-block border-b border-dotted border-black w-[55%] mt-5 mr-1" />
                                </>
                            )}
                            । তাই স্থান পরিবর্তন করে দরবার শরীফের যাবতীয় খেদমত করার সুযোগ করে
                            দিবেন।
                        </p>
                        <p className="leading-relaxed pt-2">{form.closingText}</p>
                    </div>
                );

            case "welfare_increase":
                return (
                    <div className="space-y-4">
                        <p className="leading-[2.1] text-justify">
                            বিনীত নিবেদন এই যে আমি পাক দরবার শরীফে নিয়মিত কল্যাণ খেদমত করে
                            আসছি। আমি বিগত দিনে{" "}
                            {fillData.prevAmount.trim() ? (
                                <span className="underline decoration-dotted underline-offset-4 px-2 font-medium">
                                    {fillData.prevAmount.trim()}
                                </span>
                            ) : (
                                <span className="inline-block border-b border-dotted border-black min-w-[65px]" />
                            )}{" "}
                            টাকা করে কল্যাণ খেদমত দিয়ে আসিতেছি। আগামীতে{" "}
                            {fillData.newAmount.trim() ? (
                                <span className="underline decoration-dotted underline-offset-4 px-2 font-medium">
                                    {fillData.newAmount.trim()}
                                </span>
                            ) : (
                                <span className="inline-block border-b border-dotted border-black min-w-[75px]" />
                            )}{" "}
                            টাকা করে খেদমত দিতে ইচ্ছুক।
                        </p>
                        <p className="leading-relaxed pt-2">{form.closingText}</p>
                    </div>
                );

            case "id_card_new":
                return (
                    <div className="space-y-4">
                        <p className="leading-[2.1] text-justify">
                            বিনীত নিবেদন এই যে আমি পাক দরবার শরীফে নিয়মিত কল্যাণ খেদমত করে
                            আসছি। আগামীতে আমি দরবার শরীফে{" "}
                            {renderCheckbox("রেগুলার", "regular")}{" "}
                            {renderCheckbox("ক্যাজুয়াল", "casual")} আনসার হিসাবে খেদমত করিতে
                            ইচ্ছুক।
                        </p>
                        <p className="leading-relaxed pt-2">{form.closingText}</p>
                    </div>
                );

            case "id_card_renew":
                return (
                    <div className="space-y-4">
                        <p className="leading-[2.1] text-justify">
                            বিনীত নিবেদন এই যে আমি পাক দরবার শরীফের বিগত অনুষ্ঠান গুলোতে{" "}
                            {renderCheckbox("রেগুলার", "regular")}{" "}
                            {renderCheckbox("ক্যাজুয়াল", "casual")} আনসার হিসেবে খেদমত
                            করেছি। জলশায়ে ওরছ পাক-এ-শাহ্ চন্দ্রপুরী{" "}
                            {fillData.ursDateOrYear.trim() ? (
                                <span className="underline decoration-dotted underline-offset-4 px-2 font-medium">
                                    {fillData.ursDateOrYear.trim()}
                                </span>
                            ) : (
                                <span className="inline-block border-b border-dotted border-black min-w-[90px]" />
                            )}{" "}
                            আমার আই ডি কার্ডের মেয়াদ উত্তীর্ণ হবে/হয়েছে।
                        </p>
                        <p className="leading-relaxed pt-2">{form.closingText}</p>
                    </div>
                );
        }
    };

    const renderFormSheet = (form: DarbarFormConfig) => {
        const nibedokRows = form.idAfterMother
            ? [
                { label: "নাম :", value: fillData.name },
                { label: "পিতা :", value: fillData.fatherName },
                { label: "মাতা :", value: fillData.motherName },
                { label: "আই ডি নং :", value: fillData.idNo },
                { label: "স্বামী / স্ত্রী :", value: fillData.spouseName },
                { label: "খা: সু: / ব: স:", value: fillData.khasuOrBasa },
                { label: "কোড নং :", value: fillData.codeNo },
                { label: "জেলা :", value: fillData.district },
            ]
            : [
                { label: "নাম :", value: fillData.name },
                { label: "আই ডি নং :", value: fillData.idNo },
                { label: "পিতা :", value: fillData.fatherName },
                { label: "মাতা :", value: fillData.motherName },
                { label: "স্বামী / স্ত্রী :", value: fillData.spouseName },
                { label: "খা: সু: / ব: স:", value: fillData.khasuOrBasa },
                { label: "কোড নং :", value: fillData.codeNo },
                { label: "জেলা :", value: fillData.district },
            ];

        return (
            <div
                key={form.id}
                className="form-sheet w-[210mm] min-w-[210mm] min-h-[275mm] mx-auto bg-white text-black border border-gray-300 shadow-lg rounded-sm p-[18mm] sm:p-[20mm] mb-8 print:shadow-none print:border-none print:mb-0 flex flex-col justify-between font-normal text-[14px]"
            >
                <div>
                    {/* 1. Top Spiritual Invocations */}
                    <div className="flex items-center justify-between text-[15px] text-black mb-9">
                        <span>ইয়া আল্লাহ্!</span>
                        <span>ইয়া রাহমানু !!</span>
                        <span>ইয়া রাহীম !!!</span>
                    </div>

                    {/* 2. Addressee Block */}
                    <div className="space-y-1.5 text-[14.5px] leading-relaxed mb-8">
                        <p>বরাবর,</p>
                        <div className="pl-12 sm:pl-16 space-y-1">
                            {form.addresseeLines.map((line, i) => (
                                <p key={i}>{line}</p>
                            ))}
                        </div>
                    </div>

                    {/* 3. Subject Line */}
                    <div className="pl-12 sm:pl-16 mb-7">
                        <p className="font-bold text-[15px] text-black">{form.subject}</p>
                    </div>

                    {/* 4. Salutation & Body */}
                    <div className="space-y-2 text-[14.5px]">
                        <p>জনাব,</p>
                        <div className="pl-12 sm:pl-16">{renderFormBody(form)}</div>
                    </div>
                </div>

                {/* 5. Bottom Signature & Nibedok Block */}
                <div className="pt-12 mt-8">
                    {/* Header Row: নিবেদক aligned on right */}
                    <div className="grid grid-cols-12 items-end mb-4">
                        <div className="col-span-7" />
                        <div className="col-span-5 text-center">
                            <span className="font-bold underline underline-offset-4 text-[15px]">
                                নিবেদক
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-12 gap-4 items-start text-[14px]">
                        {/* Left Side: সভাপতি, সেক্রেটারী, তারিখ, ঐচ্ছিক খেদমত, মোবাইল */}
                        <div className="col-span-7 space-y-4 pt-4">
                            {form.dateBeforeSign && (
                                <div>
                                    <span>তারিখ : </span>
                                    <span className="font-medium">{fillData.date}</span>
                                </div>
                            )}

                            <div className="flex items-center gap-16 pt-2">
                                <span className="underline underline-offset-4">সভাপতি</span>
                                <span className="underline underline-offset-4">সেক্রেটারী</span>
                            </div>

                            {form.hasVoluntaryKhidmatField && form.id === 7 && (
                                <div className="pt-2">
                                    <span>আনসার ঐচ্ছিক খেদমত ঃ </span>
                                    <span className="font-medium">
                                        {fillData.voluntaryKhidmat}
                                    </span>
                                </div>
                            )}

                            {!form.dateBeforeSign && (
                                <div className="pt-2">
                                    <span>তারিখ : </span>
                                    <span className="font-medium">{fillData.date}</span>
                                </div>
                            )}

                            {form.hasVoluntaryKhidmatField && form.id !== 7 && (
                                <div>
                                    <span>আনসার ঐচ্ছিক খেদমত : </span>
                                    <span className="font-medium">
                                        {fillData.voluntaryKhidmat}
                                    </span>
                                </div>
                            )}

                            <div>
                                <span>মোবাইল ঃ </span>
                                <span className="font-medium font-mono">{fillData.mobile}</span>
                            </div>
                        </div>

                        {/* Right Side: নিবেদকের বিস্তারিত */}
                        <div className="col-span-5 space-y-2.5 pl-4">
                            {nibedokRows.map((row) => (
                                <div key={row.label} className="flex items-baseline gap-1.5">
                                    <span className="whitespace-nowrap">{row.label}</span>
                                    <span className="font-medium break-words">{row.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const formsToRender =
        printMode === "all" ? DARBAR_FORMS : [selectedForm];

    if (isPending) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-100/70 px-4">
                <Loader2 className="w-9 h-9 animate-spin text-[#073624] mb-3" />
                <p className="text-sm font-medium text-gray-600">
                    অ্যাকাউন্ট তথ্য যাচাই করা হচ্ছে...
                </p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <div className="min-h-[75vh] bg-slate-100/70 py-10 sm:py-16 px-4 flex items-center justify-center">
                <div className="max-w-lg w-full bg-white rounded-2xl border border-emerald-100 shadow-lg p-6 sm:p-8 text-center space-y-5">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#073624] flex items-center justify-center mx-auto">
                        <Lock className="w-8 h-8 text-[#b65e12]" />
                    </div>

                    <div className="space-y-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[#8a460b] text-xs font-semibold">
                            <FileText className="w-3.5 h-3.5" />
                            <span>চন্দ্রপাড়া পাক দরবার শরীফ (দায়রা শরীফ - ০৫)</span>
                        </span>
                        <h1 className="text-xl sm:text-2xl font-bold text-[#073624]">
                            আবেদন ফরম ব্যবহার করতে লগইন করুন
                        </h1>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                            সকল আবেদন ফরম দেখতে, অনলাইনে পূরণ করতে এবং PDF ডাউনলোড বা
                            প্রিন্ট করতে আপনার অ্যাকাউন্টে লগইন করুন অথবা নতুন অ্যাকাউন্ট
                            তৈরি (রেজিস্টার) করুন। লগইন করার পর যেকোনো সদস্যই সকল ফরম
                            ব্যবহার ও প্রিন্ট করতে পারবেন।
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
                        <Link
                            href="/login"
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#073624] hover:bg-[#0b4b33] text-white text-sm font-semibold shadow-sm transition-colors"
                        >
                            <LogIn className="w-4 h-4 text-[#f5bf53]" />
                            <span>লগইন করুন</span>
                        </Link>
                        <Link
                            href="/register"
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-[#8a460b] text-sm font-semibold transition-colors"
                        >
                            <UserPlus className="w-4 h-4" />
                            <span>নতুন অ্যাকাউন্ট (রেজিস্টার)</span>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen print:min-h-0 bg-slate-100/70 py-5 sm:py-8 px-3 sm:px-6 lg:px-8 pb-20 print:p-0 print:bg-white text-gray-900">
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
          .Toastify,
          .no-print,
          .no-print * {
            display: none !important;
          }
          .sheets-wrapper {
            overflow: visible !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .form-sheet {
            width: 210mm !important;
            min-width: 0 !important;
            min-height: 296mm !important;
            height: 296mm !important;
            max-height: 296mm !important;
            box-sizing: border-box !important;
            padding: 18mm 18mm 16mm 18mm !important;
            margin: 0 auto !important;
            border: none !important;
            box-shadow: none !important;
            overflow: hidden !important;
            page-break-after: always !important;
            break-after: page !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          .form-sheet:last-child,
          .form-sheet:last-of-type {
            page-break-after: auto !important;
            break-after: auto !important;
          }
        }
      `,
                }}
            />

            {/* Top Header & Actions (Hidden on Print) */}
            <div className="container mx-auto space-y-6 no-print">
                <div className="bg-gradient-to-r from-[#042419] via-[#073624] to-[#042419] rounded-2xl p-5 sm:p-7 text-white shadow-lg border border-emerald-800/60">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                        <div className="space-y-2">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0b4730] border border-[#e5b144]/40 text-[#f5bf53] text-xs font-semibold">
                                <FileText className="w-3.5 h-3.5" />
                                <span>চন্দ্রপাড়া পাক দরবার শরীফ (দায়রা শরীফ - ০৫)</span>
                            </div>
                            <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight">
                                আনসার ও কল্যাণ খেদমতের সকল আবেদন ফরম
                            </h1>
                            <p className="text-xs sm:text-sm text-gray-200 max-w-2xl leading-relaxed">
                                দরবার শরীফের অফিসিয়াল ৯টি আবেদন ফরম (আরজি) এখান থেকে বিনামূল্যে
                                প্রিভিউ, অনলাইনে পূরণ এবং A4 সাইজে PDF ডাউনলোড বা প্রিন্ট করতে
                                পারবেন।
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
                            <button
                                type="button"
                                onClick={() => triggerPrint("all")}
                                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#df9d1c] to-[#f5bf53] hover:from-[#f5bf53] hover:to-[#df9d1c] text-[#031d14] font-bold text-xs sm:text-sm shadow-md cursor-pointer transition-all"
                            >
                                <Download className="w-4 h-4" />
                                <span>সব ফরম (৯ পৃষ্ঠা) PDF ডাউনলোড</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Helpful Tip Banner */}
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2.5 text-xs sm:text-sm">
                    <Info className="w-4 h-4 text-[#b65e12] flex-shrink-0 mt-0.5" />
                    <p>
                        <strong>PDF ডাউনলোড নির্দেশিকা:</strong> যেকোনো ফরমের{" "}
                        <span className="font-semibold">“PDF ডাউনলোড / প্রিন্ট”</span> বাটনে
                        ক্লিক করে ব্রাউজারের প্রিন্ট অপশন থেকে{" "}
                        <span className="font-semibold underline">Save as PDF</span> সিলেক্ট
                        করলেই সরাসরি খাঁটি A4 PDF ফাইল সেভ হয়ে যাবে।
                    </p>
                </div>

                {/* Search & Category Filter */}
                <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="relative flex-1 max-w-md">
                        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="ফরমের বিষয় লিখে খুঁজুন (উদাঃ আই ডি কার্ড, স্থান পরিবর্তন)..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#073624]/20 focus:border-[#073624]"
                        />
                    </div>

                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 text-xs">
                        {[
                            { key: "all", label: "সকল ফরম (৯টি)" },
                            { key: "id_card", label: "আনসার আইডি কার্ড" },
                            { key: "khidmat", label: "খেদমত ও স্থান" },
                            { key: "welfare", label: "কল্যাণ ফাউন্ডেশন" },
                        ].map((tab) => (
                            <button
                                key={tab.key}
                                type="button"
                                onClick={() =>
                                    setCategoryFilter(tab.key as "all" | FormCategory)
                                }
                                className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap cursor-pointer transition-colors ${categoryFilter === tab.key
                                        ? "bg-[#073624] text-white"
                                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 9 Forms Selection Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredForms.map((form) => {
                        const isSelected = selectedFormId === form.id && printMode === "single";
                        return (
                            <div
                                key={form.id}
                                className={`rounded-2xl p-4 sm:p-5 border transition-all flex flex-col justify-between bg-white ${isSelected
                                        ? "border-[#073624] ring-2 ring-[#073624]/15 shadow-md"
                                        : "border-gray-200 hover:border-emerald-300 shadow-xs hover:shadow-md"
                                    }`}
                            >
                                <div className="space-y-2.5">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="px-2.5 py-0.5 rounded-full bg-[#073624] text-[#f5bf53] text-xs font-bold">
                                            ফরম - {form.code}
                                        </span>
                                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#073624] text-[11px] font-semibold">
                                            {form.categoryLabel}
                                        </span>
                                    </div>

                                    <h2 className="text-sm sm:text-base font-bold text-[#073624] leading-snug">
                                        {form.shortTitle}
                                    </h2>

                                    <p className="text-xs text-gray-500 line-clamp-2">
                                        প্রাপক: {form.addresseeLines[0]}
                                    </p>
                                </div>

                                <div className="pt-4 mt-4 border-t border-gray-100 flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => handleSelectAndScroll(form.id)}
                                        className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${isSelected
                                                ? "bg-emerald-100 text-[#073624]"
                                                : "bg-gray-100 hover:bg-emerald-50 text-gray-700 hover:text-[#073624]"
                                            }`}
                                    >
                                        <Eye className="w-3.5 h-3.5" />
                                        <span>প্রিভিউ</span>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => triggerPrint("single", form.id)}
                                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#073624] hover:bg-[#0b4b33] text-white text-xs font-semibold cursor-pointer transition-colors"
                                    >
                                        <Download className="w-3.5 h-3.5 text-[#f5bf53]" />
                                        <span>PDF / প্রিন্ট</span>
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Preview & Optional Fill Toolbar */}
                <div
                    id="form-preview-section"
                    className="bg-white rounded-2xl border border-gray-200 shadow-xs p-4 sm:p-5 space-y-4 scroll-mt-24"
                >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div>
                            <h2 className="text-base sm:text-lg font-bold text-[#073624]">
                                {printMode === "all"
                                    ? "সকল ফরমের প্রিভিউ (মোট ৯টি পৃষ্ঠা)"
                                    : `প্রিভিউ: ফরম - ${selectedForm.code} (${selectedForm.shortTitle})`}
                            </h2>
                            <p className="text-xs text-gray-500">
                                আপনি চাইলে সরাসরি খালি ফরম ডাউনলোড করতে পারেন অথবা নিচের বাটনে
                                ক্লিক করে অনলাইনে পূরণ করে ডাউনলোড করতে পারেন।
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setShowFillPanel((p) => !p)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-[#8a460b] text-xs font-semibold cursor-pointer transition-colors"
                            >
                                <PenLine className="w-3.5 h-3.5" />
                                <span>অনলাইনে পূরণ করুন (ঐচ্ছিক)</span>
                                {showFillPanel ? (
                                    <ChevronUp className="w-3.5 h-3.5" />
                                ) : (
                                    <ChevronDown className="w-3.5 h-3.5" />
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    setPrintMode((prev) => (prev === "single" ? "all" : "single"))
                                }
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold cursor-pointer transition-colors"
                            >
                                <Layers className="w-3.5 h-3.5 text-[#073624]" />
                                <span>
                                    {printMode === "single"
                                        ? "সব ৯টি ফরম একসাথে দেখুন"
                                        : "শুধু নির্বাচিত ফরম দেখুন"}
                                </span>
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    triggerPrint(
                                        printMode,
                                        printMode === "single" ? selectedForm.id : undefined
                                    )
                                }
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#073624] hover:bg-[#0b4b33] text-white text-xs font-semibold cursor-pointer shadow-xs transition-colors"
                            >
                                <Printer className="w-4 h-4 text-[#f5bf53]" />
                                <span>
                                    {printMode === "all"
                                        ? "সব ৯টি PDF / প্রিন্ট"
                                        : "এই ফরমটি PDF / প্রিন্ট"}
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* Optional Online Fill-In Panel */}
                    {showFillPanel && (
                        <div className="pt-4 border-t border-gray-200 space-y-4">
                            <div className="flex items-center justify-between">
                                <p className="text-xs font-semibold text-[#073624]">
                                    এখানে তথ্য লিখলে নিচের A4 ফরমে স্বয়ংক্রিয়ভাবে বসে যাবে (খালি
                                    রাখলে ফাঁকা প্রিন্ট ফরম থাকবে):
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setFillData(initialFillState)}
                                    className="inline-flex items-center gap-1 text-xs text-red-600 hover:underline cursor-pointer"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                    <span>সব মুছুন (খালি ফরম)</span>
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                                {selectedForm.hasRegularCasualCheck && (
                                    <div className="sm:col-span-2 lg:col-span-4 flex flex-wrap items-center gap-3 bg-emerald-50/70 p-2.5 rounded-lg border border-emerald-200">
                                        <span className="font-semibold text-[#073624]">
                                            আনসার ধরন:
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setFillData((prev) => ({
                                                    ...prev,
                                                    ansarCategory:
                                                        prev.ansarCategory === "regular" ? "" : "regular",
                                                }))
                                            }
                                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white border border-gray-300 cursor-pointer"
                                        >
                                            {fillData.ansarCategory === "regular" ? (
                                                <CheckSquare className="w-3.5 h-3.5 text-[#073624]" />
                                            ) : (
                                                <Square className="w-3.5 h-3.5 text-gray-400" />
                                            )}
                                            <span>রেগুলার</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setFillData((prev) => ({
                                                    ...prev,
                                                    ansarCategory:
                                                        prev.ansarCategory === "casual" ? "" : "casual",
                                                }))
                                            }
                                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white border border-gray-300 cursor-pointer"
                                        >
                                            {fillData.ansarCategory === "casual" ? (
                                                <CheckSquare className="w-3.5 h-3.5 text-[#073624]" />
                                            ) : (
                                                <Square className="w-3.5 h-3.5 text-gray-400" />
                                            )}
                                            <span>ক্যাজুয়াল</span>
                                        </button>
                                    </div>
                                )}

                                {selectedForm.bodyType === "dotted_reason" && (
                                    <div className="sm:col-span-2 lg:col-span-4">
                                        <label className="block font-medium text-gray-700 mb-1">
                                            মূল কারণ / বিবরণ
                                        </label>
                                        <textarea
                                            name="reasonText"
                                            rows={2}
                                            placeholder={selectedForm.reasonPlaceholder}
                                            value={fillData.reasonText}
                                            onChange={handleFieldChange}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#073624]"
                                        />
                                    </div>
                                )}

                                {selectedForm.bodyType === "location_change" && (
                                    <>
                                        <div>
                                            <label className="block font-medium text-gray-700 mb-1">
                                                বিগত খা:সু / ব:স: নাম
                                            </label>
                                            <input
                                                name="prevKhasuName"
                                                type="text"
                                                value={fillData.prevKhasuName}
                                                onChange={handleFieldChange}
                                                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                            />
                                        </div>
                                        <div>
                                            <label className="block font-medium text-gray-700 mb-1">
                                                বিগত কোড নং
                                            </label>
                                            <input
                                                name="prevCodeNo"
                                                type="text"
                                                value={fillData.prevCodeNo}
                                                onChange={handleFieldChange}
                                                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                            />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="block font-medium text-gray-700 mb-1">
                                                পরিবর্তনের কারণ / নতুন অবস্থান
                                            </label>
                                            <input
                                                name="newLocationReason"
                                                type="text"
                                                value={fillData.newLocationReason}
                                                onChange={handleFieldChange}
                                                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                            />
                                        </div>
                                    </>
                                )}

                                {selectedForm.bodyType === "welfare_increase" && (
                                    <>
                                        <div>
                                            <label className="block font-medium text-gray-700 mb-1">
                                                বিগত দিনের টাকার পরিমাণ
                                            </label>
                                            <input
                                                name="prevAmount"
                                                type="text"
                                                placeholder="উদাঃ ১০০"
                                                value={fillData.prevAmount}
                                                onChange={handleFieldChange}
                                                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                            />
                                        </div>
                                        <div>
                                            <label className="block font-medium text-gray-700 mb-1">
                                                আগামীতে ইচ্ছুক টাকার পরিমাণ
                                            </label>
                                            <input
                                                name="newAmount"
                                                type="text"
                                                placeholder="উদাঃ ২০০"
                                                value={fillData.newAmount}
                                                onChange={handleFieldChange}
                                                className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                            />
                                        </div>
                                    </>
                                )}

                                {selectedForm.bodyType === "id_card_renew" && (
                                    <div className="sm:col-span-2">
                                        <label className="block font-medium text-gray-700 mb-1">
                                            ওরছ পাকের সন / মেয়াদ উত্তীর্ণের সময়
                                        </label>
                                        <input
                                            name="ursDateOrYear"
                                            type="text"
                                            placeholder="উদাঃ ২০২৬ ইং"
                                            value={fillData.ursDateOrYear}
                                            onChange={handleFieldChange}
                                            className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                        />
                                    </div>
                                )}

                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        নাম
                                    </label>
                                    <input
                                        name="name"
                                        type="text"
                                        value={fillData.name}
                                        onChange={handleFieldChange}
                                        className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        আই ডি নং
                                    </label>
                                    <input
                                        name="idNo"
                                        type="text"
                                        value={fillData.idNo}
                                        onChange={handleFieldChange}
                                        className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        পিতা
                                    </label>
                                    <input
                                        name="fatherName"
                                        type="text"
                                        value={fillData.fatherName}
                                        onChange={handleFieldChange}
                                        className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        মাতা
                                    </label>
                                    <input
                                        name="motherName"
                                        type="text"
                                        value={fillData.motherName}
                                        onChange={handleFieldChange}
                                        className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        স্বামী / স্ত্রী
                                    </label>
                                    <input
                                        name="spouseName"
                                        type="text"
                                        value={fillData.spouseName}
                                        onChange={handleFieldChange}
                                        className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        খা: সু: / ব: স:
                                    </label>
                                    <input
                                        name="khasuOrBasa"
                                        type="text"
                                        value={fillData.khasuOrBasa}
                                        onChange={handleFieldChange}
                                        className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        কোড নং
                                    </label>
                                    <input
                                        name="codeNo"
                                        type="text"
                                        value={fillData.codeNo}
                                        onChange={handleFieldChange}
                                        className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        জেলা
                                    </label>
                                    <input
                                        name="district"
                                        type="text"
                                        value={fillData.district}
                                        onChange={handleFieldChange}
                                        className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        তারিখ
                                    </label>
                                    <input
                                        name="date"
                                        type="text"
                                        placeholder="উদাঃ ১৪/১২/২০২৬"
                                        value={fillData.date}
                                        onChange={handleFieldChange}
                                        className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                    />
                                </div>
                                <div>
                                    <label className="block font-medium text-gray-700 mb-1">
                                        মোবাইল
                                    </label>
                                    <input
                                        name="mobile"
                                        type="text"
                                        placeholder="01XXXXXXXXX"
                                        value={fillData.mobile}
                                        onChange={handleFieldChange}
                                        className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                    />
                                </div>
                                {selectedForm.hasVoluntaryKhidmatField && (
                                    <div className="sm:col-span-2">
                                        <label className="block font-medium text-gray-700 mb-1">
                                            আনসার ঐচ্ছিক খেদমত
                                        </label>
                                        <input
                                            name="voluntaryKhidmat"
                                            type="text"
                                            value={fillData.voluntaryKhidmat}
                                            onChange={handleFieldChange}
                                            className="w-full px-3 py-1.5 border border-gray-300 rounded-lg"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Mobile Scroll Helper */}
                <div className="sm:hidden text-center text-xs text-gray-500 py-1">
                    ↔ ডানে-বামে টেনে সম্পূর্ণ A4 ফরম প্রিভিউ দেখুন
                </div>
            </div>

            {/* Rendered A4 Printable Sheets */}
            <div className="sheets-wrapper container mx-auto mt-4 overflow-x-auto pb-4 print:mt-0 print:overflow-visible">
                {formsToRender.map((form) => renderFormSheet(form))}
            </div>
        </div>
    );
}
