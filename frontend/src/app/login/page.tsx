"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, LogIn, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";

const LoginPage = () => {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        rememberMe: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
        setError("");
    };

    const handleGoogleLogin = async () => {
        try {
            setIsGoogleLoading(true);
            setError("");
            await authClient.signIn.social({
                provider: "google",
                callbackURL: "/",
            });
        } catch (err: unknown) {
            console.error("Google login error:", err);
            const message = err instanceof Error ? err.message : "গুগল দিয়ে লগইন করতে সমস্যা হয়েছে";
            setError(message);
            toast.error(message);
            setIsGoogleLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.email.trim()) {
            const msg = "অনুগ্রহ করে আপনার ইমেইল প্রবেশ করান";
            setError(msg);
            toast.warning(msg);
            return;
        }

        if (!formData.password) {
            const msg = "অনুগ্রহ করে পাসওয়ার্ড প্রবেশ করান";
            setError(msg);
            toast.warning(msg);
            return;
        }

        try {
            setIsLoading(true);
            setError("");
            const res = await authClient.signIn.email({
                email: formData.email,
                password: formData.password,
                callbackURL: "/",
            });

            if (res.error) {
                const msg = res.error.message || "লগইন ব্যর্থ হয়েছে। তথ্য যাচাই করুন।";
                setError(msg);
                toast.error(msg);
            } else {
                setIsSubmitted(true);
                toast.success("লগইন সফল হয়েছে!");
                setTimeout(() => {
                    router.push("/");
                    router.refresh();
                }, 1000);
            }
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "লগইন করতে সমস্যা হয়েছে";
            setError(message);
            toast.error(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-120px)] flex items-center justify-center bg-gradient-to-b from-emerald-50/40 via-white to-emerald-50/30 py-6 sm:py-10 md:py-14 px-3 sm:px-6 lg:px-8">
            <div className="w-full max-w-md">
                {/* Main Card */}
                <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl shadow-emerald-950/5 border border-emerald-900/10 p-4 sm:p-7 md:p-8">
                    {/* Top Emblem & Header */}
                    <div className="text-center mb-6 sm:mb-8">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 rounded-full overflow-hidden shadow-md border-2 border-[#e5b144]/40 bg-amber-50 relative">
                            <Image
                                src="/img/logo.jpg"
                                alt="চন্দ্রপাড়া পাক দরবার শরীফ লোগো"
                                width={80}
                                height={80}
                                className="w-full h-full object-cover"
                                priority
                            />
                        </div>
                        <h1 className="text-2xl font-bold text-[#073624] tracking-tight">
                            চন্দ্রপাড়া পাক দরবার শরীফ
                        </h1>
                    </div>

                    {/* Success Message Banner */}
                    {isSubmitted && (
                        <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start gap-3 animate-in fade-in duration-200">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                            <div>
                                <p className="font-semibold">লগইন সফল হয়েছে!</p>
                                <p className="text-xs text-emerald-700 mt-0.5">
                                    আপনাকে হোমপেজে নিয়ে যাওয়া হচ্ছে...
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm">
                            {error}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-gray-700 mb-1.5"
                            >
                                ইমেইল
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="example@mail.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#073a27] focus:ring-2 focus:ring-[#073a27]/20 outline-none text-sm text-gray-900 transition-all placeholder:text-gray-400"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    পাসওয়ার্ড
                                </label>
                                <Link
                                    href="#"
                                    className="text-xs font-medium text-[#b65e12] hover:underline"
                                >
                                    পাসওয়ার্ড ভুলে গেছেন?
                                </Link>
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                                    <Lock className="w-5 h-5" />
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    placeholder="আপনার গোপন পাসওয়ার্ড"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full pl-11 pr-11 py-2.5 rounded-lg border border-gray-300 focus:border-[#073a27] focus:ring-2 focus:ring-[#073a27]/20 outline-none text-sm text-gray-900 transition-all placeholder:text-gray-400"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
                                    aria-label="Toggle password visibility"
                                >
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center">
                            <input
                                id="rememberMe"
                                name="rememberMe"
                                type="checkbox"
                                checked={formData.rememberMe}
                                onChange={handleChange}
                                className="w-4 h-4 rounded text-[#073a27] border-gray-300 focus:ring-[#073a27] cursor-pointer"
                            />
                            <label
                                htmlFor="rememberMe"
                                className="ml-2 block text-sm text-gray-600 cursor-pointer"
                            >
                                লগইন মনে রাখুন
                            </label>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading || isGoogleLoading}
                            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#073a27] to-[#0c4e35] hover:from-[#094831] hover:to-[#0f5c3f] text-white py-2.5 px-4 rounded-lg font-semibold text-base shadow-md shadow-emerald-950/20 hover:shadow-lg transition-all duration-200 active:scale-[0.99] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <LogIn className="w-4 h-4" />
                            )}
                            <span>{isLoading ? "লগইন হচ্ছে..." : "লগইন করুন"}</span>
                        </button>
                    </form>

                    {/* Social Login Separator */}
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-3 text-gray-500 font-medium">অথবা</span>
                        </div>
                    </div>

                    {/* Google Login Button */}
                    <button
                        type="button"
                        onClick={handleGoogleLogin}
                        disabled={isGoogleLoading || isLoading}
                        className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-50 text-gray-700 py-2.5 px-4 rounded-lg font-medium text-sm border border-gray-300 shadow-sm hover:shadow transition-all duration-200 active:scale-[0.99] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {isGoogleLoading ? (
                            <Loader2 className="w-5 h-5 animate-spin text-[#073a27]" />
                        ) : (
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path
                                    fill="#4285F4"
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                />
                                <path
                                    fill="#34A853"
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                />
                                <path
                                    fill="#FBBC05"
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                                />
                                <path
                                    fill="#EA4335"
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                                />
                            </svg>
                        )}
                        <span>{isGoogleLoading ? "গুগলে যুক্ত হচ্ছে..." : "গুগল দিয়ে লগইন করুন"}</span>
                    </button>

                    {/* Divider & Register Link */}
                    <div className="mt-8 pt-6 border-t border-gray-100 text-center">
                        <p className="text-sm text-gray-600">
                            আপনার কি কোনো অ্যাকাউন্ট নেই?{" "}
                            <Link
                                href="/register"
                                className="inline-flex items-center gap-1 font-semibold text-[#073624] hover:text-[#b65e12] transition-colors"
                            >
                                <span>নতুন অ্যাকাউন্ট তৈরি করুন</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;