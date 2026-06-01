const userRows = [
  {
    name: "李明",
    email: "expert@winwise.ai",
    role: "专家角色",
    permission: "文档删除、文档上传",
    status: "enabled",
  },
  {
    name: "周岚",
    email: "ops@winwise.ai",
    role: "运维人员",
    permission: "异常数据、性能指标、评测",
    status: "enabled",
  },
  {
    name: "陈洁",
    email: "plan@winwise.ai",
    role: "套餐管理员",
    permission: "新增、修改、删除套餐",
    status: "pending",
  },
];

function statusTag(status: string) {
  if (status === "enabled") {
    return <span className="rounded-full bg-[#eaf7ee] px-2 py-1 text-xs text-[#2f9e44]">启用</span>;
  }
  return <span className="rounded-full bg-[#fff5db] px-2 py-1 text-xs text-[#c27c0e]">待激活</span>;
}

export default function AdminUsersManagePage() {
  return (
    <section className="grid gap-[18px]">
      <header className="border-b border-[#dde2ea] bg-white px-6 py-5">
        <p className="text-xs uppercase tracking-[0.16em] text-[#6b7280]">Admin Console</p>
        <h1 className="mt-1 text-2xl font-semibold text-[#111827]">用户管理</h1>
      </header>

      <section className="rounded-[8px] border border-[#e6e6e3] bg-white p-[18px] shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="mb-1 text-[18px] font-normal text-[#1f2933]">用户列表</h2>
            <p className="m-0 text-sm text-[#8a8f98]">按角色分配后台权限，减少越权操作。</p>
          </div>
          <button
            type="button"
            className="inline-flex min-h-[38px] items-center justify-center rounded-[8px] bg-[#111827] px-4 text-sm font-normal text-white hover:bg-black"
          >
            添加用户
          </button>
        </div>

        <input
          type="text"
          placeholder="搜索用户"
          className="mb-3 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3 text-sm text-[#111827] outline-none focus:border-[#111827]"
        />

        <div className="overflow-auto rounded-[8px] border border-[#e6e6e3]">
          <table className="w-full min-w-[920px] border-collapse bg-white text-left">
            <thead className="bg-[#fafafa]">
              <tr>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">姓名</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">邮箱</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">角色</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">权限摘要</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">状态</th>
                <th className="border-b border-[#e6e6e3] px-3 py-3 text-sm font-normal text-[#626872]">操作</th>
              </tr>
            </thead>
            <tbody>
              {userRows.map((row) => (
                <tr key={row.email}>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#111827]">{row.name}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.email}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.role}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{row.permission}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3">{statusTag(row.status)}</td>
                  <td className="border-b border-[#e6e6e3] px-3 py-3">
                    <button
                      type="button"
                      className="rounded-[8px] border border-[#d6d6d1] bg-white px-3 py-1.5 text-sm text-[#111827] hover:bg-[#f6f6f4]"
                    >
                      编辑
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
