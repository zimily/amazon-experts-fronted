"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type AccountTab = "profile" | "subscription" | "seats" | "billing";

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />
    </svg>
  );
}

function CardIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16v10H4zM8 11h8" />
    </svg>
  );
}

function ReceiptIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 3h10v18l-2-1-2 1-2-1-2 1-2-1V3Z" />
      <path d="M10 8h4M10 12h4" />
    </svg>
  );
}

export default function AccountPage() {
  const router = useRouter();
  const [tab, setTab] = useState<AccountTab>("profile");

  return (
    <section className="mx-auto min-h-screen w-full max-w-[1024px] px-4 pb-10 pt-10 sm:px-6 lg:px-8">
      <div className="relative rounded-[14px] bg-white px-[34px] pb-9 pt-[58px] text-[#252930] shadow-[0_16px_34px_rgba(20,28,42,0.1)]">
        <button
          className="absolute right-6 top-6 grid h-[34px] w-[34px] place-items-center rounded-[8px] hover:bg-[#f3f4f7]"
          type="button"
          aria-label="关闭"
          onClick={() => router.back()}
        >
          <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        <h1 className="mx-auto mb-6 max-w-[944px] text-[22px] font-bold">账户管理</h1>

        <div className="mx-auto grid max-w-[944px] grid-cols-1 gap-6 lg:grid-cols-[224px_1fr]">
          <nav className="h-max rounded-[14px] border border-[#deded9] bg-[#fbfaf8] p-1.5" aria-label="账户设置">
            <button
              type="button"
              onClick={() => setTab("profile")}
              className={`flex h-[42px] w-full items-center gap-3 rounded-[10px] px-[13px] text-left text-[14px] ${
                tab === "profile" ? "bg-[#f1f1ef] text-[#252930]" : "text-[#85858a]"
              }`}
            >
              <UserIcon />
              个人主页
              <span className="ml-auto text-[22px]">›</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("subscription")}
              className={`flex h-[42px] w-full items-center gap-3 rounded-[10px] px-[13px] text-left text-[14px] ${
                tab === "subscription" ? "bg-[#f1f1ef] text-[#252930]" : "text-[#85858a]"
              }`}
            >
              <CardIcon />
              订阅
            </button>
            <button
              type="button"
              onClick={() => setTab("billing")}
              className={`flex h-[42px] w-full items-center gap-3 rounded-[10px] px-[13px] text-left text-[14px] ${
                tab === "billing" ? "bg-[#f1f1ef] text-[#252930]" : "text-[#85858a]"
              }`}
            >
              <ReceiptIcon />
              账单
            </button>
          </nav>

          <div className="min-h-[500px] rounded-[14px] border border-[#deded9] bg-white px-7 py-[26px]">
            {tab === "profile" ? (
              <section>
                <h2 className="mb-[22px] text-[22px] font-semibold">个人信息</h2>
                <label className="mb-2 block text-[14px] text-[#777d88]">头像</label>
                <div className="mb-[18px] flex items-center gap-4">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-[#e83b18] text-[24px] text-white">M</span>
                  <button type="button" className="h-10 rounded-[9px] bg-[#f3f3f2] px-4 text-[15px] text-[#252930]">更换头像</button>
                </div>

                <label className="mb-2 mt-4 block text-[14px] text-[#777d88]">用户名</label>
                <input defaultValue="memolabsio" className="h-[46px] w-full rounded-[9px] bg-[#f3f3f2] px-4 text-[15px] outline-none" />

                <label className="mb-2 mt-4 block text-[14px] text-[#777d88]">邮箱</label>
                <input defaultValue="memolabsio@gmail.com" className="h-[46px] w-full rounded-[9px] bg-[#f3f3f2] px-4 text-[15px] outline-none" />

                <label className="mb-2 mt-4 block text-[14px] text-[#777d88]">语言偏好</label>
                <button type="button" className="flex h-[46px] w-full items-center justify-between rounded-[9px] bg-[#f3f3f2] px-4 text-[15px]">
                  简体中文 <span>⌄</span>
                </button>

                <button type="button" className="mt-5 h-11 rounded-[9px] bg-[#111] px-6 text-[15px] font-semibold text-white">保存更改</button>
              </section>
            ) : null}

            {tab === "subscription" ? (
              <section>
                <h2 className="mb-2 text-[22px] font-semibold">我的订阅</h2>
                <p className="text-[14px] text-[#706a63]">当前持有 2 个有效订阅</p>

                <div className="mt-6 grid gap-[18px]">
                  <article className="relative rounded-[10px] border border-[#e4ded7] border-l-[3px] border-l-[#ff9900] bg-white p-5">
                    <div className="flex items-start justify-between">
                      <span className="rounded-[8px] bg-[#fff4e2] px-[9px] py-1 text-[12px] text-[#7a4b00]">个人版</span>
                      <strong className="text-[22px] font-bold text-[#111]">¥106</strong>
                    </div>
                    <h3 className="mb-1 mt-[10px] text-[18px] font-bold text-[#171512]">专业版</h3>
                    <p className="text-[14px] text-[#6f6a64]">进阶级效率专家</p>
                    <span className="absolute right-5 top-[62px] rounded-[12px] bg-[#eef8e8] px-[10px] py-1 text-[12px] text-[#4f8a2e]">生效中</span>
                    <div className="my-[18px] grid grid-cols-1 gap-x-[22px] gap-y-[10px] text-[13px] text-[#3c3732] md:grid-cols-2">
                      <span>✓ 品牌记忆库</span>
                      <span>✓ 深度评论拆解</span>
                      <span>✓ 精准申诉顾问</span>
                      <span>✓ 高频使用权限</span>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      <button type="button" onClick={() => router.push("/subscribe")} className="h-[38px] rounded-[8px] border border-[#e2ddd5] bg-white px-4">更改套餐</button>
                      <button type="button" className="h-[38px] rounded-[8px] border border-[#e2ddd5] bg-white px-4 text-[#9d3b31]">取消订阅</button>
                    </div>
                  </article>

                  <article className="relative rounded-[10px] border border-[#d9d2ca] border-l-[3px] border-l-[#111] bg-white p-5">
                    <div className="flex items-start justify-between">
                      <span className="rounded-[8px] bg-[#f0eee9] px-[9px] py-1 text-[12px] text-[#111]">Business</span>
                      <strong className="text-[22px] font-bold text-[#111]">$20</strong>
                    </div>
                    <h3 className="mb-1 mt-[10px] text-[18px] font-bold text-[#171512]">Business</h3>
                    <p className="text-[14px] text-[#6f6a64]">适用于 2 个或更多席位，按年计费</p>
                    <span className="absolute right-5 top-[62px] rounded-[12px] bg-[#eef8e8] px-[10px] py-1 text-[12px] text-[#4f8a2e]">生效中</span>

                    <div className="my-[18px] grid grid-cols-1 gap-2.5 md:grid-cols-3">
                      <div className="rounded-[8px] bg-[#f6f4ef] p-[14px]"><span className="block text-[12px] text-[#706a63]">已购席位</span><strong className="my-1 block text-[24px]">5</strong><small className="text-[12px] text-[#706a63]">$20 /席</small></div>
                      <div className="rounded-[8px] bg-[#f6f4ef] p-[14px]"><span className="block text-[12px] text-[#706a63]">已分配</span><strong className="my-1 block text-[24px]">3</strong><small className="text-[12px] text-[#706a63]">含 1 待接受</small></div>
                      <div className="rounded-[8px] bg-[#f6f4ef] p-[14px]"><span className="block text-[12px] text-[#706a63]">剩余席位</span><strong className="my-1 block text-[24px]">2</strong><small className="text-[12px] text-[#706a63]">可立即邀请</small></div>
                    </div>

                    <div className="grid grid-cols-[1fr_auto] gap-2 text-[13px] text-[#5d5750]">
                      <span>席位占用</span><strong>3 / 5</strong>
                      <i className="col-span-2 h-[5px] rounded-[3px] bg-[#eee9e1]"><span className="block h-full w-[60%] rounded-[3px] bg-[#ff9900]" /></i>
                    </div>

                    <div className="my-[18px] grid grid-cols-1 gap-x-[22px] gap-y-[10px] text-[13px] text-[#3c3732] md:grid-cols-2">
                      <span>✓ 聊天和文件上传不限量</span>
                      <span>✓ Codex 编码代理</span>
                      <span>✓ SSO / MFA 高级安全</span>
                      <span>✓ 数据不用于训练模型</span>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <button type="button" onClick={() => setTab("seats")} className="h-[38px] rounded-[8px] border border-[#e2ddd5] bg-white px-4">管理席位</button>
                      <button type="button" onClick={() => router.push("/subscribe")} className="h-[38px] rounded-[8px] border border-[#e2ddd5] bg-white px-4">更改套餐</button>
                      <button type="button" className="h-[38px] rounded-[8px] border border-[#e2ddd5] bg-white px-4 text-[#9d3b31]">取消订阅</button>
                    </div>

                    <div className="mt-[14px] rounded-[8px] bg-[#fff4e2] px-[14px] py-3 text-[12px] leading-[1.5] text-[#6b4b19]">
                      你的个人专业版与 Business 空间相互独立。在 Business 标签页下操作时，个人聊天完整保留在「Personal」标签页，不受影响。
                    </div>
                  </article>
                </div>
              </section>
            ) : null}

            {tab === "seats" ? (
              <section>
                <div className="mb-6 flex items-start gap-3">
                  <button type="button" onClick={() => setTab("subscription")} className="grid h-8 w-8 place-items-center rounded-[8px]">
                    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
                  </button>
                  <div>
                    <h2 className="mb-1 text-[22px] font-semibold">成员与席位</h2>
                    <p className="text-[14px] text-[#706a63]">Business · 剩余 2 个席位</p>
                  </div>
                </div>

                <div>
                  <h3 className="mb-2 text-[16px] font-semibold">邀请新成员</h3>
                  <div className="grid grid-cols-1 gap-2 md:grid-cols-[1fr_150px_auto]">
                    <input aria-label="成员邮箱" className="h-[38px] rounded-[8px] border border-[#e2ddd5] px-3" placeholder="输入邮箱" />
                    <select aria-label="成员角色" className="h-[38px] rounded-[8px] border border-[#e2ddd5] px-3"><option>成员</option><option>管理员</option></select>
                    <button type="button" className="h-[38px] rounded-[8px] bg-[#111] px-4 text-white">发送邀请</button>
                  </div>

                  <h3 className="mb-2 mt-5 text-[16px] font-semibold">团队成员 <span className="text-[#6f6a64] font-normal">3 人</span></h3>
                  <div className="space-y-2">
                    <div className="grid grid-cols-[40px_1fr_auto_auto_auto_auto] items-center gap-3 rounded-[8px] border border-[#ece7df] px-3 py-3 text-[13px]">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#ece7df] font-semibold">WL</span>
                      <div><strong className="block">王磊</strong><small className="text-[#6f6a64]">wanglei@memo-labs.com</small></div>
                      <em className="not-italic text-[#6f6a64]">管理员</em>
                      <i className="h-2 w-2 rounded-full bg-[#43a047]" />
                      <span className="text-[#6f6a64]">已激活</span>
                      <button type="button" disabled className="rounded border border-[#e2ddd5] px-2 py-1 text-[#9ca3af]">操作</button>
                    </div>
                    <div className="grid grid-cols-[40px_1fr_auto_auto_auto_auto] items-center gap-3 rounded-[8px] border border-[#ece7df] px-3 py-3 text-[13px]">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#d9f3de] font-semibold">ZY</span>
                      <div><strong className="block">张雨</strong><small className="text-[#6f6a64]">zhangyu@memo-labs.com</small></div>
                      <em className="not-italic text-[#6f6a64]">成员</em>
                      <i className="h-2 w-2 rounded-full bg-[#43a047]" />
                      <span className="text-[#6f6a64]">已激活</span>
                      <button type="button" className="rounded border border-[#e2ddd5] px-2 py-1">移除</button>
                    </div>
                    <div className="grid grid-cols-[40px_1fr_auto_auto_auto_auto] items-center gap-3 rounded-[8px] border border-[#ece7df] px-3 py-3 text-[13px]">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-[#ffe9cc] font-semibold">LX</span>
                      <div><strong className="block">李昕</strong><small className="text-[#6f6a64]">lixin@memo-labs.com</small></div>
                      <em className="not-italic text-[#6f6a64]">成员</em>
                      <i className="h-2 w-2 rounded-full bg-[#f39c12]" />
                      <span className="text-[#6f6a64]">待接受</span>
                      <button type="button" className="rounded border border-[#e2ddd5] px-2 py-1">重发邀请</button>
                    </div>
                  </div>
                </div>
              </section>
            ) : null}

            {tab === "billing" ? (
              <section>
                <h2 className="mb-[22px] text-[22px] font-semibold">账单</h2>
                <div className="overflow-hidden rounded-[12px] border border-[#e3e5ea] bg-[#fafbfc]">
                  <div className="grid grid-cols-[1.6fr_1fr_0.8fr_0.8fr_0.8fr] gap-2 border-b border-[#eceff3] px-4 py-3 text-[12px] text-[#737a86]">
                    <span>日期</span><span>类别</span><span>金额</span><span>状态</span><span>发票</span>
                  </div>
                  <div className="grid grid-cols-[1.6fr_1fr_0.8fr_0.8fr_0.8fr] items-center gap-2 border-b border-[#eceff3] px-4 py-3 text-[13px]">
                    <span>2026-06-28 09:30:00</span><span>订阅版</span><span>¥106</span><span><em className="not-italic text-[#2e7d32]">Paid</em></span><button type="button" className="text-left text-[#2b5f9e]">下载</button>
                  </div>
                  <div className="grid grid-cols-[1.6fr_1fr_0.8fr_0.8fr_0.8fr] items-center gap-2 px-4 py-3 text-[13px]">
                    <span>2027-05-28 10:00:00</span><span>Business版</span><span>1,200 USD</span><span><em className="not-italic text-[#2e7d32]">Paid</em></span><button type="button" className="text-left text-[#2b5f9e]">下载</button>
                  </div>
                  <p className="border-t border-[#eceff3] px-4 py-3 text-[12px] text-[#8a8f99]">暂无更多数据</p>
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
