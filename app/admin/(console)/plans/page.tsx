"use client";

import { useState } from "react";

const planRows = [
  { name: "Free", price: "0/月", kb: 1, skills: 2, status: "online" },
  { name: "Professional", price: "999/月", kb: 5, skills: 10, status: "online" },
  { name: "Enterprise", price: "2999/月", kb: 20, skills: 50, status: "review" },
];

function statusTag(status: string) {
  if (status === "online") {
    return <span className="rounded-full bg-[#eaf7ee] px-2 py-1 text-xs text-[#2f9e44]">上架</span>;
  }
  return <span className="rounded-full bg-[#fff5db] px-2 py-1 text-xs text-[#c27c0e]">审核中</span>;
}

export default function AdminPlansPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="grid gap-[18px]">
      <header className="border-b border-[#dde2ea] bg-white px-6 py-5">
        <p className="text-xs uppercase tracking-[0.16em] text-[#6b7280]">Admin Console</p>
        <h1 className="mt-1 text-2xl font-semibold text-[#111827]">套餐管理</h1>
      </header>

      <section className="rounded-[8px] border border-[#e6e6e3] bg-white p-[18px] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="mb-1 text-[18px] font-normal text-[#1f2933]">套餐列表</h2>
            <p className="m-0 text-sm text-[#8a8f98]">支持修改、删除和上下架。</p>
          </div>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex min-h-[38px] items-center justify-center rounded-[8px] bg-[#111827] px-4 text-sm font-normal text-white hover:bg-black"
          >
            新增套餐
          </button>
        </div>

        <input
          type="text"
          placeholder="搜索套餐"
          className="mb-3 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3 text-sm text-[#111827] outline-none focus:border-[#111827]"
        />

        <div className="overflow-auto rounded-[8px] border border-[#e6e6e3]">
          <table className="w-full min-w-[860px] border-collapse bg-white text-left">
            <thead className="bg-[#fafafa]">
              <tr>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">套餐</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">价格</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">知识库</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">Skill</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">状态</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">操作</th>
              </tr>
            </thead>
            <tbody>
              {planRows.map((row) => (
                <tr key={row.name}>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#111827]">{row.name}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.price}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.kb}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.skills}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3">{statusTag(row.status)}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3">
                    <button type="button" className="mr-2 rounded-[8px] border border-[#d6d6d1] bg-white px-3 py-1.5 text-sm text-[#111827] hover:bg-[#f6f6f4]">
                      修改
                    </button>
                    <button
                      type="button"
                      className="rounded-[8px] border border-[rgba(217,72,72,0.24)] bg-white px-3 py-1.5 text-sm text-[#d94848] hover:bg-[#fff1f1]"
                    >
                      删除
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {isModalOpen ? (
        <div className="fixed inset-0 z-30 grid place-items-center bg-[rgba(17,24,39,0.36)] p-6">
          <section className="relative w-full max-w-[560px] rounded-[8px] border border-[#e6e6e3] bg-white p-5 shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="关闭新增套餐弹窗"
              className="absolute right-3 top-3 h-8 w-8 rounded-full border border-[#e6e6e3] text-[#8a8f98] hover:bg-[#f6f6f4]"
            >
              ×
            </button>

            <div className="mb-4">
              <h2 className="mb-1 text-[18px] font-normal text-[#1f2933]">新增套餐</h2>
              <p className="m-0 text-sm text-[#8a8f98]">套餐管理员可新增、修改、删除套餐。</p>
            </div>

            <form className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="text-sm text-[#5c626b]">
                <span>套餐名称</span>
                <input className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3 outline-none focus:border-[#111827]" placeholder="例如：企业增长版" />
              </label>
              <label className="text-sm text-[#5c626b]">
                <span>月费</span>
                <input type="number" className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3 outline-none focus:border-[#111827]" placeholder="999" />
              </label>
              <label className="text-sm text-[#5c626b]">
                <span>知识库数量</span>
                <input type="number" className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3 outline-none focus:border-[#111827]" placeholder="10" />
              </label>
              <label className="text-sm text-[#5c626b]">
                <span>Skill 数量</span>
                <input type="number" className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3 outline-none focus:border-[#111827]" placeholder="20" />
              </label>
              <label className="text-sm text-[#5c626b] sm:col-span-2">
                <span>权益说明</span>
                <input className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3 outline-none focus:border-[#111827]" placeholder="向量额度、账号数量、服务等级等" />
              </label>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="sm:col-span-2 inline-flex min-h-[38px] items-center justify-center rounded-[8px] bg-[#111827] px-4 text-sm font-normal text-white hover:bg-black"
              >
                保存套餐
              </button>
            </form>
          </section>
        </div>
      ) : null}
    </section>
  );
}
