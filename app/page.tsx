const examples = [
  { title: '亚马逊广告 ACOS 异常升高怎么办?', tag: '运营分析', count: '3001' },
  { title: '如何重构标题与五点描述提升转化?', tag: '生成方案', count: '2686' },
  { title: 'FBA 库存积压如何制定清仓节奏?', tag: '生成报告', count: '2557' },
  { title: '如何从竞品差评中提炼产品卖点?', tag: '生成策略', count: '6482' },
];

function PlusIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function ChatIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />
    </svg>
  );
}

function BulbIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18h6M10 22h4M8.2 14.5A7 7 0 1 1 15.8 14.5c-.6.5-1 1.1-1.2 1.8H9.4c-.2-.7-.6-1.3-1.2-1.8Z" />
    </svg>
  );
}

function CubeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m12 12 8-4.5M12 12 4 7.5M12 12v9" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[980px]">
      <header className="mb-14 mt-10 text-center">
        <div className="inline-flex items-center gap-3">
          <span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-[#232f3e] text-[17px] font-extrabold text-white">W</span>
          <h2 className="text-[30px] font-bold text-[#1f1b1d]">WinWise 让运营更简单</h2>
        </div>
        <p className="mt-3 text-[16px] text-[#a4a9b3]">使用快速模式开始对话，帮你搞定广告、选品与增长</p>
      </header>

      <section className="mx-auto mb-4 w-full max-w-[780px] rounded-[18px] border border-[#dfe3eb] bg-white shadow-[0_16px_36px_rgba(30,40,60,0.08)]">
        <div className="px-[18px] pt-5">
          <div className="border-b border-[#ececec] pb-4 text-[16px] text-[#b0b5bf]">让 WinWise 分析一次亚马逊运营方案</div>
        </div>

        <div className="flex items-center justify-between px-3 pb-3 pt-2 text-[#252b35]">
          <div className="flex items-center gap-2">
            <button className="rounded-md p-2 hover:bg-[#f0f3f8]"><PlusIcon /></button>
            <button className="rounded-md p-2 hover:bg-[#f0f3f8]"><ChatIcon /></button>
          </div>

          <div className="flex items-center gap-2">
            <button className="rounded-md p-2 hover:bg-[#f0f3f8]"><BulbIcon /></button>
            <button className="rounded-md p-2 hover:bg-[#f0f3f8]"><CubeIcon /></button>
            <button className="grid h-9 w-9 place-items-center rounded-full bg-[#ff9900] text-white hover:bg-[#e18400]">↑</button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[980px]">
        <div className="mb-[14px] flex items-center justify-between">
          <h3 className="text-[15px] font-extrabold text-[#1f1b1d]">精选示例</h3>
          <button className="text-[13px] text-[#706a63] hover:text-[#4e4a46]">探索更多</button>
        </div>

        <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2 xl:grid-cols-4">
          {examples.map((item) => (
            <article key={item.title} className="rounded-[10px] border border-[#eee7dd] bg-white shadow-[0_6px_18px_rgba(31,27,29,0.05)]">
              <h4 className="line-clamp-2 min-h-[42px] px-3 pb-[7px] pt-[14px] text-[14px] font-medium leading-[1.5] text-[#1f1b1d]">
                {item.title}
              </h4>
              <p className="px-3 pb-3 text-[12px] text-[#9b938b]">
                {item.tag} · {item.count}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
