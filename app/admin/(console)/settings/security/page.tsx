export default function SettingsSecurityPage() {
  return (
    <section className="grid gap-[18px]">
      <header className="border-b border-[#dde2ea] bg-white px-6 py-5"><p className="mb-[6px] text-xs uppercase tracking-[0.16em] text-[#8a8f98]">Admin Console</p><h1 className="mt-1 text-[28px] font-normal text-[#111827]">系统设置 · 安全访问</h1></header>
      <section className="overflow-hidden rounded-[8px] border border-[#e6e6e3] bg-white shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
        <div className="border-b border-[#e6e6e3] px-4 py-3"><h2 className="text-[18px] font-normal text-[#1f2933]">安全与访问控制</h2><p className="mt-1 text-[13px] text-[#8a8f98]">登录限制、会话策略和 IP 白名单</p></div>
        <form className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="text-sm text-[#5c626b]">失败锁定次数<input type="number" defaultValue={5} className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3" /></label>
          <label className="text-sm text-[#5c626b]">锁定时长(分钟)<input type="number" defaultValue={15} className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3" /></label>
          <label className="text-sm text-[#5c626b]">会话超时(分钟)<input type="number" defaultValue={30} className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3" /></label>
          <label className="text-sm text-[#5c626b] sm:col-span-2 lg:col-span-3">IP 白名单<textarea className="mt-2 min-h-[96px] w-full rounded-[8px] border border-[#d6d6d1] px-3 py-2" defaultValue={"192.168.1.0/24\n10.0.0.1"} /></label>
          <button type="button" className="inline-flex min-h-[38px] w-fit items-center justify-center rounded-[8px] bg-[#111827] px-4 text-sm text-white hover:bg-black">保存安全设置</button>
        </form>
      </section>
    </section>
  );
}


