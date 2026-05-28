"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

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

type AppShellProps = {
  children: React.ReactNode;
  userEmail?: string;
};

export default function AppShell({ children, userEmail = "" }: AppShellProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const showSidebar = pathname !== "/login";
  const activeChat = pathname === "/dialogue" ? searchParams.get("chat") ?? "ads" : "";
  const isSkillsPage = pathname === "/skill_page";

  if (!showSidebar) {
    return <>{children}</>;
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

          {userEmail ? (
            <div className="flex items-center gap-2 border-t border-[#e8e3dc] px-[14px] py-[18px]">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e8f4ff] text-[12px] font-bold text-[#1f3f62]">
                {userEmail.slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold text-[#20242b]">{userEmail}</p>
                <p className="text-[12px] text-[#8b929e]">已登录</p>
              </div>
            </div>
          ) : (
            <Link href="/login" className="flex items-center gap-2 border-t border-[#e8e3dc] px-[14px] py-[18px] hover:bg-[#eef0f5]">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fff4e2] text-[12px] font-bold text-[#232f3e]">
                WW
              </div>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold text-[#20242b]">登录 WinWise</p>
                <p className="text-[12px] text-[#8b929e]">Free plan</p>
              </div>
            </Link>
          )}
        </aside>

        <main className="flex h-full min-w-0 flex-1 flex-col overflow-hidden px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
