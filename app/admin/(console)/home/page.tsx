export default function AdminHomePage() {
  return (
    <section className="grid gap-[18px]">
      <header className="border-b border-[#dde2ea] bg-white px-6 py-5">
        <p className="text-xs uppercase tracking-[0.16em] text-[#6b7280]">Admin Console</p>
        <h1 className="mt-1 text-2xl font-semibold text-[#111827]">控制台</h1>
      </header>

      <div className="grid gap-[14px] sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["知识库", "8", "6 个生效中"],
          ["文档", "156", "12 个今日新增"],
          ["Skill", "14", "3 个需要更新"],
          ["平均评分", "4.62", "近 7 天问答"],
        ].map(([title, value, desc]) => (
          <article
            key={title}
            className="grid min-h-[116px] content-between rounded-[8px] border border-[#e6e6e3] bg-white p-4 shadow-[0_10px_24px_rgba(15,23,42,0.04)]"
          >
            <span className="text-sm text-[#8a8f98]">{title}</span>
            <strong className="text-[32px] font-normal leading-none text-[#111827]">{value}</strong>
            <small className="text-xs text-[#8a8f98]">{desc}</small>
          </article>
        ))}
      </div>

      <div className="grid gap-[18px]">
        <section className="rounded-[8px] border border-[#e6e6e3] bg-white p-[18px] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
          <div className="mb-4 flex items-center justify-between gap-[14px]">
            <div>
              <h2 className="mb-1 text-[18px] font-normal text-[#1f2933]">待处理事项</h2>
              <p className="m-0 text-sm text-[#8a8f98]">把需要管理员关注的风险聚合到首页。</p>
            </div>
          </div>

          <div className="grid gap-3">
            {[
              {
                level: "danger",
                title: "知识产权材料解析失败",
                desc: "页面结构异常，建议重新上传清晰版本。",
                action: "处理",
              },
              {
                level: "warn",
                title: "问答评分低于 3 分",
                desc: "售后专家库昨日出现 7 条低分反馈。",
                action: "查看",
              },
              {
                level: "ok",
                title: "套餐变更待审核",
                desc: "企业版新增向量额度和 Skill 数量限制。",
                action: "审核",
              },
            ].map((item) => (
              <article key={item.title} className="grid grid-cols-[10px_minmax(0,1fr)_auto] items-center gap-3 rounded-[8px] border border-[#e6e6e3] p-3">
                <span
                  className={`h-[9px] w-[9px] rounded-full ${
                    item.level === "danger" ? "bg-[#d94848]" : item.level === "warn" ? "bg-[#c27c0e]" : "bg-[#2f9e44]"
                  }`}
                />
                <div>
                  <strong className="block text-sm font-normal text-[#111827]">{item.title}</strong>
                  <p className="mt-1 text-[13px] text-[#8a8f98]">{item.desc}</p>
                </div>
                <button
                  type="button"
                  className="inline-flex min-h-[38px] items-center justify-center rounded-[8px] border border-[#d6d6d1] bg-white px-[14px] text-sm font-normal text-[#111827] hover:bg-[#f6f6f4]"
                >
                  {item.action}
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
