const skillRows = [
  { name: "广告 ACOS 诊断", type: "运营诊断", calls: 3001, status: "enabled" },
  { name: "专利侵权规避", type: "文档分析", calls: 1582, status: "enabled" },
  { name: "店铺注销流程问答", type: "问答增强", calls: 824, status: "draft" },
  { name: "Listing 卖点提炼", type: "生成策略", calls: 1266, status: "enabled" },
];

function statusTag(status: string) {
  if (status === "enabled") {
    return <span className="rounded-full bg-[#eaf7ee] px-2 py-1 text-xs text-[#2f9e44]">启用</span>;
  }
  return <span className="rounded-full bg-[#fff5db] px-2 py-1 text-xs text-[#c27c0e]">草稿</span>;
}

export default function AdminSkillsManagePage() {
  return (
    <section className="grid gap-[18px]">
      <header className="border-b border-[#dde2ea] bg-white px-6 py-5">
        <p className="text-xs uppercase tracking-[0.16em] text-[#6b7280]">Admin Console</p>
        <h1 className="mt-1 text-2xl font-semibold text-[#111827]">Skill 管理</h1>
      </header>

      <section className="rounded-[8px] border border-[#e6e6e3] bg-white p-[18px] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="mb-1 text-[18px] font-normal text-[#1f2933]">Skill 列表</h2>
            <p className="m-0 text-sm text-[#8a8f98]">支持添加、停用和删除 Skill。</p>
          </div>
          <button
            type="button"
            className="inline-flex min-h-[38px] items-center justify-center rounded-[8px] bg-[#111827] px-4 text-sm font-normal text-white hover:bg-black"
          >
            添加 Skill
          </button>
        </div>

        <input
          type="text"
          placeholder="搜索 Skill"
          className="mb-3 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3 text-sm text-[#111827] outline-none focus:border-[#111827]"
        />

        <div className="overflow-auto rounded-[8px] border border-[#e6e6e3]">
          <table className="w-full min-w-[860px] border-collapse bg-white text-left">
            <thead className="bg-[#fafafa]">
              <tr>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">名称</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">类型</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">调用量</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">状态</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">操作</th>
              </tr>
            </thead>
            <tbody>
              {skillRows.map((row) => (
                <tr key={row.name}>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#111827]">{row.name}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.type}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.calls}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3">{statusTag(row.status)}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3">
                    <button type="button" className="mr-2 rounded-[8px] border border-[#d6d6d1] bg-white px-3 py-1.5 text-sm text-[#111827] hover:bg-[#f6f6f4]">
                      编辑
                    </button>
                    <button type="button" className="mr-2 rounded-[8px] border border-[#d6d6d1] bg-white px-3 py-1.5 text-sm text-[#111827] hover:bg-[#f6f6f4]">
                      {row.status === "enabled" ? "停用" : "启用"}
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
