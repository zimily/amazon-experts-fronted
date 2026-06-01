const metricCards = [
  { label: "异常数据", value: "17", note: "需要排查" },
  { label: "P95 响应", value: "1.8s", note: "目标低于 2s" },
  { label: "失败任务", value: "3", note: "近 24 小时" },
  { label: "低分反馈", value: "9", note: "评分低于 3" },
];

const issues = [
  {
    level: "danger",
    title: "2 个文档无分块",
    desc: "patent 知识库存在解析成功但分块为 0 的文档。",
    action: "查看",
  },
  {
    level: "warn",
    title: "5 条问答未命中文档",
    desc: "集中发生在售后政策类问题。",
    action: "定位",
  },
  {
    level: "ok",
    title: "向量同步延迟",
    desc: "当前队列延迟 42 秒，仍在阈值内。",
    action: "详情",
  },
];

const scoreBars = [
  { label: "5 分", value: 72 },
  { label: "4 分", value: 18 },
  { label: "3 分", value: 6 },
  { label: "低分", value: 4 },
];

export default function AdminMetricsPage() {
  return (
    <section className="grid gap-[18px]">
      <header className="border-b border-[#dde2ea] bg-white px-6 py-5">
        <p className="text-xs uppercase tracking-[0.16em] text-[#6b7280]">Admin Console</p>
        <h1 className="mt-1 text-2xl font-semibold text-[#111827]">运维指标</h1>
      </header>

      <div className="grid gap-[14px] sm:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((card) => (
          <article
            key={card.label}
            className="grid min-h-[116px] content-between rounded-[8px] border border-[#e6e6e3] bg-white p-4 shadow-[0_10px_24px_rgba(15,23,42,0.04)]"
          >
            <span className="text-sm text-[#8a8f98]">{card.label}</span>
            <strong className="text-[32px] font-normal leading-none text-[#111827]">{card.value}</strong>
            <small className="text-xs text-[#8a8f98]">{card.note}</small>
          </article>
        ))}
      </div>

      <div className="grid gap-[18px] xl:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
        <section className="rounded-[8px] border border-[#e6e6e3] bg-white p-[18px] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
          <div className="mb-4">
            <h2 className="mb-1 text-[18px] font-normal text-[#1f2933]">数据问题</h2>
            <p className="m-0 text-sm text-[#8a8f98]">运维人员用于定位脏数据、解析失败和同步异常。</p>
          </div>

          <div className="grid gap-3">
            {issues.map((item) => (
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

        <section className="rounded-[8px] border border-[#e6e6e3] bg-white p-[18px] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
          <div className="mb-4">
            <h2 className="mb-1 text-[18px] font-normal text-[#1f2933]">问答评分</h2>
            <p className="m-0 text-sm text-[#8a8f98]">用户对专家系统答复的评分分布。</p>
          </div>

          <div className="grid gap-3">
            {scoreBars.map((row) => (
              <div key={row.label} className="grid grid-cols-[56px_minmax(0,1fr)_40px] items-center gap-2">
                <span className="text-sm text-[#1f2933]">{row.label}</span>
                <div className="h-[10px] overflow-hidden rounded-full bg-[#eeeeeb]">
                  <div className="h-full bg-[#111827]" style={{ width: `${row.value}%` }} />
                </div>
                <strong className="text-right text-sm font-normal text-[#1f2933]">{row.value}%</strong>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
