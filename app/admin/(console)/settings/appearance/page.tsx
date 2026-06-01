export default function SettingsAppearancePage() {
  return (
    <section className="grid gap-[18px]">
      <header className="border-b border-[#dde2ea] bg-white px-6 py-5"><p className="mb-[6px] text-xs uppercase tracking-[0.16em] text-[#8a8f98]">Admin Console</p><h1 className="mt-1 text-[28px] font-normal text-[#111827]">系统设置 · 外观语言</h1></header>
      <section className="overflow-hidden rounded-[8px] border border-[#e6e6e3] bg-white shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
        <div className="border-b border-[#e6e6e3] px-4 py-3"><h2 className="text-[18px] font-normal text-[#1f2933]">外观与语言</h2><p className="mt-1 text-[13px] text-[#8a8f98]">系统展示名称、语言及界面偏好</p></div>
        <form className="grid gap-3 p-4 sm:grid-cols-2">
          <label className="text-sm text-[#5c626b]">系统名称<input defaultValue="WinWise 专家系统" className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3" /></label>
          <label className="text-sm text-[#5c626b]">系统语言<select className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3"><option>简体中文</option><option>English</option></select></label>
          <label className="text-sm text-[#5c626b]">时区<select className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3"><option>Asia/Shanghai</option><option>UTC</option></select></label>
          <label className="text-sm text-[#5c626b]">日期格式<select className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3"><option>YYYY/MM/DD</option><option>YYYY-MM-DD</option></select></label>
          <button type="button" className="inline-flex min-h-[38px] w-fit items-center justify-center rounded-[8px] bg-[#111827] px-4 text-sm text-white hover:bg-black">保存</button>
        </form>
      </section>
    </section>
  );
}


