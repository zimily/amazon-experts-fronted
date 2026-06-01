"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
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
      setError("请输入邮箱和密码");
      return;
    }

    if (password.length < 6) {
      setError("密码至少需要 6 位");
      return;
    }

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    document.cookie = `ww_demo_user=${encodeURIComponent(email)}; Path=/; Max-Age=2592000; SameSite=Lax`;
    setSuccess(`登录成功（演示模式）：${email}`);
    setIsLoading(false);
    window.location.href = "/";
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[rgba(248,248,247,0.82)] px-4">
      <section className="relative w-full max-w-[474px] bg-[#f4f3f1] px-[56px] pb-7 pt-[34px] text-center text-[#141414] shadow-[0_18px_70px_rgba(30,28,26,0.16)] sm:min-h-[610px]">
        <Link
          href="/"
          aria-label="关闭登录"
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
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </Link>

        <div className="inline-flex items-center gap-2 text-[20px] font-bold tracking-[-0.01em] text-[#232f3e]">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-[#111] text-[14px] font-semibold text-white">
            W
          </span>
          <strong className="font-semibold">WinWise</strong>
        </div>

        <h1 className="mb-3 mt-[55px] text-[27px] font-normal [font-family:Georgia,'Times_New_Roman','SimSun',serif]">
          欢迎来到 WinWise
        </h1>
        <p className="mb-8 text-[14px] text-[#7d7b78]">这是演示登录，不会真的请求后端</p>

        <button
          type="button"
          className="flex h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-[#e1e0dd] bg-white text-[16px] font-semibold text-[#1d1d1d]"
        >
          <span className="font-extrabold text-[#ff9900]">G</span>
          使用 Google
        </button>

        <div className="my-5 h-px bg-[#e5e2dc]" />

        <form className="grid gap-[14px]" onSubmit={handleSubmit}>
          <label htmlFor="email" className="sr-only">
            电子邮箱
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="电子邮箱"
            autoComplete="email"
            required
            className="h-12 w-full rounded-lg border-[1.5px] border-[#111] bg-white px-4 text-[16px] outline-none"
          />
          <label htmlFor="password" className="sr-only">
            密码
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="密码（至少 6 位）"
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
            className="h-[46px] w-full rounded-lg bg-[#111] text-[16px] font-semibold text-white disabled:opacity-70"
          >
            {isLoading ? "登录中..." : "登录"}
          </button>
          <Link
            href="/"
            className="inline-flex h-[42px] w-full items-center justify-center rounded-lg border border-[#d7d4cf] text-[14px] text-[#3b3b3b] hover:bg-[#efede9]"
          >
            返回首页
          </Link>
        </form>

        <small className="mt-[22px] block text-[12px] text-[#aaa6a0]">
          继续即表示您同意 使用条款 和 隐私政策
        </small>
      </section>
    </div>
  );
}
