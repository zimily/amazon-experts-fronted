const rows = [
  ["上传「知识库文档」", "上传", "超级管理员", "192.168.1.14", "10 分钟前"],
  ["修改 AI 模型配置", "修改", "超级管理员", "192.168.1.14", "1 小时前"],
  ["删除「旧套餐」", "删除", "运营管理员", "10.0.0.12", "昨天"],
];

export default function SettingsLogsPage() {
  return (
    <section className="grid gap-[18px]">
      <header className="border-b border-[#dde2ea] bg-white px-6 py-5"><p className="mb-[6px] text-xs uppercase tracking-[0.16em] text-[#8a8f98]">Admin Console</p><h1 className="mt-1 text-[28px] font-normal text-[#111827]">系统设置 · 操作日志</h1></header>
      <section className="overflow-hidden rounded-[8px] border border-[#e6e6e3] bg-white shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
        <div className="border-b border-[#e6e6e3] px-4 py-3"><h2 className="text-[18px] font-normal text-[#1f2933]">操作日志</h2><p className="mt-1 text-[13px] text-[#8a8f98]">查看系统内所有管理员操作记录</p></div>
        <div className="grid gap-2 border-b border-[#e6e6e3] p-4 sm:grid-cols-[120px_minmax(0,1fr)]"><select className="h-[42px] rounded-[8px] border border-[#d6d6d1] px-3"><option>全部类型</option><option>上传</option><option>修改</option><option>删除</option><option>登录</option></select><input className="h-[42px] rounded-[8px] border border-[#d6d6d1] px-3" placeholder="搜索操作内容..." /></div>
        <div className="overflow-auto">
          <table className="w-full min-w-[860px] border-collapse bg-white">
            <thead className="bg-[#fafafa]">
              <tr>
                <th className="px-3 py-3 text-left text-sm font-normal text-[#626872]">操作内容</th>
                <th className="px-3 py-3 text-left text-sm font-normal text-[#626872]">类型</th>
                <th className="px-3 py-3 text-left text-sm font-normal text-[#626872]">操作人</th>
                <th className="px-3 py-3 text-left text-sm font-normal text-[#626872]">IP</th>
                <th className="px-3 py-3 text-left text-sm font-normal text-[#626872]">时间</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]}>
                  {r.map((c) => (
                    <td key={c} className="border-t border-[#e6e6e3] px-3 py-3 text-sm text-[#1f2933]">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}


