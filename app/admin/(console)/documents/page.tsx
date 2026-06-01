const docRows = [
  { title: "防跟卖标记.pdf", kb: "expert", parse: "ready", sync: "ok", chunks: 18, updated: "2026/05/29 09:12" },
  { title: "亚马逊最新选品方案.pptx", kb: "expert", parse: "ready", sync: "ok", chunks: 42, updated: "2026/05/29 08:57" },
  { title: "知识产权的辨认、查询与侵权规避.pdf", kb: "patent", parse: "processing", sync: "warn", chunks: 0, updated: "2026/05/29 08:20" },
  { title: "宠物智能产品专利检索报告.pdf", kb: "patent", parse: "failed", sync: "danger", chunks: 0, updated: "2026/05/25 13:09" },
  { title: "注销店铺流程步骤.pdf", kb: "faq", parse: "ready", sync: "ok", chunks: 12, updated: "2026/05/27 16:40" },
];

function syncTag(type: string) {
  if (type === "ok") return <span className="rounded-full bg-[#eaf7ee] px-2 py-1 text-xs text-[#2f9e44]">已同步</span>;
  if (type === "warn") return <span className="rounded-full bg-[#fff5db] px-2 py-1 text-xs text-[#c27c0e]">同步中</span>;
  return <span className="rounded-full bg-[#ffe8e8] px-2 py-1 text-xs text-[#d94848]">失败</span>;
}

export default function AdminDocumentManagePage() {
  return (
    <section className="grid gap-[18px]">
      <header className="border-b border-[#dde2ea] bg-white px-6 py-5">
        <p className="text-xs uppercase tracking-[0.16em] text-[#6b7280]">Admin Console</p>
        <h1 className="mt-1 text-2xl font-semibold text-[#111827]">文档管理</h1>
      </header>

      <section className="rounded-[8px] border border-[#e6e6e3] bg-white p-[18px] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
        <div className="mb-4">
          <h2 className="mb-1 text-[18px] font-normal text-[#1f2933]">文档管理</h2>
          <p className="m-0 text-sm text-[#8a8f98]">查看解析状态、KB 同步状态、分块数量，并支持删除文档。</p>
        </div>

        <div className="mb-3 grid gap-2 sm:grid-cols-[180px_minmax(0,1fr)]">
          <select className="h-[42px] w-full rounded-[8px] border border-[#d6d6d1] bg-[#fafafa] px-3 text-sm text-[#111827] outline-none focus:border-[#111827]">
            <option value="">全部知识库</option>
            <option value="expert">expert</option>
            <option value="patent">patent</option>
            <option value="faq">faq</option>
          </select>
          <input
            type="text"
            placeholder="搜索文档标题"
            className="h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3 text-sm text-[#111827] outline-none focus:border-[#111827]"
          />
        </div>

        <div className="max-h-[520px] overflow-auto rounded-[8px] border border-[#e6e6e3]">
          <table className="w-full min-w-[980px] border-collapse bg-white text-left">
            <thead className="bg-[#fafafa]">
              <tr>
                <th className="sticky top-0 z-[1] border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">标题</th>
                <th className="sticky top-0 z-[1] border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">知识库</th>
                <th className="sticky top-0 z-[1] border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">解析</th>
                <th className="sticky top-0 z-[1] border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">KB 状态</th>
                <th className="sticky top-0 z-[1] border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">分块</th>
                <th className="sticky top-0 z-[1] border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">更新时间</th>
                <th className="sticky top-0 z-[1] border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">操作</th>
              </tr>
            </thead>
            <tbody>
              {docRows.map((row) => (
                <tr key={row.title}>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#111827]">{row.title}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.kb}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.parse}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3">{syncTag(row.sync)}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.chunks}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.updated}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3">
                    <button type="button" className="mr-2 rounded-[8px] border border-[#d6d6d1] bg-white px-3 py-1.5 text-sm text-[#111827] hover:bg-[#f6f6f4]">
                      查看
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
    </section>
  );
}
