"use client";

import Link from "next/link";
import { useState } from "react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email || !password) {
      setError("请输入管理员邮箱和密码");
      return;
    }

    if (password.length < 6) {
      setError("密码至少需要 6 位");
      return;
    }

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    document.cookie = `ww_demo_admin=${encodeURIComponent(email)}; Path=/; Max-Age=2592000; SameSite=Lax`;
    setSuccess(`管理员登录成功（演示模式）：${email}`);
    setIsLoading(false);
    window.location.href = "/admin/home";
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[rgba(245,246,250,0.84)] px-4">
      <section className="relative w-full max-w-[474px] bg-[#f5f7fa] px-[56px] pb-7 pt-[34px] text-center text-[#141414] shadow-[0_18px_70px_rgba(24,32,44,0.16)] sm:min-h-[610px]">
        <Link
          href="/"
          aria-label="返回用户端首页"
          className="absolute right-[13px] top-[13px] grid h-[34px] w-[34px] place-items-center text-[#6b6b6b]"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
           
          </svg>
        </Link>

        <div className="inline-flex items-center gap-2 text-[20px] font-bold tracking-[-0.01em] text-[#232f3e]">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-[#232f3e] text-[13px] font-semibold text-white">
            W
          </span>
          <strong className="font-semibold">WinWise Admin</strong>
        </div>

        <h1 className="mb-3 mt-[55px] text-[27px] font-normal [font-family:Georgia,'Times_New_Roman','SimSun',serif]">
          管理员登录
        </h1>

        <form className="grid gap-[14px]" onSubmit={handleSubmit}>
          <label htmlFor="admin-email" className="sr-only">
            管理员邮箱
          </label>
          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="管理员邮箱"
            autoComplete="email"
            required
            className="h-12 w-full rounded-lg border-[1.5px] border-[#111] bg-white px-4 text-[16px] outline-none"
          />
          <label htmlFor="admin-password" className="sr-only">
            管理员密码
          </label>
          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="管理员密码（至少 6 位）"
            autoComplete="current-password"
            required
            className="h-12 w-full rounded-lg border border-[#d7d4cf] bg-white px-4 text-[16px] outline-none focus:border-[#111]"
          />

          {error ? (
            <p className="rounded-lg border border-[#f2c9c9] bg-[#fff4f4] px-3 py-2 text-left text-[13px] text-[#b42318]">
              {error}
            </p>
          ) : null}

          {success ? (
            <p className="rounded-lg border border-[#b7e3c4] bg-[#f1fff5] px-3 py-2 text-left text-[13px] text-[#0f7a32]">
              {success}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={isLoading}
            className="h-[46px] w-full rounded-lg bg-[#232f3e] text-[16px] font-semibold text-white disabled:opacity-70"
          >
            {isLoading ? "登录中..." : "管理员登录"}
          </button>
          <Link
            href="/"
            className="inline-flex h-[42px] w-full items-center justify-center rounded-lg border border-[#d7d4cf] text-[14px] text-[#3b3b3b] hover:bg-[#efede9]"
          >
            返回用户端首页
          </Link>
        </form>
      </section>
    </div>
  );
}
