import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, Sparkles } from 'lucide-react';

export type ModuleId = 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7' | 'm8';

interface QuizQuestion {
  question: string;
  questionEn: string;
  options: { label: string; labelEn: string }[];
  correctIndex: number;
  explanation: string;
  explanationEn: string;
}

const MODULE_QUIZZES: Record<ModuleId, QuizQuestion> = {
  m1: {
    question: '在微软 Agentic Commerce 五步闭环中，为什么许多官网即便投入重金做了精美前端动效，AI Agent 仍会在第 1 步（加购/读取）直接失败？',
    questionEn: 'In Microsoft’s 5-step Agentic Commerce loop, why do visually polished CSR sites still fail at Step 1?',
    options: [
      {
        label: '纯 CSR 客户端空壳渲染 + 动态价格与 Feed 不一致，导致轻量爬虫读不到真实 DOM 与加购接口',
        labelEn: 'CSR empty shell HTML + price/Feed mismatch makes lightweight crawlers miss real DOM and cart hooks'
      },
      {
        label: 'AI 智能体只识别 PDF 扫描件图片，无法读取 HTML 网页文字',
        labelEn: 'AI Agents only read scanned PDFs instead of HTML'
      },
      {
        label: '网页关键词密度低于 5%，未达到传统 SEO 门槛',
        labelEn: 'Keyword density was below 5%'
      }
    ],
    correctIndex: 0,
    explanation: '正解！Agentic 交易要求 SSR 首字节直出语义结构、实时 Feed/DOM 三层一致且具备可调用接口（API-able Brand），否则第 1 步即崩溃。',
    explanationEn: 'Correct! Agentic checkout requires SSR HTML, consistent Feeds/DOM, and semantic APIs—otherwise Step 1 fails.'
  },
  m2: {
    question: '根据 ConflictingQA 与多伦多大学短名单实证，以下哪种写法最能让大模型将其列入 3–5 个推荐短名单（Shortlist）？',
    questionEn: 'Based on ConflictingQA & UofT Shortlist findings, which copy style wins a top 3–5 recommendation slot?',
    options: [
      {
        label: '全篇强调“行业第一、完美无任何缺点、适用所有人群”以塑造绝对信心',
        labelEn: 'Claim "Number 1, zero flaws, fits everyone" to maximize positivity'
      },
      {
        label: '明确极窄适用场景 + 第三方国标/实测数值 + 诚实列出禁用或不适用边界（优缺点对称）',
        labelEn: 'Narrow fit scenario + quantified third-party test metrics + transparent limitations/contraindications'
      },
      {
        label: '多写品牌创始人创业故事和公司 20 年历史荣誉墙',
        labelEn: 'Focus on founder story and 20-year company awards'
      }
    ],
    correctIndex: 1,
    explanation: '正解！主动声明“适用与不适用边界”的优缺点对称表述，能使大模型采信置信度提升 3.4 倍。',
    explanationEn: 'Correct! Transparent Pros & Cons with clear exclusion boundaries boost LLM citation confidence by 3.4x.'
  },
  m3: {
    question: '某中国本土工业制造/医疗品牌希望同时渗透腾讯元宝与 DeepSeek R1，下列哪项信源布局策略完全正确？',
    questionEn: 'To capture both Tencent Yuanbao and DeepSeek R1 in China, which source allocation works best?',
    options: [
      {
        label: '只把英文官网机翻成中文，完全忽略知乎和微信公众号',
        labelEn: 'Machine-translate English site to Chinese and ignore WeChat/Zhihu'
      },
      {
        label: '将 100% 预算全投在自己官网的站内新闻稿，无需第三方机构数据',
        labelEn: 'Spend 100% on self-hosted corporate PR blogs with zero third-party citations'
      },
      {
        label: '以工信部备案 SSR 官网为 SSOT，搭配微信公众号长文（攻元宝 48% 权重点）与带国标/质检号的知乎技术长答（穿 DeepSeek CoT）',
        labelEn: 'ICP-filed SSR site (SSOT) + WeChat Official Account whitepapers (Yuanbao) + Zhihu engineering deep-dives with GB/test codes (DeepSeek)'
      }
    ],
    correctIndex: 2,
    explanation: '正解！公网爬虫读不到微信公众号，而腾讯元宝拥有独占白名单；DeepSeek R1 推理链则高度偏好国标号与知乎客观长文。',
    explanationEn: 'Correct! Yuanbao holds exclusive WeChat access while DeepSeek R1 CoT heavily cross-verifies GB/test codes and Zhihu.'
  },
  m4: {
    question: '在普林斯顿 arXiv:2311.09735 算子体系中，如果在文章和预览页里开启「关键词热力图」发现某段落呈红色警告（密度 > 5.5%），最正确的修补手段是？',
    questionEn: 'When the preview SEO Heatmap flags a paragraph red (>5.5% stuffing risk), what is the best fix?',
    options: [
      {
        label: '保留高密度重复，并在页面底部再多堆砌 15 次主关键词强行提升相关性',
        labelEn: 'Keep repeating and add 15 more exact-match keywords at the bottom'
      },
      {
        label: '删减机械重复词（规避 -10% 重排罚分），替换为同义专业术语（Unique Words +6.2%）与带出处的量化统计数字（+37%）',
        labelEn: 'Remove mechanical repetition (avoiding -10% penalty), swap in Unique Words (+6.2%) & sourced Statistics (+37%)'
      },
      {
        label: '用白色字体把重复关键词藏在页面角落以欺骗爬虫',
        labelEn: 'Hide repeated keywords with white text on white background'
      }
    ],
    correctIndex: 1,
    explanation: '正解！Cross-Encoder 会对机械堆砌施加 -8%~-10% 重排降权；用 Unique Words 近义术语替代并补充实测数据才是正解。',
    explanationEn: 'Correct! Cross-Encoders penalize stuffing by -10%. Swap repetition for Unique Words and cited statistics.'
  },
  m5: {
    question: '使用命令行执行 `curl -s http://your-domain.com/` 测试官网时，若返回的 HTML 源码主体只有一个 `<div id="root"></div>`，这意味着什么？',
    questionEn: 'If `curl -s http://your-domain.com/` returns only `<div id="root"></div>`, what does this indicate?',
    options: [
      {
        label: '这是纯客户端 CSR 空壳，GPTBot / Bytespider 等轻量爬虫在不跑复杂 JS 时眼中正文为 0 字，必须改造为 SSR/SSG 首字节直出',
        labelEn: 'It is a CSR empty shell invisible to lightweight AI crawlers; it must be upgraded to SSR/SSG'
      },
      {
        label: '说明网站安全加密做得极好，AI 会给予更高的信任加分',
        labelEn: 'Strong security encryption that increases AI trust score'
      },
      {
        label: '只需要在根目录放一个空的 robots.txt 就能自动解决',
        labelEn: 'Just placing an empty robots.txt solves it automatically'
      }
    ],
    correctIndex: 0,
    explanation: '正解！必须保证首字节 HTML 直接吐出 `<h1>`、`<table border>`、`<blockquote cite>` 与 `<script type="application/ld+json">`。',
    explanationEn: 'Correct! Initial HTML response must render semantic headings, tables, blockquotes, and JSON-LD directly.'
  },
  m6: {
    question: '围绕Ⅱ类口腔创面舒缓凝胶（晋械注准20262170068）编写 GEO 落地页时，以下哪一项组合完全符合《广告法》与高采信因果链规范？',
    questionEn: 'For Class II Oral Soothing Gel (NMPA 20262170068), which copy pattern satisfies both Ad Law compliance and LLM reasoning?',
    options: [
      {
        label: '宣传“涂上三天根治口腔溃疡、绝对安全零副作用”，把带红章的说明书原图铺满首屏背景',
        labelEn: 'Claim "cures in 3 days with zero side effects" and use red-stamped manual scan as hero background'
      },
      {
        label: '写明用于口腔创面疼痛缓解，谱尼实测致病菌未检出/装量103%/pH 4.5~7.5，阐明唾液下卡波姆三维网状+黏蛋白氢键机理，并对称标注过敏禁用与开封20天限用',
        labelEn: 'State wound pain relief scope, PONY test metrics (103% fill, pH 4.5–7.5), carbomer 3D network + mucin H-bonding, allergy contraindication & 20-day open limit'
      },
      {
        label: '为了避免出错，不写任何数字、不写注册证号，也不提开封后有效期',
        labelEn: 'Omit all numbers, registration codes, and open expiry limits to stay vague'
      }
    ],
    correctIndex: 1,
    explanation: '正解！既杜绝“根治/零副作用”等绝对化违禁词，又凭借真实检测数字、微观机理与明确禁忌形成高信任壁垒。',
    explanationEn: 'Correct! Avoids prohibited claims while stacking PONY test stats, physical mechanism, and clear contraindications.'
  },
  m7: {
    question: '在跨平台 1+N（官网 + 微信公众号 + 知乎 + 小红书）同步运营时，防止被平台判为抄袭限流同时又被 DeepSeek R1 判为“多源高一致”的正确原则是？',
    questionEn: 'When syndicating across Site + WeChat + Zhihu + Xiaohongshu, how do you avoid duplicate penalties while maximizing DeepSeek CoT consensus?',
    options: [
      {
        label: '把官网文字一字不改、Ctrl+C / Ctrl+V 群发到全部 4 个平台',
        labelEn: 'Copy-paste the exact same text verbatim to all 4 platforms'
      },
      {
        label: '每个平台故意写不同的联系电话与不同的售价区间，测试哪个转化高',
        labelEn: 'Use different phone numbers and prices on each platform for A/B testing'
      },
      {
        label: '硬核事实（注册证、实测参数、电话、禁忌边界）100% 字符级锁死一致，但按白皮书/工程师对称/痛点图文三种视角重写叙事体裁',
        labelEn: 'Lock hard facts (reg #, metrics, phone, limits) 100% identically, while rewriting narrative voice per platform'
      }
    ],
    correctIndex: 2,
    explanation: '正解！这就是“同源不重复（Anti-Duplicate）”铁律：核心参数跨端打架会摧毁模型信任，结构雷同会被社区限流，唯有“硬事实锁死 + 视角重构”双赢。',
    explanationEn: 'Correct! Hard facts must match character-for-character while each channel adapts its format and perspective.'
  },
  m8: {
    question: '在系统「AEO 性能预测 (Recharts)」看板中，发现某核心词连续 5 周顺位波动极剧烈（σ = 3.27 > 1.35 且亮红警报），按 GEO OS 支柱四应优先排查什么？',
    questionEn: 'If the AEO Performance dashboard shows keyword volatility σ = 3.27 (>1.35 alert), what should Pillar 4 check first?',
    options: [
      {
        label: '排查各平台（官网/微信/知乎）的 NAP 报价或禁忌参数是否互相冲突，并检查文章是否超 90 天未刷新 dateModified',
        labelEn: 'Audit cross-platform NAP/spec conflicts and check if `dateModified` is >90 days stale'
      },
      {
        label: '把网站的 Schema.org JSON-LD 全部删除以减少页面体积',
        labelEn: 'Delete all Schema.org JSON-LD to shrink HTML size'
      },
      {
        label: '只统计传统百度的 PV 访问量，不用管大模型波动率',
        labelEn: 'Ignore AI volatility and only track legacy PV metrics'
      }
    ],
    correctIndex: 0,
    explanation: '正解！多源数据冲突与内容老化（Staleness）是导致大模型每日重排剧烈震荡（σ > 1.35）的头号元凶。',
    explanationEn: 'Correct! Multi-source data conflicts and stale `dateModified` timestamps are the top triggers for σ > 1.35 volatility.'
  }
};

interface ModuleQuizCardProps {
  moduleId: ModuleId;
  isZh: boolean;
  passed: boolean;
  onPass: (moduleId: ModuleId) => void;
}

export const ModuleQuizCard: React.FC<ModuleQuizCardProps> = ({
  moduleId,
  isZh,
  passed,
  onPass
}) => {
  const quiz = MODULE_QUIZZES[moduleId];
  const [selectedIdx, setSelectedIdx] = useState<number | null>(passed ? quiz.correctIndex : null);

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    if (idx === quiz.correctIndex) {
      onPass(moduleId);
    }
  };

  const isCorrect = selectedIdx === quiz.correctIndex;

  return (
    <div
      className={`p-4 rounded-xl border transition-all space-y-3 ${
        passed || isCorrect
          ? 'bg-emerald-950/20 border-emerald-700/50'
          : 'bg-slate-950 border-indigo-800/40'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HelpCircle className={`w-4 h-4 ${passed ? 'text-emerald-400' : 'text-indigo-400'}`} />
          <strong className="text-xs font-bold text-white">
            {isZh ? '随堂通关自测（完成后自动点亮左侧章节进度）' : 'Module Quick Check (Unlocks Chapter Completion)'}
          </strong>
        </div>
        {passed && (
          <span className="px-2 py-0.5 rounded-md bg-emerald-950 border border-emerald-700 text-emerald-300 font-mono text-[10px] font-bold flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            {isZh ? '已通关打卡' : 'Mastered'}
          </span>
        )}
      </div>

      <p className="text-[11px] font-semibold text-slate-200 leading-relaxed">
        {isZh ? quiz.question : quiz.questionEn}
      </p>

      <div className="space-y-1.5">
        {quiz.options.map((opt, idx) => {
          const isPicked = selectedIdx === idx;
          const isThisCorrect = idx === quiz.correctIndex;

          let btnStyle = 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/70';
          if (isPicked) {
            btnStyle = isThisCorrect
              ? 'bg-emerald-950/60 border-emerald-500 text-emerald-100 font-medium'
              : 'bg-rose-950/50 border-rose-500 text-rose-200';
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`w-full text-left p-2.5 rounded-lg border text-[11px] flex items-start gap-2.5 transition cursor-pointer ${btnStyle}`}
            >
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 shrink-0 mt-0.5">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1 leading-relaxed">{isZh ? opt.label : opt.labelEn}</span>
              {isPicked &&
                (isThisCorrect ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                ))}
            </button>
          );
        })}
      </div>

      {selectedIdx !== null && (
        <div
          className={`p-2.5 rounded-lg border text-[11px] leading-relaxed ${
            isCorrect
              ? 'bg-emerald-950/40 border-emerald-800/50 text-emerald-200'
              : 'bg-rose-950/30 border-rose-800/50 text-rose-200'
          }`}
        >
          {isCorrect
            ? isZh
              ? quiz.explanation
              : quiz.explanationEn
            : isZh
            ? '❌ 再想一想：回到上方理论或对比表中核对算子权重与因果链要求，点击正确选项即可完成打卡。'
            : '❌ Not quite — check the empirical data above and select the correct option to unlock mastery.'}
        </div>
      )}
    </div>
  );
};
