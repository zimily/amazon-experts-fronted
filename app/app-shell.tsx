"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const historyGroups = [
  {
    label: "今天",
    items: [
      { id: "ads", title: "亚马逊广告投放诊断" },
      { id: "inventory", title: "FBA库存周转优化建议" },
    ],
  },
  {
    label: "7 天内",
    items: [
      { id: "listing", title: "Listing标题关键词重构" },
      { id: "reviews", title: "竞品评论痛点整理" },
      { id: "tax", title: "欧洲站税务提醒" },
      { id: "launch", title: "新品首月推广节奏" },
    ],
  },
  {
    label: "30 天内",
    items: [
      { id: "return", title: "美国站退货率分析" },
      { id: "budget", title: "广告预算复盘" },
      { id: "strategy", title: "测试应用登录策略建议" },
      { id: "bundle", title: "品牌褐色小点解析" },
    ],
  },
  {
    label: "2026-04",
    items: [
      { id: "captcha", title: "人机验证体验优化" },
      { id: "pricing", title: "创意到上线部署教程" },
      { id: "rebate", title: "推文评论奖励弹窗文案" },
    ],
  },
];

function PlusIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function SearchIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function CubeIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m12 12 8-4.5M12 12 4 7.5M12 12v9" />
    </svg>
  );
}

function ProjectIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7h7l2 2h9v10H3z" />
    </svg>
  );
}

function ChevronIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 10 4-4 4 4M16 14l-4 4-4-4" />
    </svg>
  );
}

function LightningIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m13 2-8 12h6l-1 8 9-13h-6l0-7Z" />
    </svg>
  );
}

function GearIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5Z" />
      <path d="M19.4 15a1.8 1.8 0 0 0 .4 2l.1.1-2 3.4-.2-.1a1.8 1.8 0 0 0-2.1.3l-.4.2-.7 2h-4l-.7-2-.4-.2a1.8 1.8 0 0 0-2.1-.3l-.2.1-2-3.4.1-.1a1.8 1.8 0 0 0 .4-2l-.1-.5-1.6-1.4 2-3.4 1.9.4.4-.3a1.8 1.8 0 0 0 1-1.7V8l.7-2h4l.7 2v.2a1.8 1.8 0 0 0 1 1.7l.4.3 1.9-.4 2 3.4-1.6 1.4-.1.4Z" />
    </svg>
  );
}

function LogoutIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 17l5-5-5-5M15 12H3M21 3v18h-7" />
    </svg>
  );
}

type AppShellProps = {
  children: React.ReactNode;
  userEmail?: string;
};

export default function AppShell({ children, userEmail = "" }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const accountMenuRef = useRef<HTMLDivElement | null>(null);
  const showSidebar = pathname !== "/login" && pathname !== "/admin/login";
  const isSubscribePage = pathname === "/subscribe";
  const isAccountPage = pathname === "/account";
  const activeChat = pathname === "/dialogue" ? searchParams.get("chat") ?? "ads" : "";
  const isSkillsPage = pathname === "/skill_page";
  const isProjectsPage = pathname === "/projects";
  const isLoggedIn = Boolean(userEmail);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!accountMenuRef.current?.contains(event.target as Node)) {
        setIsAccountMenuOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsAccountMenuOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (!showSidebar) {
    return <>{children}</>;
  }

  if (isSubscribePage || isAccountPage) {
    return <div className="min-h-screen bg-[#ffffff] text-[#2a2d33]">{children}</div>;
  }

  return (
    <div className="h-screen overflow-hidden bg-[#ffffff] text-[#1f1b1d]">
      <div className="flex h-screen w-full overflow-hidden rounded-xl border border-[#ddd] bg-[#fff]">
        <aside className="hidden h-screen w-[262px] min-w-[262px] flex-col border-r border-[#e8e3dc] bg-[#f8f7f5] lg:sticky lg:top-0 lg:flex">
          <div className="px-[14px] py-[18px]">
            <Link href="/" className="text-[32px] font-bold text-[#232f3e]">
              WinWise
            </Link>
          </div>

          <div className="px-[14px] pb-4">
            <button className="mb-4 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#eef0f3] bg-white text-[14px] text-[#20242b] shadow-[0_2px_10px_rgba(36,45,66,0.04)]">
              <PlusIcon />
              <span>开启新对话</span>
            </button>

            <div className="space-y-1 px-1">
              <button className="flex h-10 w-full items-center gap-3 rounded-[10px] px-3 text-[15px] text-[#252b35] hover:bg-[#fff4e2] hover:text-[#232f3e]">
                <SearchIcon className="h-[18px] w-[18px]" />
                <span>Search</span>
              </button>
              <Link
                href="/skill_page"
                className={`flex h-10 w-full items-center gap-3 rounded-[10px] px-3 text-[15px] ${
                  isSkillsPage ? "bg-[#fff4e2] text-[#232f3e]" : "text-[#252b35] hover:bg-[#fff4e2] hover:text-[#232f3e]"
                }`}
              >
                <CubeIcon className="h-[18px] w-[18px]" />
                <span>Skills</span>
              </Link>
              <Link
                href="/projects"
                className={`flex h-10 w-full items-center gap-3 rounded-[10px] px-3 text-[15px] ${
                  isProjectsPage ? "bg-[#fff4e2] text-[#232f3e]" : "text-[#252b35] hover:bg-[#fff4e2] hover:text-[#232f3e]"
                }`}
              >
                <ProjectIcon className="h-[18px] w-[18px]" />
                <span>Projects</span>
              </Link>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-[10px] pb-2">
            {historyGroups.map((group) => (
              <section key={group.label} className="mb-[18px]">
                <h2 className="mb-2 px-3 text-[13px] font-medium text-[#9ba1ad]">{group.label}</h2>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <Link
                      key={item.id}
                      href={`/dialogue?chat=${item.id}`}
                      className={`block h-[41px] w-full rounded-xl px-3 text-left text-[14px] leading-[41px] ${
                        activeChat === item.id ? "bg-[#eef0f5] text-[#1f242d]" : "text-[#1f242d] hover:bg-[#eef0f5]"
                      }`}
                    >
                      <span className="block truncate">{item.title}</span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div ref={accountMenuRef} className="profile-row flex items-center gap-2 border-t border-transparent px-[14px] py-[18px]">
            <button
              className={`avatar flex h-8 w-8 items-center justify-center rounded-full border-0 text-[12px] font-bold ${
                isLoggedIn ? "bg-[#e8f4ff] text-[#1f3f62]" : "logged-out bg-[#fff4e2] text-[#232f3e]"
              }`}
              type="button"
              id="profileLogin"
              onClick={() => (isLoggedIn ? setIsAccountMenuOpen((prev) => !prev) : router.push("/login"))}
            >
              {isLoggedIn ? userEmail.slice(0, 1).toUpperCase() : "ww"}
            </button>
            <button
              className="profile-name min-w-0 border-0 bg-transparent text-left"
              type="button"
              id="profileName"
              onClick={() => (isLoggedIn ? setIsAccountMenuOpen((prev) => !prev) : router.push("/login"))}
            >
              <strong className="block truncate text-[14px] font-semibold text-[#20242b]">{isLoggedIn ? userEmail : "登录 WinWise"}</strong>
              <span className="block text-[12px] text-[#8b929e]">{isLoggedIn ? "已登录" : "Free plan"}</span>
            </button>
            <button
              className="icon-btn small ml-auto inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#e8e3dc] bg-white text-[#404852]"
              type="button"
              aria-label="账号菜单"
              onClick={() => (isLoggedIn ? setIsAccountMenuOpen((prev) => !prev) : router.push("/login"))}
            >
              <ChevronIcon className="h-4 w-4" />
            </button>

            {isLoggedIn ? (
              <div className={`account-menu ${isAccountMenuOpen ? "" : "hidden"}`} aria-hidden={!isAccountMenuOpen}>
                <div className="account-head">
                  <strong>{userEmail}</strong>
                  <span>免费计划</span>
                </div>
                <button type="button" onClick={() => router.push("/subscribe")}>
                  <LightningIcon />
                  升级订阅
                </button>
                <button type="button" onClick={() => router.push("/account")}>
                  <GearIcon />
                  账户管理
                </button>
                <button className="logout" type="button" onClick={() => router.push("/login")}>
                  <LogoutIcon />
                  退出登录
                </button>
              </div>
            ) : null}
          </div>
        </aside>

        <main className="flex h-full min-w-0 flex-1 flex-col overflow-hidden px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
