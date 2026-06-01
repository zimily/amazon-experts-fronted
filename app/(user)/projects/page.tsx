"use client";

import { useMemo, useState } from "react";

type TabKey = "all" | "owned" | "shared";
type ProjectOwner = "owned" | "shared";

type Project = {
  id: string;
  name: string;
  updated: string;
  owner: ProjectOwner;
  pinned?: boolean;
  chats: string[];
};

const initialProjects: Project[] = [
  {
    id: "olivia",
    name: "olivia",
    updated: "今天",
    owner: "owned",
    pinned: true,
    chats: ["封面插图设计要求", "GEO 新手入门指南", "MemoLabs 宣传内容策划", "短视频宣传策划"],
  },
  {
    id: "cathy",
    name: "cathy",
    updated: "今天",
    owner: "owned",
    chats: ["站内广告预算诊断", "转化率提升待办"],
  },
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#9b938b]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 rounded-[8px] border border-[#e5dfd6] p-[7px] text-[#5f5a54]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7h7l2 2h9v10H3z" />
    </svg>
  );
}

export default function ProjectsPage() {
  const [tab, setTab] = useState<TabKey>("all");
  const [query, setQuery] = useState("");
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [expandedId, setExpandedId] = useState<string>("");

  const visibleProjects = useMemo(() => {
    if (tab === "shared") return [];
    const byTab = tab === "owned" ? projects.filter((item) => item.owner === "owned") : projects;
    const keyword = query.trim().toLowerCase();
    if (!keyword) return byTab;
    return byTab.filter((item) => item.name.toLowerCase().includes(keyword));
  }, [projects, query, tab]);

  const createProject = () => {
    const nextNum = projects.length + 1;
    const next: Project = {
      id: `project-${Date.now()}`,
      name: `新项目 ${nextNum}`,
      updated: "今天",
      owner: "owned",
      chats: ["新建对话 1"],
    };
    setProjects((prev) => [...prev, next]);
    setTab("all");
    setQuery("");
    setExpandedId(next.id);
  };

  return (
    <section className="mx-auto mt-[46px] w-full max-w-[770px] text-[#1f1b1d]" aria-label="Projects">
      <header className="mb-[44px] flex items-center justify-between">
        <h2 className="m-0 text-[30px] font-semibold">项目</h2>
        <div className="flex gap-3">
          <label className="flex h-[38px] w-[240px] items-center gap-2 rounded-[19px] border border-[#e3ded7] px-[13px]">
            <SearchIcon />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索项目"
              className="min-w-0 flex-1 border-0 bg-transparent text-[14px] outline-none placeholder:text-[#9b938b]"
            />
          </label>
          <button
            type="button"
            onClick={createProject}
            className="h-[38px] rounded-[19px] bg-[#111] px-[18px] text-[14px] font-semibold text-white hover:bg-[#000]"
          >
            新建
          </button>
        </div>
      </header>

      <div className="mb-[36px] flex gap-[18px]">
        {[
          { key: "all", label: "全部" },
          { key: "owned", label: "由你创建" },
          { key: "shared", label: "与你共享" },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key as TabKey)}
            className={`h-[38px] rounded-[19px] px-[17px] text-[14px] ${
              tab === item.key ? "bg-[#f0eeeb] text-[#1f1b1d] shadow-[inset_0_0_0_1px_#e0dbd4]" : "bg-transparent text-[#5e5851]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "shared" ? (
        <div className="mt-[72px] grid place-items-center text-center">
          <span className="grid h-[56px] w-[56px] place-items-center rounded-[16px] bg-[#e9e7e4]">
            <svg viewBox="0 0 24 24" className="h-[30px] w-[30px] text-[#5f5a54]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 7h7l2 2h9v10H3z" />
            </svg>
          </span>
          <h3 className="mb-2 mt-[18px] text-[17px] font-normal">没有匹配的项目</h3>
          <p className="m-0 text-[14px] text-[#6f6860]">试试其他搜索词或标签页。</p>
        </div>
      ) : (
        <div>
          <div className="mb-3 grid grid-cols-[1fr_180px_44px] items-center text-[13px] text-[#5e5851]">
            <span>名称</span>
            <span>修改时间</span>
            <span />
          </div>

          {visibleProjects.map((project) => {
            const isExpanded = expandedId === project.id;
            return (
              <article key={project.id} className="border-b border-[#f0ede8]">
                <div className="grid min-h-[64px] grid-cols-[1fr_180px_44px] items-center hover:bg-[#fbfaf8]">
                  <button
                    type="button"
                    onClick={() => setExpandedId((prev) => (prev === project.id ? "" : project.id))}
                    className="inline-flex items-center gap-[14px] bg-transparent text-left text-[15px] text-[#1f1b1d]"
                  >
                    <FolderIcon />
                    <span>{project.name}</span>
                    {project.pinned ? <span className="text-[13px] text-[#8c8782]">•</span> : null}
                  </button>
                  <span className="text-[14px] text-[#5e5851]">{project.updated}</span>
                  <button type="button" className="h-9 w-9 rounded-[8px] bg-transparent text-[#8c8782] hover:bg-[#f0eeeb]" aria-label="更多项目操作">
                    ...
                  </button>
                </div>

                {isExpanded ? (
                  <div className="grid gap-[2px] pb-3 pl-[46px]">
                    {project.chats.map((chat) => (
                      <button
                        key={chat}
                        type="button"
                        className="h-[30px] overflow-hidden bg-transparent text-left text-[14px] text-[#3a352f] text-ellipsis whitespace-nowrap hover:text-[#1f1b1d]"
                      >
                        {chat}
                      </button>
                    ))}
                  </div>
                ) : null}
              </article>
            );
          })}

          {visibleProjects.length === 0 ? (
            <p className="py-8 text-center text-[14px] text-[#6f6860]">没有匹配的项目</p>
          ) : null}
        </div>
      )}
    </section>
  );
}
