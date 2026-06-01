const knowledgeRows = [
  { name: "expert", scope: "official", docs: 50, status: "active", updated: "2026/05/22 16:14" },
  { name: "patent", scope: "team", docs: 72, status: "active", updated: "2026/05/29 08:43" },
  { name: "faq", scope: "private", docs: 34, status: "maintain", updated: "2026/05/28 19:02" },
  { name: "after_sales", scope: "team", docs: 0, status: "pending", updated: "2026/05/29 11:36" },
  { name: "ops_runbook", scope: "official", docs: 8, status: "maintain", updated: "2026/05/29 10:58" },
  { name: "pricing_policy", scope: "private", docs: 0, status: "pending", updated: "2026/05/29 11:21" },
];

function statusTag(status: string) {
  if (status === "active") {
    return <span className="rounded-full bg-[#eaf7ee] px-2 py-1 text-xs text-[#2f9e44]">生效中</span>;
  }
  if (status === "maintain") {
    return <span className="rounded-full bg-[#fff5db] px-2 py-1 text-xs text-[#c27c0e]">维护中</span>;
  }
  return <span className="rounded-full bg-[#eef0f4] px-2 py-1 text-xs text-[#626872]">待启用</span>;
}

export default function AdminKnowledgePage() {
  return (
    <section className="grid gap-[18px]">
      <header className="border-b border-[#dde2ea] bg-white px-6 py-5">
        <p className="text-xs uppercase tracking-[0.16em] text-[#6b7280]">Admin Console</p>
        <h1 className="mt-1 text-2xl font-semibold text-[#111827]">知识库管理</h1>
      </header>

      <section className="rounded-[8px] border border-[#e6e6e3] bg-white p-[18px] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="mb-1 text-[18px] font-normal text-[#1f2933]">知识库列表</h2>
            <p className="m-0 text-sm text-[#8a8f98]">支持删除、停用、上传文档和查看同步状态。</p>
          </div>
          <button
            type="button"
            className="inline-flex min-h-[38px] items-center justify-center rounded-[8px] bg-[#111827] px-4 text-sm font-normal text-white hover:bg-black"
          >
            添加知识库
          </button>
        </div>

        <input
          type="text"
          placeholder="搜索知识库"
          className="mb-3 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3 text-sm text-[#111827] outline-none focus:border-[#111827]"
        />

        <div className="overflow-auto rounded-[8px] border border-[#e6e6e3]">
          <table className="w-full min-w-[900px] border-collapse bg-white text-left">
            <thead className="bg-[#fafafa]">
              <tr>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">名称</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">范围</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">文档数</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">状态</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">更新时间</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">操作</th>
              </tr>
            </thead>
            <tbody>
              {knowledgeRows.map((row) => (
                <tr key={row.name}>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#111827]">{row.name}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.scope}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.docs}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3">{statusTag(row.status)}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.updated}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3">
                    <button type="button" className="mr-2 rounded-[8px] border border-[#d6d6d1] bg-white px-3 py-1.5 text-sm text-[#111827] hover:bg-[#f6f6f4]">
                      上传文档
                    </button>
                    <button type="button" className="mr-2 rounded-[8px] border border-[#d6d6d1] bg-white px-3 py-1.5 text-sm text-[#111827] hover:bg-[#f6f6f4]">
                      {row.status === "active" ? "停用" : "启用"}
                    </button>
                    {(row.status === "maintain" || row.status === "pending") && (
                      <button
                        type="button"
                        className="rounded-[8px] border border-[rgba(217,72,72,0.24)] bg-white px-3 py-1.5 text-sm text-[#d94848] hover:bg-[#fff1f1]"
                      >
                        删除
                      </button>
                    )}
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
