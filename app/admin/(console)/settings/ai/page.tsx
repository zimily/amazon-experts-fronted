export default function SettingsAiPage() {
  return (
    <section className="grid gap-[18px]">
      <header className="border-b border-[#dde2ea] bg-white px-6 py-5">
        <p className="mb-[6px] text-xs uppercase tracking-[0.16em] text-[#8a8f98]">Admin Console</p>
        <h1 className="mt-1 text-[28px] font-normal text-[#111827]">系统设置 · AI 模型</h1>
      </header>

      <section className="overflow-hidden rounded-[8px] border border-[#e6e6e3] bg-white shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
        <div className="border-b border-[#e6e6e3] px-4 py-3">
          <h2 className="text-[18px] font-normal text-[#1f2933]">AI 模型配置</h2>
          <p className="mt-1 text-[13px] text-[#8a8f98]">配置底层语言模型及接口参数</p>
        </div>

        <form className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="text-sm text-[#5c626b]">模型提供商<select className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3"><option>Anthropic Claude</option><option>OpenAI</option></select></label>
          <label className="text-sm text-[#5c626b]">模型版本<select className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3"><option>claude-sonnet</option><option>gpt-4.1</option></select></label>
          <label className="text-sm text-[#5c626b]">最大回复 Token<input type="number" defaultValue={2000} className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3" /></label>
          <label className="text-sm text-[#5c626b]">Temperature<input type="number" step="0.1" defaultValue={0.7} className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3" /></label>
          <label className="text-sm text-[#5c626b]">超时(秒)<input type="number" defaultValue={30} className="mt-2 h-[42px] w-full rounded-[8px] border border-[#d6d6d1] px-3" /></label>
          <label className="text-sm text-[#5c626b] sm:col-span-2 lg:col-span-3">System Prompt<textarea className="mt-2 min-h-[96px] w-full rounded-[8px] border border-[#d6d6d1] px-3 py-2" placeholder="输入全局 system prompt" /></label>
          <button type="button" className="inline-flex min-h-[38px] w-fit items-center justify-center rounded-[8px] bg-[#111827] px-4 text-sm text-white hover:bg-black">保存配置</button>
        </form>
      </section>
    </section>
  );
}


