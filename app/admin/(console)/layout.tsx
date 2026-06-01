"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { href: "/admin/home", label: "控制台" },
  { href: "/admin/knowledge", label: "知识库管理" },
  { href: "/admin/documents", label: "文档管理" },
  { href: "/admin/skillsManage", label: "Skill 管理" },
  { href: "/admin/usersManage", label: "用户管理" },
  { href: "/admin/ops", label: "运维指标" },
  { href: "/admin/plans", label: "套餐管理" },
];

const settingsItems = [
  { href: "/admin/settings/ai", label: "AI 模型" },
  { href: "/admin/settings/notify", label: "通知告警" },
  { href: "/admin/settings/security", label: "安全访问" },
  { href: "/admin/settings/appearance", label: "外观语言" },
  { href: "/admin/settings/logs", label: "操作日志" },
];

export default function AdminConsoleLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const router = useRouter();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(pathname.startsWith("/admin/settings"));
  const userMenuRef = useRef<HTMLDivElement | null>(null);

  const isSettingsActive = pathname.startsWith("/admin/settings");

  useEffect(() => {
    if (pathname.startsWith("/admin/settings")) {
      setIsSettingsOpen(true);
    }
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!userMenuRef.current?.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsUserMenuOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const goProfile = () => {
    setIsUserMenuOpen(false);
    router.push("/admin/profile");
  };

  const logout = () => {
    document.cookie = "ww_demo_admin=; Path=/; Max-Age=0; SameSite=Lax";
    setIsUserMenuOpen(false);
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen bg-[#f3f4f8] text-[#1f2937]">
      <div className="flex min-h-screen">
        <aside className="hidden w-[260px] shrink-0 border-r border-[#dde2ea] bg-[#f7f8fb] lg:flex lg:flex-col">
          <div className="px-6 py-6">
            <div className="inline-flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#232f3e] text-sm font-bold text-white">W</span>
              <strong className="text-2xl font-bold text-[#111827]">WinWise</strong>
            </div>
          </div>

          <nav className="flex-1 space-y-1 px-3" aria-label="管理员菜单">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-lg px-4 py-3 text-[15px] ${
                  pathname === item.href
                    ? "bg-[#eaf0fb] text-[#1d4ed8]"
                    : "text-[#374151] hover:bg-[#eaf0fb] hover:text-[#1d4ed8]"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-1">
              <button
                type="button"
                className={`inline-flex w-full items-center justify-between rounded-lg px-4 py-3 text-[15px] ${
                  isSettingsActive
                    ? "bg-[#eaf0fb] text-[#1d4ed8]"
                    : "text-[#374151] hover:bg-[#eaf0fb] hover:text-[#1d4ed8]"
                }`}
                onClick={() => {
                  setIsSettingsOpen((prev) => !prev);
                  if (!pathname.startsWith("/admin/settings")) router.push("/admin/settings/ai");
                }}
              >
                <span>系统设置</span>
                <span className={`text-sm font-bold transition-transform ${isSettingsOpen ? "rotate-180" : ""}`}>⌃</span>
              </button>
              <div className={`${isSettingsOpen ? "" : "hidden"} ml-5 mt-1 space-y-1 border-l border-[#d6d6d1] pl-3`}>
                {settingsItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block rounded-lg px-3 py-2 text-[13px] ${
                      pathname === item.href
                        ? "text-[#1d4ed8]"
                        : "text-[#6b7280] hover:bg-[#f5f7fb] hover:text-[#1f2937]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          <div ref={userMenuRef} className="relative border-t border-[#e5e7eb] p-4">
            <div
              id="userMenu"
              className={`${isUserMenuOpen ? "" : "hidden"} absolute bottom-[76px] left-4 z-20 w-[220px] rounded-xl border border-[#d6dbe6] bg-white p-2 shadow-[0_12px_28px_rgba(17,24,39,0.16)]`}
            >
              <button
                data-page-link="profile"
                type="button"
                onClick={goProfile}
                className="block w-full rounded-lg px-3 py-2 text-left text-sm text-[#1f2937] hover:bg-[#eef2f9]"
              >
                个人中心
              </button>
              <button
                id="logoutButton"
                type="button"
                onClick={logout}
                className="mt-1 block w-full rounded-lg px-3 py-2 text-left text-sm text-[#b42318] hover:bg-[#fff1f1]"
              >
                退出登录
              </button>
            </div>

            <button
              id="userAvatarButton"
              className="flex w-full items-center gap-3 rounded-xl border border-[#d1d5db] bg-white px-3 py-2 text-left hover:bg-[#f9fafb]"
              type="button"
              title="打开用户菜单"
              onClick={() => setIsUserMenuOpen((prev) => !prev)}
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#e2e8f0] text-sm font-bold text-[#334155]">C</span>
              <div className="min-w-0">
                <strong className="block truncate text-sm text-[#111827]">cathy</strong>
                <small className="block text-xs text-[#6b7280]">Free plan</small>
              </div>
            </button>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <main className="p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
