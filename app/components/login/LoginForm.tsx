"use client";

import { useState } from "react";
import { Bell, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  // UI only — no auth logic. Hook this up to the API later.
  const canSubmit = email.trim() !== "" && password !== "";

  return (
    <div className="w-full max-w-sm">
      {/* Brand */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-12 h-12 rounded-xl bg-[#C0001D] flex items-center justify-center mb-3">
          <Bell size={24} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold text-[#C0001D] tracking-tight">
          SmartBell
        </h1>
        <div className="flex items-center gap-1.5 mt-1">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          <span className="text-xs text-gray-400">System Online</span>
        </div>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7">
        <h2 className="text-lg font-bold text-gray-800">Welcome back</h2>
        <p className="text-sm text-gray-400 mt-0.5 mb-6">
          Sign in to manage your bell schedule.
        </p>

        {/* Email */}
        <label className="text-xs font-medium text-gray-500 mb-1.5 block">
          Email Address
        </label>
        <div className="relative">
          <Mail
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@school.edu"
            className="w-full rounded-lg border border-gray-200 bg-gray-50/60 pl-9 pr-3 py-2.5 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#C0001D] focus:bg-white transition-colors"
          />
        </div>

        {/* Password */}
        <label className="text-xs font-medium text-gray-500 mb-1.5 mt-4 block">
          Password
        </label>
        <div className="relative">
          <Lock
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full rounded-lg border border-gray-200 bg-gray-50/60 pl-9 pr-10 py-2.5 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#C0001D] focus:bg-white transition-colors"
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>

        {/* Remember me + Forgot password */}
        <div className="flex items-center justify-between mt-4">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-[#C0001D] focus:ring-[#C0001D]/30 cursor-pointer accent-[#C0001D]"
            />
            <span className="text-xs text-gray-500">Remember me</span>
          </label>
          <a
            href="#"
            className="text-xs font-medium text-[#C0001D] hover:text-[#a0001a] transition-colors"
          >
            Forgot password?
          </a>
        </div>

        {/* Sign In */}
        <button
          type="button"
          disabled={!canSubmit}
          className={cn(
            "w-full mt-6 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors",
            canSubmit
              ? "bg-[#C0001D] hover:bg-[#a0001a]"
              : "bg-gray-300 cursor-not-allowed"
          )}
        >
          Sign In
        </button>
      </div>

      {/* Footer */}
      <p className="text-center text-xs text-gray-400 mt-6">
        © {new Date().getFullYear()} SmartBell. All rights reserved.
      </p>
    </div>
  );
}