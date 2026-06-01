'use client';

import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';

type InlinePart = {
  text: string;
  bold?: boolean;
};

type ParagraphBlock = {
  type: 'p';
  parts: InlinePart[];
};

type HeadingBlock = {
  type: 'h2' | 'h3';
  text: string;
};

type ListBlock = {
  type: 'ul';
  items: InlinePart[][];
};

type Block = ParagraphBlock | HeadingBlock | ListBlock;

type ChatMessage =
  | {
      role: 'user';
      text: string;
    }
  | {
      role: 'assistant';
      blocks: Block[];
      sourceCount: number;
    };

type Conversation = {
  title: string;
  mode: string;
  question: string;
  tags: string[];
  messages: ChatMessage[];
};

const conversationOrder = ['ads', 'inventory', 'listing', 'reviews', 'weekly'] as const;
const conversationIdSet = new Set<string>(conversationOrder);
type ConversationId = (typeof conversationOrder)[number];

const fallbackAssistant: ChatMessage = {
  role: 'assistant',
  sourceCount: 10,
  blocks: [
    {
      type: 'p',
      parts: [
        { text: '先把问题拆成 ' },
        { text: '目标、风险、机会、下一步', bold: true },
        { text: ' 四层，会更容易落地。WinWise 会优先给出可以直接执行的建议。' },
      ],
    },
    {
      type: 'h2',
      text: '建议处理方式',
    },
    {
      type: 'ul',
      items: [
        [{ text: '先确认核心指标，例如转化率、利润率、库存周转或广告 ACOS。' }],
        [{ text: '再找出影响指标的 2-3 个关键变量。' }],
        [{ text: '最后用小步测试验证，不要一次性改太多因素。' }],
      ],
    },
  ],
};

const conversations: Record<ConversationId, Conversation> = {
  ads: {
    title: '亚马逊广告投放诊断',
    mode: '快速模式',
    question: '我的亚马逊广告最近 ACOS 持续升高，点击量还可以，但转化下滑。请帮我判断可能原因，并给出一套马上能执行的优化方案。',
    tags: ['止损', '分层', '放量'],
    messages: [
      {
        role: 'user',
        text: '我的亚马逊广告最近 ACOS 持续升高，点击量还可以，但转化下滑。请帮我判断可能原因，并给出一套马上能执行的优化方案。',
      },
      {
        role: 'assistant',
        sourceCount: 10,
        blocks: [
          {
            type: 'p',
            parts: [
              { text: '这条广告问题的核心信息是：' },
              { text: '流量还在，但购买意图和承接效率变弱', bold: true },
              { text: '。先不要只看 ACOS 本身，要拆成关键词质量、Listing 承接、竞价结构和预算节奏四个层面。' },
            ],
          },
          {
            type: 'p',
            parts: [{ text: '建议先按“止损、分层、放量”的顺序处理。下面给出一套适合亚马逊广告账户的快速诊断方案。' }],
          },
          {
            type: 'h2',
            text: '方案一：先做 72 小时止损检查',
          },
          {
            type: 'h3',
            text: '检查重点：',
          },
          {
            type: 'ul',
            items: [
              [{ text: '高花费无订单词：筛选过去 7-14 天花费超过目标 CPA 1.5 倍、但没有订单的搜索词，优先否定或降价。' }],
              [{ text: '低转化 ASIN 定向：如果商品页点击多但转化低，说明竞品页价格、评价或卖点更强，需要暂停或单独降价测试。' }],
              [{ text: '预算消耗时间：如果上午就花完预算，晚上高转化时段拿不到曝光，先降低大词竞价，把预算留给转化词。' }],
            ],
          },
          {
            type: 'h2',
            text: '方案二：重新拆分广告结构',
          },
          {
            type: 'p',
            parts: [
              { text: '建议拆成三组：' },
              { text: '精准盈利组、探索拓词组、防守品牌组', bold: true },
              { text: '。盈利组只放已经验证转化的词；探索组控制预算上限；品牌组保护品牌词和核心 ASIN。' },
            ],
          },
          {
            type: 'h2',
            text: '方案三：检查 Listing 承接能力',
          },
          {
            type: 'p',
            parts: [{ text: '如果点击不少但转化变差，广告只是把问题放大了。请重点检查价格、Coupon、评价数量、首图清晰度、五点描述是否覆盖核心购买顾虑。' }],
          },
        ],
      },
    ],
  },
  inventory: {
    title: 'FBA 库存周转优化建议',
    mode: '专家模式',
    question: 'FBA 库存周转变慢，有几款 SKU 库存积压。请给我一个清理库存和避免断货的方案。',
    tags: ['清仓', '补货', '周转'],
    messages: [
      {
        role: 'user',
        text: 'FBA 库存周转变慢，有几款 SKU 库存积压。请给我一个清理库存和避免断货的方案。',
      },
      {
        role: 'assistant',
        sourceCount: 8,
        blocks: [
          {
            type: 'p',
            parts: [
              { text: '库存问题要同时看两个目标：' },
              { text: '降低仓储成本', bold: true },
              { text: '，以及' },
              { text: '保住高动销 SKU 的不断货', bold: true },
              { text: '。建议按 SKU 分层处理。' },
            ],
          },
          {
            type: 'h2',
            text: '库存分层策略',
          },
          {
            type: 'ul',
            items: [
              [{ text: 'A 类：30 天销量稳定且利润健康，保持 45-60 天安全库存。' }],
              [{ text: 'B 类：销量波动但仍有转化，配合 Coupon 和广告再测试 14 天。' }],
              [{ text: 'C 类：超过 90 天周转慢，优先做清仓、捆绑或移除。' }],
            ],
          },
        ],
      },
    ],
  },
  listing: {
    title: 'Listing 标题关键词重构',
    mode: '快速模式',
    question: '请帮我重构一个更适合亚马逊搜索和转化的 Listing 标题结构。',
    tags: ['标题', '关键词', '卖点'],
    messages: [
      {
        role: 'user',
        text: '请帮我重构一个更适合亚马逊搜索和转化的 Listing 标题结构。',
      },
      {
        role: 'assistant',
        sourceCount: 7,
        blocks: [
          {
            type: 'p',
            parts: [
              { text: '标题建议遵循：' },
              { text: '核心关键词 + 核心卖点 + 适用场景 + 规格属性', bold: true },
              { text: '。不要堆词，要让买家一眼理解产品是什么、解决什么问题。' },
            ],
          },
          {
            type: 'h2',
            text: '推荐结构',
          },
          {
            type: 'p',
            parts: [{ text: 'Brand + Primary Keyword + Main Benefit + Material/Size/Compatibility + Use Case' }],
          },
        ],
      },
    ],
  },
  reviews: {
    title: '竞品评论痛点整理',
    mode: '专家模式',
    question: '整理竞品差评里的主要痛点，并转化成我们的产品优化方向。',
    tags: ['评论', '痛点', '优化'],
    messages: [
      {
        role: 'user',
        text: '整理竞品差评里的主要痛点，并转化成我们的产品优化方向。',
      },
      {
        role: 'assistant',
        sourceCount: 6,
        blocks: [
          {
            type: 'p',
            parts: [{ text: '竞品差评最有价值的是重复出现的购买落差。建议把评论按质量、尺寸、使用门槛、售后和包装五类归因。' }],
          },
          {
            type: 'h2',
            text: '可转化方向',
          },
          {
            type: 'ul',
            items: [
              [{ text: '把高频抱怨改成主图卖点，例如“安装更快”“尺寸更准”。' }],
              [{ text: '把误解点写进五点描述，减少不匹配订单。' }],
              [{ text: '把竞品未解决的问题做成 QA 和视频演示。' }],
            ],
          },
        ],
      },
    ],
  },
  weekly: {
    title: '产品运营一周计划整理',
    mode: '快速模式',
    question: '帮我整理下周亚马逊产品运营计划，重点包含广告、Listing、库存和复盘。',
    tags: ['计划', '复盘', '执行'],
    messages: [
      {
        role: 'user',
        text: '帮我整理下周亚马逊产品运营计划，重点包含广告、Listing、库存和复盘。',
      },
      {
        role: 'assistant',
        sourceCount: 5,
        blocks: [
          {
            type: 'p',
            parts: [{ text: '下周计划可以按工作日拆成四条主线：广告控效、Listing 转化、库存安全和数据复盘。' }],
          },
          {
            type: 'h2',
            text: '一周安排',
          },
          {
            type: 'ul',
            items: [
              [{ text: '周一：拉取广告搜索词报告，处理高花费低转化词。' }],
              [{ text: '周二：优化主图、标题和五点描述中的核心卖点。' }],
              [{ text: '周三：检查 FBA 可售天数和补货节点。' }],
              [{ text: '周五：汇总利润、ACOS、CVR，确定下周预算。' }],
            ],
          },
        ],
      },
    ],
  },
};

function BulbIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18h6M10 22h4M8.2 14.5A7 7 0 1 1 15.8 14.5c-.6.5-1 1.1-1.2 1.8H9.4c-.2-.7-.6-1.3-1.2-1.8Z" />
    </svg>
  );
}

function GlobeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  );
}

function renderInline(parts: InlinePart[]) {
  return (
    <>
      {parts.map((part, index) =>
        part.bold ? <strong key={index}>{part.text}</strong> : <span key={index}>{part.text}</span>,
      )}
    </>
  );
}

function RenderBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === 'p') {
          return <p key={index}>{renderInline(block.parts)}</p>;
        }

        if (block.type === 'h2') {
          return <h2 key={index}>{block.text}</h2>;
        }

        if (block.type === 'h3') {
          return <h3 key={index}>{block.text}</h3>;
        }

        if (block.type === 'ul') {
          return (
            <ul key={index}>
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }

        return null;
      })}
    </>
  );
}

function SourceBadge({ count }: { count: number }) {
  return (
    <div className="read-summary">
      <span>已阅读 {count} 个网页</span>
      <span className="source-dot">A</span>
      <span className="source-dot dark">C</span>
      <span className="source-dot blue">W</span>
    </div>
  );
}

function SourcePill({ count }: { count: number }) {
  return (
    <div className="source-pill">
      <span className="source-dot">A</span>
      <span className="source-dot dark">C</span>
      <span className="source-dot blue">W</span>
      <span>{count} 个网页</span>
    </div>
  );
}

function AssistantActions() {
  return (
    <div className="answer-actions" aria-label="回答操作">
      <button type="button" title="复制">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 8h11v11H8zM5 16H4a1 1 0 0 1-1-1V5a2 2 0 0 1 2-2h10a1 1 0 0 1 1 1v1" />
        </svg>
      </button>
      <button type="button" title="重写">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v6h-6" />
        </svg>
      </button>
      <button type="button" title="分享">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18 8a3 3 0 1 0-2.8-4M6 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm12-2a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM8.6 15.4l6.8-4.8M8.7 18.5l6.6 2.9" />
        </svg>
      </button>
    </div>
  );
}


export default function DialoguePage() {
  const searchParams = useSearchParams();
  const chat = searchParams.get('chat') ?? 'ads';
  const activeId = (conversationIdSet.has(chat) ? chat : 'ads') as ConversationId;
  const [extraMessages, setExtraMessages] = useState<ChatMessage[]>([]);
  const [prompt, setPrompt] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const current = conversations[activeId];
  const chatMessages = [...current.messages, ...extraMessages];

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = '0px';
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [prompt]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = prompt.trim();
    if (!text) return;

    setExtraMessages((prev) => [
      ...prev,
      { role: 'user', text },
      {
        role: 'assistant',
        sourceCount: fallbackAssistant.role === 'assistant' ? fallbackAssistant.sourceCount : 10,
        blocks: fallbackAssistant.role === 'assistant' ? fallbackAssistant.blocks : [],
      },
    ]);
    setPrompt('');
  };

  return (
    <div className="dialogue-page flex h-full w-full flex-col">
      <div className="dialogue-body flex min-h-0 flex-1 flex-col">
        <section className="dialogue-messages messages" aria-live="polite">
          {chatMessages.map((message, index) => {
            if (message.role === 'user') {
              return (
                <article key={`${message.role}-${index}`} className="message user">
                  <div className="message-bubble user-bubble">{message.text}</div>
                </article>
              );
            }

            return (
              <article key={`${message.role}-${index}`} className="message assistant">
                <div className="message-bubble assistant-bubble">
                  <SourceBadge count={message.sourceCount} />
                  <div className="assistant-content">
                    <RenderBlocks blocks={message.blocks} />
                  </div>
                  <SourcePill count={message.sourceCount} />
                  <AssistantActions />
                </div>
              </article>
            );
          })}
        </section>

        <div className="dialogue-footer">
          <form className="composer" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="promptInput">
              向 WinWise 发送消息
            </label>
            <textarea
              ref={textareaRef}
              id="promptInput"
              rows={1}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="让 WinWise 分析一次亚马逊运营方案"
            />
            <div className="composer-footer">
              <div className="composer-actions">
                <button className="pill" type="button">
                  <BulbIcon className="h-[16px] w-[16px]" />
                  深度思考
                </button>
                <button className="pill" type="button">
                  <GlobeIcon className="h-[16px] w-[16px]" />
                  智能搜索
                </button>
              </div>
              <button className="send-btn" type="submit" aria-label="发送">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
              </button>
            </div>
          </form>
          <p className="ai-note">内容由 AI 生成，请仔细甄别</p>
        </div>

      </div>
    </div>
  );
}
