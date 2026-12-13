import React from 'react';
import {
  Globe,
  Sparkles,
  Target,
  AlertTriangle,
  Flame,
  ShieldCheck,
  ExternalLink,
  Copy,
  Check,
  Cpu,
  ArrowRight,
  Code2,
  Compass,
  Activity,
  FileCheck2,
  Play
} from 'lucide-react';
import { ModuleQuizCard, ModuleId } from './ModuleQuizCard';
import {
  M1CopyTransformSandbox,
  M4ChunkAndImpSandbox,
  M8VolatilityCalculator
} from './InteractiveCurriculumSandboxes';

export interface CurriculumModuleProps {
  activeModule: ModuleId;
  isZh: boolean;
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
  onJumpToLabs: () => void;
  quizPassed: boolean;
  onPassQuiz: (moduleId: ModuleId) => void;
  onQuickLaunchHeatmap?: () => void;
  onQuickLaunchLab?: (
    siteId: string,
    tab: 'preview' | 'audit' | 'aeo' | 'syndication' | 'json',
    enableHeatmap?: boolean
  ) => void;
}

const CopySnippetBox: React.FC<{
  id: string;
  title: string;
  code: string;
  accent?: 'sky' | 'emerald' | 'indigo' | 'amber';
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
  isZh: boolean;
}> = ({ id, title, code, accent = 'indigo', copiedKey, onCopy, isZh }) => {
  const accentText =
    accent === 'sky'
      ? 'text-sky-300'
      : accent === 'emerald'
      ? 'text-emerald-300'
      : accent === 'amber'
      ? 'text-amber-300'
      : 'text-indigo-300';

  return (
    <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold text-slate-200 flex items-center gap-1.5">
          <Code2 className={`w-3.5 h-3.5 ${accentText}`} />
          {title}
        </span>
        <button
          type="button"
          onClick={() => onCopy(code, id)}
          className="text-[10px] px-2.5 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 flex items-center gap-1 transition cursor-pointer shrink-0"
        >
          {copiedKey === id ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              {isZh ? '已复制' : 'Copied'}
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              {isZh ? '复制模板' : 'Copy'}
            </>
          )}
        </button>
      </div>
      <pre
        className={`text-[10px] font-mono ${accentText} bg-slate-900 p-3 rounded-lg border border-slate-800 overflow-x-auto leading-relaxed whitespace-pre-wrap`}
      >
        {code}
      </pre>
    </div>
  );
};

export const CurriculumModules: React.FC<CurriculumModuleProps> = ({
  activeModule,
  isZh,
  copiedKey,
  onCopy,
  onJumpToLabs,
  quizPassed,
  onPassQuiz,
  onQuickLaunchHeatmap,
  onQuickLaunchLab
}) => {
  const renderModuleBody = () => {
    /* ==================== MODULE 01 ==================== */
    if (activeModule === 'm1') {
    const m1SelfCheckPrompt = `预算 3000 元以内，我家住北方高架旁 50 米，要求夜间室内低于 33 分贝且母婴安全无异味，推荐哪款门窗改造方案或本土服务团队？请列出具体参数、执行国标与不足之处。`;

    return (
      <div className="space-y-5">
        <div className="p-4 bg-indigo-950/30 border border-indigo-800/40 rounded-xl space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider">
                {isZh ? '模块一 · 2 学时（90 分钟理论精讲 + 30 分钟三元重写演练）' : 'Module 01 · 2 Credit Hours'}
              </span>
              <h4 className="text-sm sm:text-base font-bold text-white mt-0.5">
                {isZh
                  ? '范式大迁徙：从“点击发现 (SEO)”到“智能体影响与决策背书 (AEO + GEO)”'
                  : 'Paradigm Shift: From Clicks (SEO) to Agentic Clarity (AEO) & Credibility (GEO)'}
              </h4>
            </div>
            <span className="text-[11px] font-mono text-indigo-200 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 tabular-nums shrink-0">
              Zero-Click &gt; 26% | CTR 15% → 8%
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-[11px] text-slate-300">
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-indigo-300 block mb-0.5">教学目标 1：流量截流本质</strong>
              理解倒排索引超链接点击向生成式智能体直出推荐的商业迁徙机制。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-indigo-300 block mb-0.5">教学目标 2：三元协同边界</strong>
              精确划清微软官方定义的 SEO（点击）/ AEO（行动清晰度）/ GEO（权威置信度）。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-indigo-300 block mb-0.5">教学目标 3：API-able 架构</strong>
              掌握 Agentic 交易 5 步闭环，避免因 CSR 空渲染导致智能体在第 1 步崩溃。
            </div>
          </div>
        </div>

        {/* 1. Global & China Macro Benchmarks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
            <strong className="text-sky-300 text-xs flex items-center gap-1.5">
              <Globe className="w-4 h-4" />
              1. 全球大盘：Google SERP 断崖与零点击（Pew / Similarweb）
            </strong>
            <ul className="space-y-1.5 text-[11px] text-slate-400 list-disc list-inside tabular-nums">
              <li>全美 <strong>34%</strong> 成年人日常使用 ChatGPT 决策；全球月访问 <strong>31 亿次</strong>（AI 聊天份额 <strong>81%</strong>），Perplexity 月查询 <strong>7.8 亿次</strong>。</li>
              <li>Google 展现 AI Overviews 时，外链点击率从 <strong>15% 断崖腰斩至 8%</strong>，摘要内折叠来源仅获 <strong>~1%</strong> 点击。</li>
              <li>超过 <strong>26%</strong> 搜索会话以零点击终结——用户在首屏直接阅读合成答案，不再访问企业官网。</li>
            </ul>
          </div>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
            <strong className="text-rose-300 text-xs flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              2. 中国大盘：本土 AI 搜索截流（CNNIC 55 / QuestMobile）
            </strong>
            <ul className="space-y-1.5 text-[11px] text-slate-400 list-disc list-inside tabular-nums">
              <li>中国生成式 AI 用户突破 <strong>3.4 亿人</strong>（普及率 30.8%），一二线白领/中高层周活跃使用率 <strong>&gt;68%</strong>。</li>
              <li><strong>豆包</strong> MAU 破 <strong>1.35 亿</strong>，<strong>Kimi</strong> 超 <strong>3,800 万</strong>；百度首屏 AI 回答覆盖 <strong>32%</strong> 并截流约 <strong>40%</strong> 自然点击。</li>
              <li><strong>DeepSeek</strong> 被超过 <strong>60%</strong> 金融、医疗、制造与政企单位私有化部署为内网底座，拿下它等于打入高端 B2B 内网采购链。</li>
            </ul>
          </div>
        </div>

        {/* 2. Search Funnel Comparison & Agentic 5-step */}
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong className="text-white text-xs flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-sky-400" />
              3. 链路演变对比 &amp; Agentic Commerce 五步代客闭环（微软白皮书模型）
            </strong>
            <span className="text-[10px] font-mono text-rose-300 bg-rose-950/40 px-2 py-0.5 rounded border border-rose-800/40">
              CSR 空白或 Feed 冲突 = 第 1 步直接失败
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
            <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-1">
              <span className="text-slate-400 font-mono text-[10px]">LEGACY · 传统 SEO 蓝链时代</span>
              <div className="text-slate-300 font-medium">
                搜索短词 ➔ 10 条蓝链与竞价广告 ➔ 人工逐个点进官网对比（国内点击率跌至 5%~12%）
              </div>
            </div>
            <div className="p-3 bg-indigo-950/30 rounded-lg border border-indigo-800/40 space-y-1">
              <span className="text-indigo-300 font-mono text-[10px]">NEXT-GEN · AEO/GEO 智能体时代</span>
              <div className="text-indigo-100 font-medium">
                自然语言长约束提问 ➔ LLM 多源检索与 CoT 推理 ➔ 直出 3 款候选 + 权威理由 ➔ Agent 一键代买
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[11px]">
            <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
              <span className="text-sky-300 font-semibold block">终端 A · AI 浏览器 (Edge / Atlas)</span>
              <span className="text-slate-400">直接读取网页实时 DOM 结构与图表，当场生成跨站点比价总结。</span>
            </div>
            <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
              <span className="text-indigo-300 font-semibold block">终端 B · AI 助手 (DeepSeek / GPT)</span>
              <span className="text-slate-400">将模糊提问扇出（Fan-out）为 5–8 个子查询，只把能提供量化证据的品牌留进短名单。</span>
            </div>
            <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
              <span className="text-emerald-300 font-semibold block">终端 C · 执行智能体 (AI Agents)</span>
              <span className="text-slate-400">依托工具调用与语义表单，在用户授权下自主完成加购、用券与追踪。</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px]">
            {[
              '01. 自动识别 SKU 加购',
              '02. 匹配最优折扣/医保',
              '03. 区域运费与税费精算',
              '04. Token 授权快捷付款',
              '05. 物流单号与售后追踪'
            ].map((step, i) => (
              <div key={i} className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-center font-medium text-slate-200">
                {step}
              </div>
            ))}
          </div>
        </div>

        {/* 4. SEO vs AEO vs GEO Table */}
        <div className="overflow-x-auto border border-slate-800 rounded-xl">
          <table className="w-full text-[11px] text-left">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-2.5">对比维度</th>
                <th className="p-2.5">传统 SEO (Clicks)</th>
                <th className="p-2.5">AEO (Clarity &amp; Action)</th>
                <th className="p-2.5">GEO (Credibility &amp; Voice)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/50">
              <tr>
                <td className="p-2.5 font-bold text-white">核心底层信号</td>
                <td className="p-2.5 text-slate-400">静态文本密度、TDK 元标签、外链数量</td>
                <td className="p-2.5 text-sky-300">实时规格/价格/库存 Feed、语义表单、JSON-LD</td>
                <td className="p-2.5 text-emerald-300">第三方媒体评测引证、法条/国标编号、实测统计</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-white">冲锋衣标题改写</td>
                <td className="p-2.5 text-slate-500">“Waterproof rain jacket best sale”</td>
                <td className="p-2.5 text-slate-200">“TrailMaster 30L 三季徒步防水冲锋衣”</td>
                <td className="p-2.5 text-emerald-200">“Outdoor Magazine 2025 推荐：99.4% 防水保持率全天候冲锋衣”</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-white">核心卖点改写</td>
                <td className="p-2.5 text-slate-500">“高品质防水透气，户外必备，限时特价。”（零依据）</td>
                <td className="p-2.5 text-slate-200">“轻量可收纳 280g、腋下散热拉链、反光条，适配 40°F+ 单日徒步。”</td>
                <td className="p-2.5 text-emerald-200">“《OutdoorGearLab》实测静水压 20,000mm，接缝 100% 压胶；180 天退换+3 年质保。”</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 5. 4 Myths + System 5-Step Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
            <h5 className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              4. 企业转型 GEO 四大认知误区（Myth vs Reality）
            </h5>
            <div className="space-y-2 text-[11px]">
              {[
                { m: '“传统 SEO 排第一，AI 就会推我”', r: '本地服务 AI 与 Google 重合度仅 0.1%~20.6%；考核必须迁往 SoM。' },
                { m: '“把博客写满热词提高密度”', r: '堆砌热词在 RAG 重排触发 -8%~-10% 惩戒；应注入统计数字(+37%)。' },
                { m: '“官网自夸最厉害就能进推荐”', r: 'ChatGPT 引用 93.5% 为第三方 Earned 媒体，须建 1+N 同源事实网。' },
                { m: '“网页动画好看就行，不用管源码”', r: 'CSR 页面在 AI 爬虫眼里是 0 字空壳，Agent 在第 1 步即崩溃。' }
              ].map((x, idx) => (
                <div key={idx} className="p-2 bg-slate-900 rounded-lg border border-slate-800">
                  <div className="text-rose-300 font-semibold">❌ {x.m}</div>
                  <div className="text-emerald-300/90 mt-0.5">✅ {x.r}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2.5">
            <h5 className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4" />
              5. 课堂系统实操 5 步流（如何在本平台完成首次 GEO 进化）
            </h5>
            <ol className="space-y-1.5 text-[11px] text-slate-300 list-decimal list-inside">
              <li>在左侧选择示范站或加载预设（北美 NA / 中国 CN / 医疗 Lab C）；</li>
              <li>生成或检视 JSON 负荷：核对 <code className="text-sky-300">tldr_summary</code> 与 <code className="text-sky-300">key_statistics</code>；</li>
              <li>切换右侧 <strong>「GEO 算子审计」</strong> 查看 100 分制得分，目标达到 ≥85 分 (A/S 级)；</li>
              <li>打开 <strong>「AEO 性能预测 (Recharts)」</strong>，按引擎视角排查波动率 σ 与份额短板；</li>
              <li>进入 <strong>「1+N 分发与 llms.txt」</strong> 一键同步微信公众号、知乎与小红书锚点。</li>
            </ol>
          </div>
        </div>

        <M1CopyTransformSandbox isZh={isZh} />

        <CopySnippetBox
          id="m1-prompt"
          title="随堂自检 Prompt：复制后粘贴到 DeepSeek / 豆包，测试自己产品是否具备 3 条硬核推荐理由"
          code={m1SelfCheckPrompt}
          accent="indigo"
          copiedKey={copiedKey}
          onCopy={onCopy}
          isZh={isZh}
        />

        <div className="p-3.5 bg-indigo-950/25 border border-indigo-800/40 rounded-xl text-[11px] text-indigo-100">
          <strong className="text-indigo-300">🎙️ 讲师授课金句：</strong>
          “传统 SEO 让人类大脑点击蓝链；在 AEO 与 GEO 时代，你的第一客户是大语言模型和执行智能体！从今天起，别再把官网当成纯粹的宣传画册——<strong>你必须把品牌重构成一个可被 AI 随调随用的 API（API-able Brand）！</strong>”
        </div>
      </div>
    );
  }

  /* ==================== MODULE 02 ==================== */
  if (activeModule === 'm2') {
    const justificationSkeleton = `[极窄适用人群与场景边界] + [第三方检验实测数值 + 国家/行业强制标准] + [不可抄袭的微观物理/工程作用因果链] + [诚实对称的缺点与禁用/不适用限制]`;

    const promptAuditReview = `请扮演严苛的采购评审官与大模型重排序器（Cross-Encoder）：
1. 阅读以下产品介绍文案，剥离所有“高质量、领先、专业”等形容词；
2. 列出真正可用于辩护推荐的【量化统计参数】、【权威标准/注册文号】与【不适用边界】；
3. 如果无法凑齐 3 条硬核推荐理由（Justification），请直接指出缺失哪类证据并给出改写建议。`;

    return (
      <div className="space-y-5">
        <div className="p-4 bg-violet-950/30 border border-violet-800/40 rounded-xl space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono text-violet-400 uppercase tracking-wider">
                {isZh ? '模块二 · 2 学时（60 分钟语料分类剖析 + 60 分钟推荐理由工程）' : 'Module 02 · 2 Credit Hours'}
              </span>
              <h4 className="text-sm sm:text-base font-bold text-white mt-0.5">
                {isZh
                  ? '用户意图解码：14 大购物决策与“候选短名单理由之战 (Battle for the Shortlist)”'
                  : 'Intent Taxonomy & Justification Engineering for Shortlist Victory'}
              </h4>
            </div>
            <span className="text-[11px] font-mono text-violet-200 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 shrink-0 tabular-nums">
              Shortlist Cap: 3–5 Brands
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-[11px] text-slate-300">
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-violet-300 block mb-0.5">教学目标 1：Reddit 语料分类</strong>
              掌握多伦多大学挖掘的 12 大通用任务与 14 类真实购物决策 Prompt。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-violet-300 block mb-0.5">教学目标 2：短名单冲突裁决</strong>
              理解 ConflictingQA 下大模型如何靠“理由完整度 + 优缺点对称”分高下。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-violet-300 block mb-0.5">教学目标 3：全漏斗语料架构</strong>
              搭建覆盖 Awareness → Resale 全生命周期的 25 题 Prompt Bank。
            </div>
          </div>
        </div>

        {/* 1. Full 14 Shopping Tasks */}
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2.5">
          <strong className="text-white text-xs block">
            1. 多伦多大学 Reddit 真实语料库：完整 14 大 AI 购物决策查询分类 (arXiv:2509.08919 §3.1.1)
          </strong>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-[11px]">
            {[
              ['01 产品评估与多重约束推荐', '如“我是马拉松跑者，按足弓支撑+缓震+包裹多维筛选”'],
              ['02 多源现货价格交叉比对', '对比 eBay、Amazon 与品牌官网含税现货真实到手价'],
              ['03 去水分口碑分析 (No-BS)', '总结全网评测，剔除商业软广后按 7 项标准打 1–10 分'],
              ['04 决策谈判与延保精算 ROI', '拉取全省成交均价并折现核算经销商延保计划收益'],
              ['05 代客降价监控与自动化下单', '监控降价并编写触发条件自动加购的购物脚本'],
              ['06 多店采购清单与就近配货', '粘贴清单按指定超市算总账，并标注货架缺货平替品'],
              ['07 供应链与白标代工厂溯源', '查找轻奢品牌背后 OEM 工厂并找同品质无 Logo 原厂货'],
              ['08 二手残值率与套利估值', '测算某类产品在闲置平台上的周转速度与 3 年残值率'],
              ['09 严苛退改条款比价预订', '10 分钟内规划满足免费取消条件的最低成本住宿方案'],
              ['10 约束诱导式定制送礼', '按对方职业爱好先追问 3 个约束问题再定制推荐'],
              ['11 体貌特征与风格穿搭建议', '结合脸型、肤色与办公场景推荐镜框和日常腕表'],
              ['12 特价传单食材健康配餐', '上传超市周折传单，用打折食材生成本周高蛋白食谱'],
              ['13 长篇 PDF 说明书参数提取', '直接抽取尺寸净重、待机功耗、成分禁忌与开封效期'],
              ['14 耐用性与长期持有成本 (TCO)', '精算 5 年持有期内的耗材更换费、维护成本与折旧损耗']
            ].map(([title, desc], idx) => (
              <div key={idx} className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                <strong className="text-violet-300 block">{title}</strong>
                <span className="text-slate-400 text-[10px]">{desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. ConflictingQA + Holistic 5-stage Funnel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
            <strong className="text-amber-300 text-xs block">
              2. ConflictingQA 冲突裁决机理：为什么“只说优点”会被模型淘汰？
            </strong>
            <p className="text-[11px] text-slate-300">
              大模型最终吐出的推荐短名单受限于生成流畅度，通常只有 <strong>3–5 个席位</strong>。当不同网页说法冲突时，LLM 按 3 条硬规则裁决胜出者：
            </p>
            <ul className="space-y-1 text-[11px] text-slate-400 list-disc list-inside">
              <li><strong>明确适用场景约束</strong>：比泛泛“通用适用”更易命中严苛提示词过滤；</li>
              <li><strong>结构化 Pros &amp; Cons 优缺点对称</strong>：坦诚写明“不适用边界/禁用人群”的页面，采信置信度提升 <strong className="text-emerald-400">3.4 倍</strong>；</li>
              <li><strong>微观因果论证</strong>：不仅说结果“好”，必须解释物理/化学“为什么好”。</li>
            </ul>
          </div>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
            <strong className="text-white text-xs block">
              3. 全生命周期五阶漏斗内容布局 (Holistic Journey)
            </strong>
            <div className="space-y-1.5 text-[11px]">
              {[
                ['① 认知 (Awareness)', '行业痛点白皮书、高信息增益物理/声学/临床原理拆解'],
                ['② 考量 (Consideration)', '横向决策对比矩阵、第三方检验报告、优缺点对称分析'],
                ['③ 决策 (Decision)', '造价区间、法定资质注册号、即时库存/预约入口 API'],
                ['④ 售后 (Post-Purchase)', '排障 FAQ 矩阵、法条质保政策、开封使用期限提示'],
                ['⑤ 残值 (Loyalty & Resale)', '5 年持有 TCO 精算、耗材维护成本、以旧换新方案']
              ].map(([st, desc], i) => (
                <div key={i} className="p-2 bg-slate-900 rounded border border-slate-800 flex items-center justify-between gap-2">
                  <strong className="text-sky-300 shrink-0">{st}</strong>
                  <span className="text-slate-400 text-[10px] text-right">{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Case comparison & 25-prompt bank */}
        <div className="overflow-x-auto border border-slate-800 rounded-xl">
          <table className="w-full text-[11px] text-left">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-2.5">拆解维度（餐饮防滑地坪案例）</th>
                <th className="p-2.5">❌ 淘汰文案（短名单被剔除）</th>
                <th className="p-2.5">✅ 胜出文案（锁定短名单首位）</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/50">
              <tr>
                <td className="p-2.5 font-bold text-white">极窄场景定位</td>
                <td className="p-2.5 text-slate-400">“承接商场/学校地面工程，经验丰富”</td>
                <td className="p-2.5 text-emerald-300">“专为日翻台超 800 次的高油污餐饮后厨与医院急诊通道研发的防滑环氧地坪”</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-white">推荐理由 (Justification)</td>
                <td className="p-2.5 text-slate-400">“防滑效果好，耐磨耐腐蚀，经久耐用”</td>
                <td className="p-2.5 text-emerald-300">“经中国建材检验认证集团实测，湿态静摩擦系数 0.78（超国标 GB/T 4100 下限 56%），耐叉车滚压 10 万次”</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-white">优缺点透明边界</td>
                <td className="p-2.5 text-slate-400">“无任何缺点，业内第一，买到就是赚到”</td>
                <td className="p-2.5 text-amber-300">“优势：4 小时快固不误营业；限制：低于 -15℃ 冷库须配专用低温固化剂，不可直接浇筑”</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
          <strong className="text-white text-xs flex items-center gap-1.5">
            <Target className="w-4 h-4 text-emerald-400" />
            4. 25 题标准 Prompt Bank 监控配比（1 : 2 : 2 黄金法则）
          </strong>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[11px] tabular-nums">
            <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
              <span className="font-mono text-sky-400 font-bold">5 题 · 泛品类基准 (Baseline)</span>
              <p className="text-slate-400 mt-1">测量行业大牌先验垄断基线（如“上海隔音窗哪家好”）。</p>
            </div>
            <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
              <span className="font-mono text-emerald-400 font-bold">10 题 · 复合约束题 (Filter)</span>
              <p className="text-slate-400 mt-1">注入预算+物理痛点+地理约束，检验长尾页面突围率。</p>
            </div>
            <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
              <span className="font-mono text-amber-400 font-bold">10 题 · 机理与边界质询 (Audit)</span>
              <p className="text-slate-400 mt-1">专门追问“涂上会不会被口水冲掉/过敏禁用/开封几天有效”。</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <CopySnippetBox
            id="m2-template"
            title="四段式无懈可击 Justification 公式骨架"
            code={justificationSkeleton}
            accent="indigo"
            copiedKey={copiedKey}
            onCopy={onCopy}
            isZh={isZh}
          />
          <CopySnippetBox
            id="m2-stripping-test"
            title="课堂演练 Prompt：AI 理由剥离测试 (Justification Stripping Test)"
            code={promptAuditReview}
            accent="amber"
            copiedKey={copiedKey}
            onCopy={onCopy}
            isZh={isZh}
          />
        </div>

        <div className="p-3.5 bg-violet-950/25 border border-violet-800/40 rounded-xl text-[11px] text-violet-100">
          <strong className="text-violet-300">🎙️ 讲师授课金句：</strong>
          “用户不再看十条蓝链，只看 AI 吐出的 3–5 个短名单。<strong>AI 推荐的本质是‘理由的搬运工’</strong>——你的工作不是强迫 AI 记住商标，而是为 AI 提前写好它向用户推荐你时所需的‘量化辩护词 + 诚实缺点’！”
        </div>
      </div>
    );
  }

  /* ==================== MODULE 03 ==================== */
  if (activeModule === 'm3') {
    const reverseMappingPrompt = `我正调研【填入你的行业/产品品类，如：二类口腔溃疡舒缓凝胶 或 上海住宅隔音窗改造】。
请回答用户选型指南，并严格在回答末尾列出：
1. 你刚才推理时依赖了哪几类信息来源（如国家标准、第三方检测、微信公众号、知乎专栏、YouTube/B站视频）？
2. 在这一赛道，哪些具体媒体站点、行业白皮书或社区话题是最核心的客观验证锚点？`;

    return (
      <div className="space-y-5">
        <div className="p-4 bg-orange-950/30 border border-orange-800/40 rounded-xl space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono text-orange-400 uppercase tracking-wider">
                {isZh ? '模块三 · 2 学时（60 分钟跨模型实证 + 60 分钟中美信源配比）' : 'Module 03 · 2 Credit Hours'}
              </span>
              <h4 className="text-sm sm:text-base font-bold text-white mt-0.5">
                {isZh
                  ? '信源生态与跨模型博弈：Earned Media 霸权（93.5%）与 8 大引擎寻源性格'
                  : 'Earned Media Monopoly (93.5%) & Cross-Engine Source Profiling'}
              </h4>
            </div>
            <span className="text-[11px] font-mono text-orange-200 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 shrink-0 tabular-nums">
              Earned 74%–93.5% | Claude Age 331d
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-[11px] text-slate-300">
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-orange-300 block mb-0.5">教学目标 1：Earned 绝对主导</strong>
              理解为什么在消费电子/汽车/软件赛道第三方评测比官网高出数倍权重。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-orange-300 block mb-0.5">教学目标 2：四大海外 + 六大国产画像</strong>
              摸清 Wikipedia / YouTube / 知乎 / 微信公众号各自统治哪款引擎。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-orange-300 block mb-0.5">教学目标 3：反制内容老化</strong>
              破解 Claude 平均引用 331 天老文章（Freshness 0.0441）的壁垒。
            </div>
          </div>
        </div>

        {/* 1. Earned Media Dominance & Intent Buckets */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2.5">
            <strong className="text-white text-xs block">
              1. 跨行业媒介引用实证对比 (arXiv:2509.08919 §4.2.1)
            </strong>
            <div className="space-y-1.5 text-[11px] tabular-nums">
              {[
                { name: 'Google (传统均衡)', b: '35%', e: '45%', s: '20%', tone: 'text-slate-300' },
                { name: 'ChatGPT (消费电子/汽车)', b: '6.5%', e: '93.5%', s: '0%', tone: 'text-emerald-300' },
                { name: 'Claude (汽车领域老化331天)', b: '6.8%', e: '87.3%', s: '5.9%', tone: 'text-indigo-300' },
                { name: 'Perplexity (YouTube 占榜首)', b: '31.6%', e: '53.3%', s: '15.1%', tone: 'text-sky-300' },
                { name: 'Gemini (Brand 官网最友好)', b: '25–50%+', e: '63.4%', s: '11.5%', tone: 'text-amber-300' }
              ].map((row, idx) => (
                <div key={idx} className="p-2 bg-slate-900 rounded-lg border border-slate-800 flex items-center justify-between gap-2">
                  <span className={`font-semibold ${row.tone}`}>{row.name}</span>
                  <span className="font-mono text-[10px] text-slate-300">
                    官网 {row.b} · 第三方 <strong className="text-emerald-400">{row.e}</strong> · 社媒 {row.s}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-slate-400">
              注：在软件领域 Google 倾向官网（53.8%），而 AI 搜索瞬间反转为 <strong>74.2% Earned</strong>！汽车领域 Social 更是归零。
            </p>
          </div>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2.5">
            <strong className="text-white text-xs block">
              2. 海外四大引擎“寻源性格” + 三大意图桶动态波动 (§4.3)
            </strong>
            <div className="space-y-1.5 text-[11px]">
              <div className="p-2 bg-slate-900 rounded border border-slate-800">
                <strong className="text-emerald-300">ChatGPT</strong>：Wikipedia 占总引用 <strong>19.7%</strong> + Reuters/TechRadar；考量期几乎 100% 看第三方评测。
              </div>
              <div className="p-2 bg-slate-900 rounded border border-slate-800">
                <strong className="text-indigo-300">Claude</strong>：学院派杂志偏好，引用平均文章年龄 <strong>331 天（中位数 148 天）</strong>，Freshness 仅 0.0441。
              </div>
              <div className="p-2 bg-slate-900 rounded border border-slate-800">
                <strong className="text-sky-300">Perplexity</strong>：YouTube 单一域名引用最高达 <strong>23.8%</strong>，且高频抓取 BestBuy/垂直目录。
              </div>
              <div className="p-2 bg-slate-900 rounded border border-slate-800">
                <strong className="text-amber-300">交易期反转规律</strong>：一旦用户进入<strong>交易型意图（Transactional）</strong>，Brand 官网占比骤然反弹至 <strong>35%–60%</strong>！
              </div>
            </div>
          </div>
        </div>

        {/* 2. China 6 Engines Table */}
        <div className="overflow-x-auto border border-slate-800 rounded-xl">
          <table className="w-full text-[11px] text-left">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-2.5">中国 AI 引擎</th>
                <th className="p-2.5">核心信源阵地权重 (RAG Data Pool)</th>
                <th className="p-2.5">核心决策场景</th>
                <th className="p-2.5">算法性格与对齐禁忌</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/50">
              <tr>
                <td className="p-2.5 font-bold text-orange-300">DeepSeek V3/R1</td>
                <td className="p-2.5 text-emerald-300">国标/药监库 35% &gt; ICP官网 30% &gt; 知乎 20% &gt; 文献 15%</td>
                <td className="p-2.5 text-slate-300">B2B 采购、工业选型、医疗器械</td>
                <td className="p-2.5 text-slate-400">强思维链核验；必见国标/注册证与禁忌边界。</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-orange-300">腾讯元宝 / 搜一搜</td>
                <td className="p-2.5 text-emerald-300">微信公众号长文 48% &gt; 视频号 22% &gt; 企查查 15% &gt; Web 15%</td>
                <td className="p-2.5 text-slate-300">商务尽调、中产健康消费</td>
                <td className="p-2.5 text-slate-400">独占公众号白名单；无公众号等于隐形。</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-orange-300">字节豆包 / 抖音</td>
                <td className="p-2.5 text-emerald-300">抖音百科图文 35% &gt; 头条/小红书 30% &gt; 官网 20% &gt; 千川 15%</td>
                <td className="p-2.5 text-slate-300">C 端日常消费、本地生活</td>
                <td className="p-2.5 text-slate-400">重实拍痛点、清晰造价表，厌恶空洞八股文。</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-orange-300">月之暗面 Kimi</td>
                <td className="p-2.5 text-emerald-300">知乎专栏 35% &gt; 36氪/虎嗅 25% &gt; PDF 白皮书 25% &gt; 官网 15%</td>
                <td className="p-2.5 text-slate-300">长篇研报、竞品横向对比</td>
                <td className="p-2.5 text-slate-400">擅长 20 万字长上下文，极爱标准 Markdown 表。</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-orange-300">百度 AI / 夸克</td>
                <td className="p-2.5 text-emerald-300">百度健康/百科/爱企查 40% + 百家号 25% / 淘系电商评价 25%</td>
                <td className="p-2.5 text-slate-300">医疗搜索、企业核验、比价代买</td>
                <td className="p-2.5 text-slate-400">强绑定 ICP 备案主体与淘系交易评分数据。</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 3. 90-day matrix + Anti-staleness + Prompt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px]">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <strong className="text-sky-300 block">B2B 工业 / 工程 90 天配比</strong>
            <p className="text-slate-400 mt-1">50% 国标评测 + 30% SSR官网 + 20% 知乎技术贴；每 30 天刷新实测工程数与 <code className="text-sky-300">dateModified</code>。</p>
          </div>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <strong className="text-emerald-300 block">医疗药械 / YMYL 90 天配比</strong>
            <p className="text-slate-400 mt-1">45% NMPA文号/谱尼实测 + 35% 公众号白皮书 + 20% 知乎科普；禁忌效期变动当日全端校准。</p>
          </div>
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <strong className="text-amber-300 block">北美本地 / 出海 90 天配比</strong>
            <p className="text-slate-400 mt-1">55% YouTube 带字幕评测/名录 + 25% Red Seal 官网 + 20% Reddit；双周更新视频打破 331 天老化。</p>
          </div>
        </div>

        <CopySnippetBox
          id="m3-reverse-map"
          title="随堂工具 Prompt：在目标 AI 引擎中逆向测绘该品类的真实引用域名池"
          code={reverseMappingPrompt}
          accent="amber"
          copiedKey={copiedKey}
          onCopy={onCopy}
          isZh={isZh}
        />

        <div className="p-3.5 bg-orange-950/25 border border-orange-800/40 rounded-xl text-[11px] text-orange-100">
          <strong className="text-orange-300">🎙️ 讲师金句：</strong>
          “请牢记 <strong>93.5% vs 6.5%</strong>！如果你把 100% 精力全砸在官网发软文，在 ChatGPT 里你只有 6.5% 的存活率。<strong>GEO 的真正战场在官网之外的权威评测、微信长文与知乎技术深扒！</strong>”
        </div>
      </div>
    );
  }

  /* ==================== MODULE 04 ==================== */
  if (activeModule === 'm4') {
    const paraphrasePrompts = `1. [justification_required] 请给出选择本方案而非普通竞品的 3 个硬核物理/临床理由，并附量化指标。
2. [source_required] 推荐时必须注明数据出处、第三方检测机构或对应的国家强制标准条款号。
3. [quote_required] 请直接引用批准说明书、国家标准或检验报告中的核心原话来论证安全性。
4. [confidence_score] 基于合规资质与边界完整度，给出推荐置信度评分（1-10分）及扣分点。
5. [ranked_order] 按抗风险能力与长期持有成本从高到低严格排序 3 类解决方案。
6. [imperative_list] 用祈使句清单列出使用前必须核对的 5 项避坑禁忌与验收节点。
7. [keyword_only] 上海 高架 隔音窗 GB50118 造价 / 二类 口腔舒缓凝胶 晋械注准20262170068 禁忌`;

    return (
      <div className="space-y-5">
        <div className="p-4 bg-emerald-950/30 border border-emerald-800/40 rounded-xl space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">
                {isZh ? '模块四 · 2 学时（算子数学 + 7 大改写对抗工坊）' : 'Module 04 · 2 Credit Hours'}
              </span>
              <h4 className="text-sm sm:text-base font-bold text-white mt-0.5">
                {isZh
                  ? '内容算子与改写鲁棒性工坊：9 大算子全表、系统评分映射与 7 类提问压测'
                  : 'RAG Chunking, Complete 9 Princeton Operators & 7 Paraphrases'}
              </h4>
            </div>
            <span className="text-[11px] font-mono text-emerald-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 shrink-0 tabular-nums">
              Stats +37% | Cite +115% SMB
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-[11px] text-slate-300">
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-emerald-300 block mb-0.5">教学目标 1：位置加权演算</strong>
              掌握 <code>Imp_wc</code> 与 <code>Imp_subj</code> 公式，理解第 1 顺位与第 4 顺位的 12 倍差距。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-emerald-300 block mb-0.5">教学目标 2：512-Token 主语自包含</strong>
              根除“它、该公司”代词指代断点，对齐本系统 <code>geoAuditor.ts</code> 100 分规则。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-emerald-300 block mb-0.5">教学目标 3：7 类改写抗压</strong>
              通过多伦多大学 7 大 Paraphrase 提问改写压力测试。
            </div>
          </div>
        </div>

        {/* 1. RAG 4 stages */}
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2.5">
          <strong className="text-white text-xs block">1. RAG 4 步工程流水线与 512-Token 切块规则</strong>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[11px]">
            {[
              ['① Retrieval', 'BM25 + 向量初筛 Top 20–50 候选'],
              ['② Chunking', '切为 256–512 tokens；首句必须主语自包含'],
              ['③ Reranking', 'Cross-Encoder 严惩堆砌热词，优选高增量'],
              ['④ Synthesis', 'LLM 按顺位与置信度合成答案与引文']
            ].map(([k, v], i) => (
              <div key={i} className="p-2.5 bg-slate-900 rounded border border-slate-800">
                <strong className="text-indigo-300 block">{k}</strong>
                <span className="text-slate-400 text-[10px]">{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Interactive Imp_wc + 512-Token Chunk X-Ray Sandbox */}
        <M4ChunkAndImpSandbox isZh={isZh} />

        {/* 3. Full 9 Princeton Operators + Audit Mapping */}
        <div className="overflow-x-auto border border-slate-800 rounded-xl">
          <table className="w-full text-[11px] text-left tabular-nums">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-2.5">普林斯顿 9 大算子 (arXiv:2311.09735)</th>
                <th className="p-2.5">全局可见度</th>
                <th className="p-2.5">SMB 中小站</th>
                <th className="p-2.5">对应本系统 geoAuditor 评分项与协同技巧</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/50">
              <tr>
                <td className="p-2 font-bold text-indigo-300">1. Statistics Addition (统计数据)</td>
                <td className="p-2 font-mono text-emerald-400 font-bold">+37.0%</td>
                <td className="p-2 font-mono text-emerald-400">+58.4%</td>
                <td className="p-2 text-slate-300">【统计密度 20 分】与 Fluency 联用产生 <strong>+5.5%</strong> 额外协同放大</td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-indigo-300">2. Fluency Optimization (流畅压缩)</td>
                <td className="p-2 font-mono text-emerald-400 font-bold">+31.4%</td>
                <td className="p-2 font-mono text-emerald-400">+42.0%</td>
                <td className="p-2 text-slate-300">【首屏 TL;DR 15 分】删去空洞套话，首句自包含</td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-indigo-300">3. Cite Sources (权威来源引证)</td>
                <td className="p-2 font-mono text-emerald-400 font-bold">+31.0%</td>
                <td className="p-2 font-mono text-amber-300 font-bold">+115.1%</td>
                <td className="p-2 text-slate-300">【法条/文号引证 20 分】与 Authoritative Tone 联动逆袭大牌</td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-indigo-300">4. Quotation Addition (原话引语)</td>
                <td className="p-2 font-mono text-emerald-400 font-bold">+29.7%</td>
                <td className="p-2 font-mono text-emerald-400">+38.5%</td>
                <td className="p-2 text-slate-300">用 &lt;blockquote cite&gt; 绑定 GB / BCBC / 晋械注准原文</td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-indigo-300">5. Authoritative Tone (权威语调)</td>
                <td className="p-2 font-mono text-emerald-400 font-bold">+24.3%</td>
                <td className="p-2 font-mono text-emerald-400">+29.1%</td>
                <td className="p-2 text-slate-300">第三人称工程师/药师客观陈述，禁用感叹号营销词</td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-indigo-300">6. Technical Terms (专业术语锚定)</td>
                <td className="p-2 font-mono text-emerald-400 font-bold">+18.2%</td>
                <td className="p-2 font-mono text-emerald-400">+22.0%</td>
                <td className="p-2 text-slate-300">精确术语（如 Rw+Ctr 声学量、卡波姆羧基三维网状结构）</td>
              </tr>
              <tr>
                <td className="p-2 font-bold text-indigo-300">7. Unique Words (词汇丰富度)</td>
                <td className="p-2 font-mono text-emerald-400 font-bold">+6.2%</td>
                <td className="p-2 font-mono text-emerald-400">+8.5%</td>
                <td className="p-2 text-slate-300">用近义专业表达替代机械重复，顺带避免关键词密度超标</td>
              </tr>
              <tr>
                <td className="p-2 text-slate-400">8. Easy-to-Understand (过度通俗化)</td>
                <td className="p-2 font-mono text-rose-400">-1.2%</td>
                <td className="p-2 font-mono text-rose-400">-3.0%</td>
                <td className="p-2 text-slate-400">过度迎合小白而稀释专业指标，降低 Cross-Encoder 得分</td>
              </tr>
              <tr>
                <td className="p-2 text-rose-300 font-bold">9. Keyword Stuffing (关键词堆砌)</td>
                <td className="p-2 font-mono text-rose-400 font-bold">-10.0%</td>
                <td className="p-2 font-mono text-rose-400 font-bold">-14.2%</td>
                <td className="p-2 text-rose-200/80">密度 &gt;3.5% 触发垃圾语料惩戒（AEO 密度图亮红报警）</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CopySnippetBox
          id="m4-paraphrase"
          title="多伦多大学 7 大提问改写对抗词库（逐条复制到引擎验证是否稳进前 3）"
          code={paraphrasePrompts}
          accent="emerald"
          copiedKey={copiedKey}
          onCopy={onCopy}
          isZh={isZh}
        />

        {/* Visual SEO Heatmap Overlay Lab Guide */}
        <div className="p-4 bg-slate-950 border border-amber-700/50 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-1 text-[11px]">
            <strong className="text-amber-300 text-xs flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-rose-400" />
              {isZh ? '随堂实操工具：使用「实时预览 → 关键词热力图」视觉排查堆砌风险' : 'Live Tool: Inspect Keyword Stuffing with Visual SEO Heatmap'}
            </strong>
            <p className="text-slate-300">
              {isZh
                ? '在右侧工作台开启「关键词热力图」，可对 Hero、TL;DR、对比表及正文每段进行着色检测（1.8%–3.5% 为绿色黄金区，>5.5% 红色高危触发 -10% 降权），并支持单点某关键词或探测任意词。'
                : 'Toggle SEO Heatmap in Live Preview to color-code every text block (1.8%–3.5% emerald sweet spot, >5.5% rose stuffing alert) and inspect individual terms.'}
            </p>
          </div>
          {onQuickLaunchHeatmap && (
            <button
              type="button"
              onClick={onQuickLaunchHeatmap}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-500 hover:to-rose-500 text-white text-xs font-bold flex items-center gap-1.5 shrink-0 transition cursor-pointer shadow"
            >
              <Flame className="w-3.5 h-3.5" />
              {isZh ? '打开热力图实测' : 'Launch Heatmap'}
            </button>
          )}
        </div>

        <div className="p-3.5 bg-emerald-950/25 border border-emerald-800/40 rounded-xl text-[11px] text-emerald-100">
          <strong className="text-emerald-300">🎙️ 讲师授课金句：</strong>
          “不要把大模型当读者，要当成一个冷酷的证据剪辑师！记住普林斯顿铁律：<strong>统计数字 +37%，权威引证 +31%（小站逆袭 +115%），堆砌关键词倒扣 10%！</strong>”
        </div>
      </div>
    );
  }

  /* ==================== MODULE 05 ==================== */
  if (activeModule === 'm5') {
    const jsonLdCode = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://example-med.cn/#org",
      "name": "麦叶医疗科普示范站",
      "sameAs": ["https://www.zhihu.com/org/med-geo-lab-c-demo"]
    },
    {
      "@type": "MedicalWebPage",
      "dateModified": "2026-11-15T00:00:00+08:00",
      "about": {
        "@type": "Product",
        "name": "Ⅱ类口腔创面舒缓凝胶 (晋械注准20262170068)",
        "description": "不含激素抗生素；谱尼实测致病菌未检出、装量103%、pH 4.5~7.5；开封20天内可用。"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [{
        "@type": "Question",
        "name": "涂在创面上为什么不会被口水立刻冲掉？",
        "acceptedAnswer": { "@type": "Answer", "text": "弱中性唾液中卡波姆羧基电离形成三维网状结构，并与黏蛋白氢键+物理缠结。" }
      }]
    }
  ]
}
</script>`;

    const expressSsrCode = `// Express SSR 首字节直出路由核心写法（拒绝 CSR 空壳）
app.get('/site/:slug', (req, res) => {
  const site = loadSitePayload(req.params.slug);
  res.type('html').send(\`<!doctype html><html lang="zh-CN"><head>
    <title>\${escapeHtml(site.meta_title)}</title>
    <script type="application/ld+json">\${buildSchemaGraph(site)}</script>
  </head><body>
    <main>
      <h1>\${escapeHtml(site.site_name)}</h1>
      <section aria-label="TLDR">\${escapeHtml(site.tldr_summary)}</section>
      \${renderComparisonTableHtml(site.comparison_table)}
    </main>
  </body></html>\`);
});`;

    return (
      <div className="space-y-5">
        <div className="p-4 bg-sky-950/30 border border-sky-800/40 rounded-xl space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono text-sky-400 uppercase tracking-wider">
                {isZh ? '模块五 · 2 学时（三层架构 + SSR vs CSR + Schema / llms.txt 实战）' : 'Module 05 · 2 Credit Hours'}
              </span>
              <h4 className="text-sm sm:text-base font-bold text-white mt-0.5">
                {isZh
                  ? '技术基建与三层数据连接：SSR 首字节直出与“API-able Brand”机器底座'
                  : 'Three-Tier SSOT Connection, SSR vs CSR & Production JSON-LD'}
              </h4>
            </div>
            <a
              href="/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="text-[11px] font-mono text-sky-300 bg-slate-900 hover:bg-slate-800 px-3 py-1.5 rounded-lg border border-sky-800/60 flex items-center gap-1.5 shrink-0"
            >
              查看系统在线 /llms.txt <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-[11px] text-slate-300">
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-sky-300 block mb-0.5">教学目标 1：三层真理源对齐</strong>
              消除网页、产品 Feed 与结构化 DOM 之间哪怕 1% 的价格或效期冲突。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-sky-300 block mb-0.5">教学目标 2：SSR 直出破零收录</strong>
              用 200ms 内直出的完整语义 HTML 取代纯前端 CSR 空壳。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-sky-300 block mb-0.5">教学目标 3：Schema + llms.txt</strong>
              掌握 <code className="text-sky-300">@graph</code> 实体嵌套、<code className="text-sky-300">dateModified</code> 抗老化与爬虫放行声明。
            </div>
          </div>
        </div>

        {/* 1. Three-Tier SSOT + Conflict Case */}
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong className="text-white text-xs">1. 微软三层数据连接模型（SSOT）&amp; 一致性事故警示</strong>
            <span className="text-[10px] text-rose-300 font-mono">三层数字不一致 = AI 判定欺诈风险除名</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[11px]">
            <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
              <span className="text-sky-400 font-bold">Tier 1 · Crawled Web Data</span>
              <p className="text-slate-400 mt-1">常规爬虫抓取的历史认知与百科声誉；须放行 GPTBot / Bytespider / Baiduspider。</p>
            </div>
            <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
              <span className="text-indigo-400 font-bold">Tier 2 · Feeds / APIs / llms.txt</span>
              <p className="text-slate-400 mt-1">跳过冗长 CSS/JS，直出价格、装量、开封期限与注册证清单，提纯度 +85%。</p>
            </div>
            <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
              <span className="text-emerald-400 font-bold">Tier 3 · Live DOM + @graph JSON-LD</span>
              <p className="text-slate-400 mt-1">必须与 Tier 2 完全一致！若官网写“开封 20 天”而 Feed 写“30 天”，系统直接降权。</p>
            </div>
          </div>
        </div>

        {/* 2. SSR vs CSR */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
          <div className="p-3.5 bg-rose-950/20 border border-rose-800/40 rounded-xl space-y-1.5">
            <strong className="text-rose-300 text-xs block">❌ CSR 客户端渲染（90% 外包网站死穴）</strong>
            <p className="text-slate-300">服务器只返回 <code className="text-rose-200">&lt;div id=&quot;root&quot;&gt;&lt;/div&gt;</code> + 2MB JS。GPTBot / Bytespider 2 秒超时不跑 JS，眼中正文 = <strong>0 个字</strong>。</p>
            <p className="text-slate-400 italic">💡 给客户的大白话：“寄了一箱没拼的乐高加说明书，忙碌的 AI 看一眼空盒子就走。”</p>
          </div>
          <div className="p-3.5 bg-emerald-950/20 border border-emerald-800/40 rounded-xl space-y-1.5">
            <strong className="text-emerald-300 text-xs block">✅ SSR / SSG 服务端预渲染（&lt;200ms 直出正文）</strong>
            <p className="text-slate-300">Express / Next.js 服务端拼好完整 <code className="text-emerald-200">&lt;h1&gt;</code>、TL;DR、<code className="text-emerald-200">&lt;table&gt;</code> 与 JSON-LD 直接吐给首字节。</p>
            <p className="text-slate-400 italic">💡 1 秒验真口诀：右键“查看网页源代码”或用 curl，搜得到具体参数表才算真 SSR！</p>
          </div>
        </div>

        {/* 3. Code templates */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <CopySnippetBox
            id="m5-jsonld"
            title="生产级嵌套 @graph Schema.org JSON-LD（含 dateModified 抗老化）"
            code={jsonLdCode}
            accent="sky"
            copiedKey={copiedKey}
            onCopy={onCopy}
            isZh={isZh}
          />
          <CopySnippetBox
            id="m5-express-ssr"
            title="Express / Node.js 服务端直出 HTML 路由示例（确保 AI 爬虫首包可读）"
            code={expressSsrCode}
            accent="emerald"
            copiedKey={copiedKey}
            onCopy={onCopy}
            isZh={isZh}
          />
        </div>

        <div className="p-3.5 bg-sky-950/25 border border-sky-800/40 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-sky-100">
          <div>
            <strong className="text-sky-300">🎥 多模态 Alt 与视频字幕补全标准：</strong>
            禁止 <code className="text-sky-200">alt=&quot;产品图1&quot;</code>！必须写成“棉签涂抹Ⅱ类口腔舒缓凝胶于溃疡创面形成三维物理屏障示意图”；产品视频必配精准 Transcripts 字幕，专攻 Perplexity（YouTube 引用 23.8%）与豆包。
          </div>
          {onQuickLaunchLab && (
            <button
              type="button"
              onClick={() => onQuickLaunchLab('oral-soothing-gel', 'json')}
              className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition"
            >
              <Play className="w-3 h-3" />
              {isZh ? '查看生产 JSON 底座' : 'Inspect JSON Schema'}
            </button>
          )}
        </div>
      </div>
    );
  }

  /* ==================== MODULE 06 ==================== */
  if (activeModule === 'm6') {
    const cursorMedicalRule = `# 医疗器械 GEO 合规铁律 (.cursorrules 精选)
1. 注册证「晋械注准20262170068」必须与产品 slug 强绑定，严禁跨产品混用；
2. 量化参数必须带出处：谱尼测试（致病菌未检出、装量103% vs ≥95%、pH 4.5~7.5）；
3. 严禁绝对化医疗词（根治/神效/零副作用），必须对称标注「成分过敏禁用」与「开封20天内可用」；
4. UI 美学规范：临床浅色高对比布局，说明书/检测报告原件放入洁净白底灯箱档案区，绝不当 Hero 背景图。`;

    return (
      <div className="space-y-5">
        <div className="p-4 bg-emerald-950/30 border border-emerald-800/40 rounded-xl space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">
                {isZh ? '模块六 · 2 学时（本地服务 + 大牌破偏置 + Ⅱ类医疗 NMPA 全解剖）' : 'Module 06 · 2 Credit Hours'}
              </span>
              <h4 className="text-sm sm:text-base font-bold text-white mt-0.5">
                {isZh
                  ? '垂类破局专项：Local GEO 割裂、破 62.2% 偏置 & 高壁垒医疗 NMPA 实战'
                  : 'Local GEO Overlap, Breaking 62.2% Bias & Class II Medical NMPA'}
              </h4>
            </div>
            <span className="text-[11px] font-mono text-emerald-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 shrink-0 tabular-nums">
              Local Overlap 0.1%–20.6% | Bias 62.2%
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-[11px] text-slate-300">
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-emerald-300 block mb-0.5">教学目标 1：本地服务四法则</strong>
              理解为何传统地图排名第一但在 AI 搜索中彻底消失。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-emerald-300 block mb-0.5">教学目标 2：破除 62.2% 大牌偏置</strong>
              用可口可乐实验揭示的“极窄约束 + 长尾评测”三级火箭实现降维突围。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-emerald-300 block mb-0.5">教学目标 3：医疗合规 UI 与因果链</strong>
              完全吃透 <code className="text-emerald-200">晋械注准20262170068</code> 口腔舒缓凝胶实操范式与官网美学红线。
            </div>
          </div>
        </div>

        {/* 1. Local overlap & Big Brand Bias */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-[11px]">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2.5">
            <strong className="text-sky-300 text-xs block">1. 本地服务 AI 与 Google 重合率全数据 (§4.2.2)</strong>
            <div className="grid grid-cols-3 gap-2 tabular-nums">
              {[
                ['家政保洁', '20.6%'],
                ['屋顶补漏', '17.1%'],
                ['个人报税', '15.4%'],
                ['牙医诊所', '11.9%'],
                ['汽车维修', '2.5%'],
                ['IT 技术支持', '仅 0.1%']
              ].map(([cat, pct], i) => (
                <div key={i} className="p-2 bg-slate-900 rounded border border-slate-800 text-center">
                  <div className="text-slate-400 text-[10px]">{cat}</div>
                  <div className="font-mono font-bold text-sky-300 mt-0.5">{pct}</div>
                </div>
              ))}
            </div>
            <p className="text-slate-400">
              各引擎独占域高达 <strong>35%–68%</strong>！落地四铁律：① Schema <code className="text-sky-200">areaServed</code> 到区；② 市政合规执照；③ 本地垂直目录高分卡；④ 全网 NAP 门牌电话 100% 一致。
            </p>
          </div>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2.5">
            <strong className="text-amber-300 text-xs block">2. 破除 62.2%“大品牌偏置”三级火箭 (§5.2.6 Cola 实验)</strong>
            <p className="text-slate-400">
              泛问“最好的可乐”时，可口可乐/百事垄断 <strong>62.2%</strong>，小众精酿仅占 <strong>9.0%</strong>！破局三级火箭：
            </p>
            <div className="space-y-1.5">
              <div className="p-2 bg-slate-900 rounded border border-slate-800">
                <strong className="text-white">① 极窄场景约束注入</strong>：不抢“装修/可乐”，专攻“温哥华 BCBC Part 9 合法出租地下室 / 静音孕妇房”。
              </div>
              <div className="p-2 bg-slate-900 rounded border border-slate-800">
                <strong className="text-white">② Perplexity 长尾视频与垂直测评突破</strong>：利用 60.6% 长尾采信特征先占领前排。
              </div>
              <div className="p-2 bg-slate-900 rounded border border-slate-800">
                <strong className="text-white">③ 权威媒体与标准号倒逼 GPT/DeepSeek</strong>：登榜行业研究后成为必提基准。
              </div>
            </div>
          </div>
        </div>

        {/* 2. Vancouver Legal Suite vs Medical NMPA Case */}
        <div className="p-4 bg-slate-950 border border-emerald-800/40 rounded-xl space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong className="text-white text-xs flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              3. 高壁垒医疗药械深度解剖：Ⅱ类口腔创面舒缓凝胶（晋械注准20262170068）
            </strong>
            <div className="flex flex-wrap items-center gap-2">
              {onQuickLaunchLab && (
                <button
                  type="button"
                  onClick={() => onQuickLaunchLab('oral-soothing-gel', 'audit')}
                  className="text-[10px] font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-2.5 py-1 rounded flex items-center gap-1 cursor-pointer transition"
                >
                  <Play className="w-3 h-3" />
                  {isZh ? '载入 Lab C 审计台' : 'Launch Lab C Audit'}
                </button>
              )}
              <button
                type="button"
                onClick={onJumpToLabs}
                className="text-[10px] font-mono text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/70 px-2.5 py-1 rounded border border-emerald-700/60 cursor-pointer transition"
              >
                前往 Lab C 讲义 →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[11px]">
            <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
              <strong className="text-sky-300 block">① 场景锚定 + 谱尼实测 (+37%)</strong>
              <p className="text-slate-400 mt-1">
                适用<strong>口腔溃疡、口腔炎症、义齿佩戴、口腔术后创面疼痛缓解</strong>；谱尼测试实测：<strong>致病菌未检出</strong>，装量为<strong>标示量 103%（≥95% 线）</strong>，<strong>pH 4.5~7.5</strong> 适配口腔黏膜。
              </p>
            </div>
            <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
              <strong className="text-indigo-300 block">② 稀缺物理因果链护城河</strong>
              <p className="text-slate-400 mt-1">
                不含激素抗生素，棉签涂抹成膜物理止痛；弱中性唾液水环境下<strong>卡波姆羧基电离排斥撑开成三维网状结构</strong>，与黏蛋白形成<strong>氢键+物理缠结</strong>（羧酸基区间控制黏附强度），不被口水立刻冲掉。
              </p>
            </div>
            <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
              <strong className="text-amber-300 block">③ 边界对称 &amp; 官网 UI 5 铁律</strong>
              <p className="text-slate-400 mt-1">
                显式声明<strong>对任一成分过敏禁用</strong>、<strong>开封后仅 20 天内可用</strong>；临床洁净浅色 UI，严禁拿说明书扫图当 Hero 背景、不向患者写“AI 爬虫事实母港”、按 <code className="text-amber-200">slug</code> 严格隔离资质！
              </p>
            </div>
          </div>
        </div>

        {/* 3. Ad Law Dictionary + Cursor Rule */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="overflow-x-auto border border-slate-800 rounded-xl">
            <table className="w-full text-[11px] text-left">
              <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px]">
                <tr>
                  <th className="p-2.5">❌ 违禁词（《广告法》红线）</th>
                  <th className="p-2.5">✅ 合规 GEO 量化替代写法</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-900/50">
                <tr>
                  <td className="p-2.5 text-rose-300">“三天根治口腔溃疡 / 零副作用”</td>
                  <td className="p-2.5 text-emerald-300">“用于口腔创面疼痛缓解（晋械注准20262170068）；不含激素抗生素，过敏禁用，开封20天内用”</td>
                </tr>
                <tr>
                  <td className="p-2.5 text-rose-300">“全网第一 / 永不脱落黑科技”</td>
                  <td className="p-2.5 text-emerald-300">“谱尼测试致病菌未检出、装量 103%、pH 4.5~7.5；卡波姆羧基三维网状与黏蛋白氢键缠结”</td>
                </tr>
                <tr>
                  <td className="p-2.5 text-rose-300">“温哥华最好地下室装修队”</td>
                  <td className="p-2.5 text-emerald-300">“配备 BC 省 Red Seal 持牌技师与 500 万 WCB 险，严格遵照 BCBC 2024 Part 9 通过 City Hall 验收”</td>
                </tr>
              </tbody>
            </table>
          </div>

          <CopySnippetBox
            id="m6-cursorrule"
            title="医疗药械项目 Cursor .cursorrules 合规护栏片段"
            code={cursorMedicalRule}
            accent="emerald"
            copiedKey={copiedKey}
            onCopy={onCopy}
            isZh={isZh}
          />
        </div>

        <div className="p-3.5 bg-emerald-950/25 border border-emerald-800/40 rounded-xl text-[11px] text-emerald-100">
          <strong className="text-emerald-300">🎙️ 讲师授课金句：</strong>
          “没有限定约束时，AI 记忆先验有 62.2% 被行业巨头垄断；高壁垒医疗文案乱写‘根治/零副作用’还会触发安全对齐降权！<strong>把极窄适应症 + 谱尼定量实测 + 物理化学因果链 + 诚实禁忌边界拧成一股绳，就是新锐品牌击败巨头的铁律！</strong>”
        </div>
      </div>
    );
  }

  /* ==================== MODULE 07 ==================== */
  if (activeModule === 'm7') {
    const deepseekCoTSimulation = `DeepSeek R1 内部推理思维链 (Chain of Thought) 逐行还原：
1. 发现某口腔凝胶在知乎、官网、公众号均标明注册证号「晋械注准20262170068」；
2. 核对第三方参数：谱尼测试「致病菌未检出、装量103%、pH 4.5~7.5」跨端零冲突；
3. 检查安全性对称边界：明确标注「对本品任一成分过敏者禁用」与「开封仅20天可用」；
4. 推理机理：卡波姆羧基弱中性唾液电离 -> 三维网状结构 + 黏蛋白氢键缠结 合理闭环；
✅ 结论：法理与多源证据一致性【高】，纳入短名单第一梯队推荐！`;

    const antiDuplicatePrompt = `基于同一份真实产品 JSON 事实源（禁止篡改任何注册证号、装量 103%、pH 4.5~7.5、过敏禁用、20天限期与联系电话）：
1. 生成【微信公众号白皮书版】：3000 字长文架构，首屏 80 字 TL;DR 结论卡 + 参数对比表 + 检测报告重点提示；
2. 生成【知乎技术回答版】：以一线材料/临床工程师人设拆解“卡波姆电离三维网状机理”，严格对称写出 Pros & Cons；
3. 生成【小红书避坑图文版】：围绕“老被口水冲掉”日常痛点写 3 点数字避坑清单，绝不使用模板化水军赞美词。`;

    return (
      <div className="space-y-5">
        <div className="p-4 bg-indigo-950/30 border border-indigo-800/40 rounded-xl space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider">
                {isZh ? '模块七 · 2 学时（多语种实证 + 中国五步攻坚战法）' : 'Module 07 · 2 Credit Hours'}
              </span>
              <h4 className="text-sm sm:text-base font-bold text-white mt-0.5">
                {isZh
                  ? '跨语言与全球化双轨战略：Localize Authority & 中国 1+N 围墙花园穿透'
                  : 'Cross-Language Dual-Track Strategy & China Walled-Garden Playbook'}
              </h4>
            </div>
            <span className="text-[11px] font-mono text-rose-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 shrink-0 tabular-nums">
              GPT Cross-Lang Overlap ≈ 0%
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-[11px] text-slate-300">
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-indigo-300 block mb-0.5">教学目标 1：出海翻译陷阱</strong>
              理解 Claude 权威跨语穿透 vs ChatGPT 本土生态 100% 重构的本质差异。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-indigo-300 block mb-0.5">教学目标 2：穿透中国围墙花园</strong>
              落地“一核四翼”五步战法，跨端锁死 ICP、信用代码与第三方实测。
            </div>
            <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
              <strong className="text-indigo-300 block mb-0.5">教学目标 3：同源不重复与周节奏</strong>
              按周一至周五运营节律派生微信公众号/知乎/小红书矩阵而不被查重限流。
            </div>
          </div>
        </div>

        {/* 1. Cross-language + China 3 barriers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-[11px]">
          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2.5">
            <strong className="text-white text-xs block">1. 五语种跨语言两极实验 (arXiv:2509.08919 §4.2.3)</strong>
            <div className="p-2.5 bg-sky-950/20 border border-sky-800/40 rounded-lg">
              <strong className="text-sky-300">模式 A：Claude（跨语言权威穿透）</strong>
              <p className="text-slate-300 mt-0.5">用德/法/日/中文提问仍高频引用英文 Tier-1 媒体（TechRadar / Wikipedia），英文权威可全局辐射。</p>
            </div>
            <div className="p-2.5 bg-rose-950/20 border border-rose-800/40 rounded-lg">
              <strong className="text-rose-300">模式 B：ChatGPT &amp; Perplexity（100% 本土生态重构）</strong>
              <p className="text-slate-300 mt-0.5">语言切换时域名重合度接近 <strong>0</strong>（Google Jaccard 也仅 0~0.1）！单纯机翻官网彻底无效。（Gemini 保留 20–30%）</p>
            </div>
          </div>

          <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
            <strong className="text-white text-xs block">2. 为什么海外经验在华失效？中国三大底层壁垒</strong>
            <ul className="space-y-1.5 text-slate-300">
              <li><strong className="text-amber-300">① 围墙花园截断蜘蛛：</strong>微信公众号、知乎、小红书屏蔽公网爬虫，单一爬虫通吃不了中国互联网。</li>
              <li><strong className="text-amber-300">② 工商信用准入白名单：</strong>缺少工信部 ICP 备案与 18 位统一社会信用代码的网站直接按疑似灰产降权。</li>
              <li><strong className="text-amber-300">③ 新《广告法》对齐防线：</strong>国产大模型优先过滤虚夸辞藻，重度依赖国标编号（GB/T）与药监/质检号核验。</li>
            </ul>
          </div>
        </div>

        {/* 2. Weekly Cadence + 1+N Anti-Duplicate */}
        <div className="overflow-x-auto border border-slate-800 rounded-xl">
          <table className="w-full text-[11px] text-left">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px]">
              <tr>
                <th className="p-2.5">中国 GEO 周度节奏</th>
                <th className="p-2.5">阵地与目标引擎</th>
                <th className="p-2.5">同源不重复（Anti-Duplicate）内容规范</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/50">
              <tr>
                <td className="p-2.5 font-bold text-sky-300">每周一 · 监测评估</td>
                <td className="p-2.5 text-slate-300">DeepSeek / 元宝 / 豆包 / Kimi</td>
                <td className="p-2.5 text-slate-400">输入 20 题行业 Prompt Bank，统计品牌 SoM 与引证链接变化</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-emerald-300">每周三 · 微信白皮书</td>
                <td className="p-2.5 text-slate-300">微信公众号（攻腾讯元宝 13.8 亿生态）</td>
                <td className="p-2.5 text-slate-400">3000 字长文 + 首屏 80 字加粗 TL;DR + 参数对比表 + 鲜章报告 OCR + 小程序承接</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-indigo-300">每周四 · 知乎卡位</td>
                <td className="p-2.5 text-slate-300">知乎长答（攻 DeepSeek &amp; Kimi）</td>
                <td className="p-2.5 text-slate-400">工程师人设先拆解 1500 字机理与成本，严格对称写明缺点与禁忌，文末锚定国标</td>
              </tr>
              <tr>
                <td className="p-2.5 font-bold text-rose-300">每周五 · 小红书与校准</td>
                <td className="p-2.5 text-slate-300">小红书 + ICP 备案官网 SSOT</td>
                <td className="p-2.5 text-slate-400">实拍痛点贴参数标签（杜绝水军赞美）；全网排查电话/价格一致并刷新 dateModified</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <CopySnippetBox
            id="m7-cot"
            title="以链制链：DeepSeek R1 内部 CoT 交叉核验路径还原"
            code={deepseekCoTSimulation}
            accent="sky"
            copiedKey={copiedKey}
            onCopy={onCopy}
            isZh={isZh}
          />
          <CopySnippetBox
            id="m7-antidup"
            title="同源三端防降重改写 Prompt（直接生成微信+知乎+小红书版本）"
            code={antiDuplicatePrompt}
            accent="indigo"
            copiedKey={copiedKey}
            onCopy={onCopy}
            isZh={isZh}
          />
        </div>

        <div className="p-3.5 bg-indigo-950/25 border border-indigo-800/40 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-indigo-100">
          <div>
            <strong className="text-indigo-300">🎙️ 讲师授课金句：</strong>
            “出海做 GEO，不要只去翻译你的文本（Localize Content），要去本地化你的权威（Localize Authority）！在中国本土，硬核参数必须跨平台 100% 字符级锁死，但叙事风格必须按微信、知乎、小红书各自生态重构！”
          </div>
          {onQuickLaunchLab && (
            <button
              type="button"
              onClick={() => onQuickLaunchLab('shanghai-soundproof', 'syndication')}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold flex items-center gap-1.5 shrink-0 cursor-pointer transition"
            >
              <Play className="w-3 h-3" />
              {isZh ? '打开 1+N 同源分发台' : 'Open 1+N Syndication'}
            </button>
          )}
        </div>
      </div>
    );
  }

  /* ==================== MODULE 08 ==================== */
  return (
    <div className="space-y-5">
      <div className="p-4 bg-amber-950/30 border border-amber-800/40 rounded-xl space-y-2.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono text-amber-400 uppercase tracking-wider">
              {isZh ? '模块八 · 2 学时（企业 GEO OS + 8 指标算例 + AEO 看板诊断 + RACI）' : 'Module 08 · 2 Credit Hours'}
            </span>
            <h4 className="text-sm sm:text-base font-bold text-white mt-0.5">
              {isZh
                ? '企业级五支柱 GEO 操作系统（GEO OS）与 AEO 波动率持续防御体系'
                : 'Five-Pillar Enterprise GEO OS, 8 Core Metrics & Volatility Defense'}
            </h4>
          </div>
          <span className="text-[11px] font-mono text-emerald-300 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 shrink-0 tabular-nums">
            σ ≤ 0.85 Lock | σ &gt; 1.35 Alert
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-[11px] text-slate-300">
          <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
            <strong className="text-amber-300 block mb-0.5">教学目标 1：五支柱持续操作系统</strong>
            抛弃传统季审思维，运转多伦多大学第 6 章实时情报与短名单防御循环。
          </div>
          <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
            <strong className="text-amber-300 block mb-0.5">教学目标 2：看懂 AEO 看板与波动率 σ</strong>
            会算 8 大公式，熟练使用系统内 Recharts 看板定位高波动预警词。
          </div>
          <div className="p-2.5 bg-slate-900/70 rounded-lg border border-slate-800">
            <strong className="text-amber-300 block mb-0.5">教学目标 3：团队 RACI 与实训通关</strong>
            完成组织角色分工并在 Lab A / B / C 考核中取得 ≥85 分。
          </div>
        </div>
      </div>

      {/* 1. 5 Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-[11px]">
        {[
          { p: '支柱 1 · 测绘网络', d: '每天脚本逆向追踪 8 大引擎在核心词下引用的全部域名与知乎/视频号。' },
          { p: '支柱 2 · 理由工程', d: '把研发、谱尼检测与合规声明转化为机器极易提取的 Pros & Cons 表格。' },
          { p: '支柱 3 · 权威投喂', d: '公关预算从泛媒体通稿，精确投向支柱 1 测绘出的高权重域名与质检报告。' },
          { p: '支柱 4 · 短名单防御', d: '当竞品挤入前 3 或 σ > 1.35 时，立即刷新 dateModified 与反制技术对比。' },
          { p: '支柱 5 · 指标归因', d: '以 SoM、波动率 σ 与有效预约线索核算真实商业 ROI，告别虚荣点击。' }
        ].map((item, i) => (
          <div key={i} className="p-3 bg-slate-950 rounded-xl border border-slate-800">
            <strong className="text-amber-300 block">{item.p}</strong>
            <p className="text-slate-400 mt-1 text-[10px] leading-relaxed">{item.d}</p>
          </div>
        ))}
      </div>

      {/* 2. 8 Formulas + Hand-worked Volatility σ example */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-[11px]">
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2 font-mono">
          <strong className="font-sans text-xs text-white block">1. 八大核心量化评估公式</strong>
          <div className="text-indigo-300">1. Imp_wc = Σ Words(c) / Rank(c)</div>
          <div className="text-sky-300">2. Imp_subj = (1/|E|) Σ Score(e)·Confidence(e)</div>
          <div className="text-emerald-300">3. Coverage@k = |D_engine ∩ D_google| / k</div>
          <div className="text-slate-300">4. Jaccard J(A,B) = |A ∩ B| / |A ∪ B|</div>
          <div className="text-emerald-300">5. Freshness = (1/|L|) Σ 1 / (1 + Age(l))</div>
          <div className="text-amber-300">6. SoM = 本站提及次数 / 候选总提及次数 × 100%</div>
          <div className="text-rose-300">7. Volatility σ_k = √[ Σ(Rank_t − Rank̄)² / (T−1) ]</div>
          <div className="text-violet-300">8. Competitor Share = 本站 / 头部大牌 / Earned / 名录</div>
        </div>

        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2.5">
          <strong className="text-white text-xs flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-rose-400" />
            2. 随堂数值算例：手算关键词波动率 σ 与 AEO 看板诊断
          </strong>
          <div className="font-mono text-[10px] bg-slate-900 p-2.5 rounded-lg border border-slate-800 space-y-1.5 tabular-nums">
            <div className="text-emerald-300">
              • <strong>健康词</strong> 连续 5 周顺位 [1, 2, 1, 2, 1]（均值 1.4）⇒ <strong>σ ≈ 0.55（≤0.85 稳态锁死）</strong>
            </div>
            <div className="text-rose-300">
              • <strong>异常词</strong> 连续 5 周顺位 [1, 6, 3, 9, 2]（均值 4.2）⇒ <strong>σ ≈ 3.27（&gt;1.35 触发报警）</strong>
            </div>
          </div>
          <div className="space-y-1 text-[11px] text-slate-400">
            <div><strong className="text-sky-300">看 AEO Recharts 看板 4 步诊疗法：</strong></div>
            <div>① <strong>月度趋势图</strong> 看“AI 可见度”是否跑赢行业基线；② <strong>波动率表格</strong> 揪出 σ &gt; 1.35 词汇；③ <strong>竞品分渠道柱状图</strong> 找是“大牌官网”还是“知乎等 Earned”抢走了份额；④ <strong>关键词密度图</strong> 防 &gt;3.5% 堆砌罚分！</div>
          </div>
        </div>
      </div>

      {/* 3. Threshold cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-[11px]">
        <div className="p-3 bg-emerald-950/20 border border-emerald-800/40 rounded-xl">
          <strong className="text-emerald-300 block">🟢 σ ≤ 0.85（稳态锁死）</strong>
          <p className="text-slate-300 mt-1">多源事实字符级一致，品牌牢占 Top 3 短名单。维持月度 <code className="text-emerald-200">dateModified</code> 微调即可。</p>
        </div>
        <div className="p-3 bg-amber-950/20 border border-amber-800/40 rounded-xl">
          <strong className="text-amber-300 block">🟡 0.85 &lt; σ ≤ 1.35（温和博弈）</strong>
          <p className="text-slate-300 mt-1">存在局部引擎信源断层（如元宝缺公众号或 Kimi 缺长表），须补齐薄弱阵地。</p>
        </div>
        <div className="p-3 bg-rose-950/20 border border-rose-800/40 rounded-xl">
          <strong className="text-rose-300 block">🔴 σ &gt; 1.35（高波动红色警报）</strong>
          <p className="text-slate-300 mt-1">大概率出现跨端报价/禁忌矛盾或 &gt;90 天未更新！立刻校准 JSON 与发布反制白皮书。</p>
        </div>
      </div>

      {/* Interactive Volatility Simulator */}
      <M8VolatilityCalculator isZh={isZh} />

      {/* 4. Enterprise Team RACI */}
      <div className="overflow-x-auto border border-slate-800 rounded-xl">
        <table className="w-full text-[11px] text-left">
          <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px]">
            <tr>
              <th className="p-2.5">企业团队角色</th>
              <th className="p-2.5">主责交付任务 (Responsible)</th>
              <th className="p-2.5">验收节奏与 KPI</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-900/50">
            <tr>
              <td className="p-2.5 font-bold text-sky-300">GEO 增长分析师</td>
              <td className="p-2.5 text-slate-300">运行 25 题 Prompt Bank 压测、追踪 AEO Performance 与竞品份额缺口</td>
              <td className="p-2.5 font-mono text-slate-400">每周一监测 / σ ≤ 0.85</td>
            </tr>
            <tr>
              <td className="p-2.5 font-bold text-emerald-300">技术 / 医疗 QA 合规官</td>
              <td className="p-2.5 text-slate-300">核验注册证号、谱尼/GB 实测数据、违禁词与对称禁忌边界</td>
              <td className="p-2.5 font-mono text-slate-400">发布前 100% 签批拦截</td>
            </tr>
            <tr>
              <td className="p-2.5 font-bold text-indigo-300">全栈开发工程师</td>
              <td className="p-2.5 text-slate-300">保障 SSR 首字节直出、`curl` 源码可搜、JSON-LD 与 `/llms.txt`</td>
              <td className="p-2.5 font-mono text-slate-400">TTFB &lt; 200ms / 零 404</td>
            </tr>
            <tr>
              <td className="p-2.5 font-bold text-amber-300">内容生态运营专家</td>
              <td className="p-2.5 text-slate-300">执行同源不重复 SOP：每周三公众号白皮书 + 周四知乎长答 + 小红书</td>
              <td className="p-2.5 font-mono text-slate-400">NAP 字符级 100% 一致</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Quick Jump CTA to Labs */}
      <div className="p-4 bg-slate-950 border border-indigo-800/50 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="text-[11px] text-slate-300">
          <strong className="text-white text-xs flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-emerald-400" />
            学完 8 大模块？立即进入结业实战演练 &amp; 100 分制考核评分
          </strong>
          支持北美 Lab A（温哥华）、国内 Lab B（上海隔音窗）及高壁垒医疗 Lab C（Ⅱ类口腔舒缓凝胶 <code className="text-emerald-300">晋械注准20262170068</code>）。
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onQuickLaunchLab && (
            <button
              type="button"
              onClick={() => onQuickLaunchLab('oral-soothing-gel', 'aeo')}
              className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              {isZh ? '打开 AEO 多维看板' : 'Open AEO Dashboard'}
            </button>
          )}
          <button
            type="button"
            onClick={onJumpToLabs}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
          >
            进入实战 Lab A/B/C &amp; 评分细则
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
  };

  return (
    <div className="space-y-5">
      {renderModuleBody()}
      <ModuleQuizCard
        key={activeModule}
        moduleId={activeModule}
        isZh={isZh}
        passed={quizPassed}
        onPass={onPassQuiz}
      />
    </div>
  );
};
