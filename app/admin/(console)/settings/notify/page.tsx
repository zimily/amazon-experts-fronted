export default function SettingsNotifyPage() {
  const rows = ["文档解析失败", "新管理员登录", "存储空间告警", "P95 响应超阈值"];
  return (
    <section className="grid gap-[18px]">
      <header className="border-b border-[#dde2ea] bg-white px-6 py-5"><p className="mb-[6px] text-xs uppercase tracking-[0.16em] text-[#8a8f98]">Admin Console</p><h1 className="mt-1 text-[28px] font-normal text-[#111827]">系统设置 · 通知告警</h1></header>
      <section className="overflow-hidden rounded-[8px] border border-[#e6e6e3] bg-white shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
        <div className="border-b border-[#e6e6e3] px-4 py-3"><h2 className="text-[18px] font-normal text-[#1f2933]">通知与告警</h2><p className="mt-1 text-[13px] text-[#8a8f98]">设置事件通知渠道和触发条件</p></div>
        <form className="grid gap-3 p-4">
          {rows.map((r) => (<label key={r} className="grid grid-cols-[minmax(0,1fr)_auto] items-center rounded-[8px] border border-[#e6e6e3] px-4 py-3 text-sm"><span>{r}</span><input type="checkbox" defaultChecked className="h-4 w-4" /></label>))}
          <div className="grid gap-3 sm:grid-cols-2"><label className="text-sm text-[#5c626b]">通知邮箱<input className="mt-2 h-[42px] rounded-[8px] border border-[#d6d6d1] px-3" defaultValue="admin@winwise.ai" /></label><label className="text-sm text-[#5c626b]">Webhook URL<input className="mt-2 h-[42px] rounded-[8px] border border-[#d6d6d1] px-3" placeholder="https://hook.example.com" /></label></div>
          <button type="button" className="inline-flex min-h-[38px] w-fit items-center justify-center rounded-[8px] bg-[#111827] px-4 text-sm text-white hover:bg-black">保存设置</button>
        </form>
      </section>
    </section>
  );
}


