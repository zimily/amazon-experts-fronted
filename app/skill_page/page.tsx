export default function SkillPage() {
  const installedSkills = [
    {
      title: 'WinWise 文档',
      description: 'WinWise 在线文档平台，创建、编辑、管理多种类型文档。',
      badge: 'W',
    },
  ];

  const recommendedSkills = [
    { title: 'Self-Improving Agent', description: '捕获经验教训、错误和纠正，以实现持续改进。适用于运营复盘与流程优化。', meta: '675k · 3.9k', badge: 'S' },
    { title: 'Summarize', description: '总结 URL 或文件，支持网页、PDF、图片、音频与运营资料。', meta: '491k · 906', badge: 'S' },
    { title: 'Find Skills', description: '当用户询问如何做某事时，帮助发现并安装智能体技能。', meta: '458k · 1.3k', badge: 'F' },
    { title: 'Github', description: '使用 gh CLI 与 GitHub 交互，管理 issue、PR、CI 运行及代码协作。', meta: '307k · 624', badge: 'G' },
    { title: 'Self-Improving + Proactive Agent', description: '自我反思、自我批评、自我学习与自组织记忆，提升长期任务表现。', meta: '294k · 1.2k', badge: 'S', selected: true },
    { title: 'Agent Browser', description: '快速无头浏览器自动化，支持页面导航、点击和信息提取。', meta: '275k · 793', badge: 'A' },
  ];

  return (
    <div className="mx-auto w-full max-w-[920px]">
      <header className="flex items-start justify-between gap-6 pb-8 pt-2">
        <div>
          <h1 className="mb-2 text-[22px] font-bold text-[#1d232c]">技能</h1>
          <p className="text-[14px] text-[#707783]">赋予 WinWise 更强大的能力</p>
        </div>
        <div className="flex gap-3">
          <label className="flex h-[38px] w-[220px] items-center gap-2 rounded-[6px] border border-[#d8dde7] bg-white px-[10px] text-[13px] text-[#252b35]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m21 21-4.3-4.3m2.3-5.2a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z" />
            </svg>
            <input className="w-full border-0 outline-none" placeholder="搜索技能" />
          </label>
          <button className="inline-flex h-[38px] items-center gap-2 rounded-full border border-[#d8dde7] bg-white px-[18px] text-[14px] text-[#252b35]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
            添加技能
          </button>
        </div>
      </header>

      <section className="border-b border-[#eceff4] pb-6">
        <div className="mb-7 flex items-center gap-2 text-[14px] text-[#39404b]">
          <span>已安装</span>
          <b className="grid h-[18px] w-[18px] place-items-center rounded-full bg-[#f1f3f6] text-[11px] text-[#7a818d]">1</b>
          <button className="ml-auto text-[#606775]">...</button>
        </div>

        <article className="grid w-[360px] grid-cols-[36px_1fr] gap-3">
          <span className="grid h-[34px] w-[34px] place-items-center rounded-[9px] bg-[#232f3e] font-bold text-white">{installedSkills[0].badge}</span>
          <div>
            <h2 className="mb-1 text-[15px] font-bold text-[#242a34]">{installedSkills[0].title}</h2>
            <p className="text-[13px] leading-[1.55] text-[#6f7682]">{installedSkills[0].description}</p>
          </div>
        </article>
      </section>

      <section className="pt-4">
        <h2 className="mb-5 text-[15px] font-semibold text-[#39404b]">推荐</h2>
        <div className="grid grid-cols-1 gap-x-[58px] gap-y-[30px] md:grid-cols-2">
          {recommendedSkills.map((skill) => (
            <article
              key={skill.title}
              className={`relative grid grid-cols-[36px_1fr] gap-3 rounded-[10px] ${skill.selected ? 'bg-[#f4f5f7] p-4' : 'p-0'}`}
            >
              <span className="grid h-[34px] w-[34px] place-items-center rounded-[9px] bg-[#232f3e] font-bold text-white">{skill.badge}</span>
              <div>
                <h3 className="mb-1 text-[15px] font-bold text-[#242a34]">{skill.title}</h3>
                <p className="text-[13px] leading-[1.55] text-[#6f7682]">{skill.description}</p>
                <small className="mt-2 block text-[12px] text-[#87909d]">{skill.meta}</small>
              </div>
              {skill.selected ? (
                <button className="absolute bottom-4 right-4 grid h-[34px] w-[34px] place-items-center rounded-full border border-[#dfe3eb] bg-white text-[22px] text-[#606775]">
                  +
                </button>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
