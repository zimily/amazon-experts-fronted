"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type PlanTab = "personal" | "business";

export default function SubscribePage() {
  const router = useRouter();
  const [tab, setTab] = useState<PlanTab>("personal");

  return (
    <section className="relative mx-auto min-h-screen w-full max-w-[1152px] px-4 pb-10 pt-[82px] text-[#2a2d33] sm:px-6 lg:px-10">
      <button
        type="button"
        onClick={() => router.back()}
        aria-label="关闭"
        className="absolute right-10 top-10 grid h-8 w-8 place-items-center rounded-[8px] text-[#111318] hover:bg-[#f4f5f7]"
      >
        <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      <h1 className="mb-[38px] text-center text-[34px] font-extrabold">与您共同成长的计划</h1>

      <div className="mx-auto mb-[30px] flex w-max gap-3 rounded-xl bg-[#f5f6f8] p-1.5">
        <button
          type="button"
          onClick={() => setTab("personal")}
          className={`h-[45px] rounded-[10px] px-[22px] text-[16px] ${
            tab === "personal" ? "bg-white text-[#252930] shadow-[0_2px_9px_rgba(20,28,42,0.12)]" : "text-[#8a8f99]"
          }`}
        >
          个人版
        </button>
        <button
          type="button"
          onClick={() => setTab("business")}
          className={`h-[45px] rounded-[10px] px-[22px] text-[16px] ${
            tab === "business" ? "bg-white text-[#252930] shadow-[0_2px_9px_rgba(20,28,42,0.12)]" : "text-[#8a8f99]"
          }`}
        >
          Business
        </button>
      </div>

      {tab === "personal" ? (
        <div className="mx-auto grid max-w-[1072px] gap-[22px] md:grid-cols-3">
          <article className="rounded-[14px] border border-[#deded9] bg-white p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#f2f4f8] text-[18px]">⌁</span>
              <div>
                <h2 className="text-[22px] font-bold text-[#1f232b]">免费版</h2>
                <p className="text-[13px] text-[#7a808b]">入门级运营助手</p>
              </div>
            </div>
            <p className="mb-4 text-[30px] font-bold">¥0</p>
            <button type="button" className="mb-5 h-11 w-full rounded-[10px] border border-[#d7dbe3] bg-white text-[14px] font-semibold text-[#252930]">
              免费使用
            </button>
            <ul className="space-y-2 text-[14px] text-[#3c4250]">
              <li>实时百科问答</li>
              <li>基础文案润色</li>
              <li>行业动态资讯</li>
              <li>通用运营模板</li>
            </ul>
          </article>

          <article className="relative rounded-[14px] border-2 border-[#23262d] bg-white p-6">
            <span className="absolute right-4 top-4 rounded-full bg-[#111] px-2.5 py-1 text-[11px] text-white">最受欢迎</span>
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#fff4e2] text-[18px]">⚡</span>
              <div>
                <h2 className="text-[22px] font-bold text-[#1f232b]">专业版</h2>
                <p className="text-[13px] text-[#7a808b]">进阶级效率专家</p>
              </div>
            </div>
            <p className="mb-4 text-[30px] font-bold">¥106 <span className="text-[13px] font-normal text-[#6f7683]">/ 月，按月计费</span></p>
            <button type="button" className="mb-5 h-11 w-full rounded-[10px] bg-[#111] text-[14px] font-semibold text-white">
              获取专业版
            </button>
            <ul className="space-y-2 text-[14px] text-[#3c4250]">
              <li>免费版的全部功能，以及：</li>
              <li>品牌记忆库</li>
              <li>深度评论拆解</li>
              <li>精准申诉顾问</li>
              <li>地道客服话术</li>
              <li>高频使用权限</li>
            </ul>
          </article>

          <article className="rounded-[14px] border border-[#deded9] bg-white p-6">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#eef2f8] text-[18px]">🚀</span>
              <div>
                <h2 className="text-[22px] font-bold text-[#1f232b]">Max版</h2>
                <p className="text-[13px] text-[#7a808b]">战略级决策顾问</p>
              </div>
            </div>
            <p className="mb-4 text-[30px] font-bold">¥625起 <span className="text-[13px] font-normal text-[#6f7683]">/ 月，按月计费</span></p>
            <button type="button" className="mb-2 h-11 w-full rounded-[10px] bg-[#111] text-[14px] font-semibold text-white">
              获取Max版
            </button>
            <p className="mb-5 text-[12px] text-[#7a808b]">无需承诺 · 随时取消</p>
            <ul className="space-y-2 text-[14px] text-[#3c4250]">
              <li>专业版的全部功能，以及：</li>
              <li>全量使用额度</li>
              <li>抢先体验高阶模型</li>
              <li>长文输出能力</li>
              <li>跨平台知识图谱</li>
              <li>专属运营大脑</li>
            </ul>
          </article>
        </div>
      ) : (
        <div className="mx-auto grid max-w-[730px] gap-[22px] md:grid-cols-2">
          <article className="min-h-[496px] rounded-[14px] border border-[#deded9] bg-white p-8">
            <h2 className="mb-4 text-[22px] font-bold text-[#1f232b]">免费版</h2>
            <p className="mb-4 text-[32px] font-bold">$0 <span className="text-[13px] font-normal text-[#6f7683]">USD /月</span></p>
            <p className="mb-4 text-[14px] text-[#656b76]">了解 AI 的功能</p>
            <button type="button" disabled className="mb-5 h-11 w-full rounded-[10px] border border-[#dfe3eb] bg-[#f5f6f8] text-[14px] text-[#8a8f99]">
              你当前的套餐
            </button>
            <ul className="space-y-2 text-[14px] text-[#3c4250]">
              <li>核心模型</li>
              <li>有限额度的消息发送和文件上传</li>
              <li>有限的图片创建功能</li>
              <li>有限的记忆</li>
            </ul>
          </article>

          <article className="min-h-[496px] rounded-[14px] border-2 border-[#242424] bg-white p-8">
            <h2 className="mb-4 text-[22px] font-bold text-[#1f232b]">Business</h2>
            <p className="mb-4 text-[32px] font-bold">$20 <span className="text-[13px] font-normal text-[#6f7683]">USD /月</span></p>
            <p className="mb-4 text-[14px] text-[#656b76]">借助适用于团队的 AI 完成更多工作</p>
            <button type="button" className="mb-5 h-11 w-full rounded-[10px] bg-[#111] text-[14px] font-semibold text-white">
              升级
            </button>
            <ul className="space-y-2 text-[14px] text-[#3c4250]">
              <li>用于工作的高级模型</li>
              <li>标准聊天和文件上传不限量</li>
              <li>更多图像、视频生成和数据分析</li>
              <li>集成与公司内部知识</li>
              <li>Codex 编码代理</li>
            </ul>
          </article>
        </div>
      )}
    </section>
  );
}
