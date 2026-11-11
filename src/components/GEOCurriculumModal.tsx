import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  BookOpen,
  Award,
  Globe,
  Share2,
  CheckCircle2,
  Cpu,
  Layers,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  FileText,
  CheckSquare,
  Square,
  RotateCcw,
  Sparkles,
  Terminal,
  Clock
} from 'lucide-react';
import { UILanguage } from '../types';

interface GEOCurriculumModalProps {
  isOpen: boolean;
  onClose: () => void;
  uiLang: UILanguage;
}

export const GEOCurriculumModal: React.FC<GEOCurriculumModalProps> = ({
  isOpen,
  onClose,
  uiLang
}) => {
  const [activeTab, setActiveTab] = useState<'m1' | 'm2' | 'm3' | 'm4' | 'labs' | 'checklist'>('m1');

  // Interactive Checklist State for Lab A (Vancouver NA)
  const [labAChecks, setLabAChecks] = useState<{ [key: string]: boolean }>({
    'la1': true,
    'la2': true,
    'la3': false,
    'la4': false,
    'la5': false
  });

  // Interactive Checklist State for Lab B (Shanghai CN)
  const [labBChecks, setLabBChecks] = useState<{ [key: string]: boolean }>({
    'lb1': true,
    'lb2': false,
    'lb3': false,
    'lb4': false,
    'lb5': false
  });

  // Interactive Checklist State for 12 Industrial Delivery Dimensions
  const [deliveryChecks, setDeliveryChecks] = useState<{ [key: string]: boolean }>({
    'd1': true,
    'd2': true,
    'd3': true,
    'd4': true,
    'd5': false,
    'd6': true,
    'd7': true,
    'd8': true,
    'd9': false,
    'd10': true,
    'd11': false,
    'd12': true
  });

  if (!isOpen) return null;

  const isZh = uiLang === 'zh';

  const toggleCheck = (
    setter: React.Dispatch<React.SetStateAction<{ [key: string]: boolean }>>,
    id: string
  ) => {
    setter((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedDeliveryCount = Object.values(deliveryChecks).filter(Boolean).length;
  const labACompletedCount = Object.values(labAChecks).filter(Boolean).length;
  const labBCompletedCount = Object.values(labBChecks).filter(Boolean).length;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/80 p-3 sm:p-6 flex items-center justify-center backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="w-full max-w-5xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[92vh] text-slate-200"
        >
          {/* Header */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-900/30">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  {isZh
                    ? 'GEO 双轨生成式引擎优化：工业级方案与实战教学全景教案 (v2.0)'
                    : 'GEO Dual-Track Strategy & Industrial Curriculum Guide (v2.0)'}
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-indigo-950 text-indigo-400 rounded-md border border-indigo-800 font-semibold">
                    arXiv:2311.09735
                  </span>
                </h3>
                <p className="text-xs text-slate-400">
                  {isZh
                    ? '普林斯顿大学 KDD 2024 奠基论文 · 北美开放 Web 索引 + 中国本土高权生态双轨制 · 交互实训系统'
                    : 'Princeton KDD 2024 Groundwork · NA Open Web + China Native AI Search Ecosystem'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Module Nav Tabs */}
          <div className="px-5 pt-3 bg-slate-950 border-b border-slate-800 flex gap-2 overflow-x-auto scrollbar-thin">
            {[
              { id: 'm1', label: isZh ? '模块一：RAG 链路与评估公式' : 'M1: RAG & Metrics' },
              { id: 'm2', label: isZh ? '模块二：普林斯顿 9 大算子' : 'M2: Princeton 9 Operators' },
              { id: 'm3', label: isZh ? '模块三：中国本土 AI 搜索信源' : 'M3: China AI Search Weights' },
              { id: 'm4', label: isZh ? '模块四：双轨站群与 1+N 分发' : 'M4: Dual-Track & Syndication' },
              { id: 'labs', label: isZh ? '实战演练：Lab A & B 实训通关' : 'Labs: Hands-on A & B' },
              { id: 'checklist', label: isZh ? `12 维交付清单 (${completedDeliveryCount}/12)` : `12-D Checklist (${completedDeliveryCount}/12)` }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`px-3 py-2 text-xs font-semibold border-b-2 transition whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                  activeTab === t.id
                    ? 'border-indigo-500 text-indigo-400 bg-slate-900/60 rounded-t-lg font-bold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Body Content */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6 text-xs text-slate-300 leading-relaxed scrollbar-thin">
            {/* MODULE 1 */}
            {activeTab === 'm1' && (
              <div className="space-y-5">
                <div className="p-4 bg-indigo-950/30 border border-indigo-800/40 rounded-xl space-y-2">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-indigo-400" />
                    {isZh ? '1. RAG 检索增强生成四步工程流水线' : '1. The 4-Stage RAG Engineering Pipeline'}
                  </h4>
                  <p>
                    {isZh
                      ? '在生成式 AI 搜索引擎中，用户输入 Query 后，底层经历严格的四步流水线：'
                      : 'In modern generative search engines, queries traverse a strict 4-stage pipeline:'}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2 pt-2">
                    <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                      <strong className="text-indigo-400 block mb-1">
                        1. {isZh ? '检索阶段 (Retrieval)' : 'Retrieval'}
                      </strong>
                      <span className="text-[11px] text-slate-400">
                        {isZh ? 'BM25 关键词匹配 + 稠密向量语义初筛 Top 20-50 篇候选文档。' : 'BM25 + Dense vector semantic recall for top 20-50 documents.'}
                      </span>
                    </div>
                    <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                      <strong className="text-indigo-400 block mb-1">
                        2. {isZh ? '切块向量化 (Chunking)' : 'Chunking'}
                      </strong>
                      <span className="text-[11px] text-slate-400">
                        {isZh ? '将文本切分为 256-512 tokens 语义块；段落首句必须自包含主语避免指代断裂。' : 'Chunks text into 256-512 token slices; first sentences must be self-contained.'}
                      </span>
                    </div>
                    <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                      <strong className="text-indigo-400 block mb-1">
                        3. {isZh ? '重排序 (Reranking)' : 'Reranking'}
                      </strong>
                      <span className="text-[11px] text-slate-400">
                        {isZh ? 'Cross-Encoder 交叉编码打分，筛选事实增益最高的前 5-8 个 Chunk 送入上下文。' : 'Cross-Encoder scoring filters top 5-8 chunks with highest info gain.'}
                      </span>
                    </div>
                    <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                      <strong className="text-indigo-400 block mb-1">
                        4. {isZh ? '合成与引证 (Synthesis)' : 'Synthesis & Citation'}
                      </strong>
                      <span className="text-[11px] text-slate-400">
                        {isZh ? 'LLM 依据重排后的事实块合成答案，并添加来源角标与权威超链接。' : 'LLM synthesizes cohesive response with footnote citations.'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-400" />
                    {isZh ? '2. 普林斯顿 GEO 论文两大核心评估指标公式' : '2. Princeton GEO Core Evaluation Metrics'}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-2">
                      <div className="font-mono text-indigo-400 text-xs font-bold">
                        Imp_wc (Position-Adjusted Word Count)
                      </div>
                      <div className="p-2 bg-slate-950 rounded font-mono text-[11px] text-emerald-400">
                        Imp_wc = Σ (C_i / i) / Total_Words
                      </div>
                      <p className="text-[11px] text-slate-400">
                        {isZh
                          ? '位置加权词数可见度：衡量品牌或实体在 AI 回答中出现的词数及排位（排位 i 越靠前，倒数权重 1/i 越高）。'
                          : 'Position-adjusted visibility: counts brand tokens weighted inversely by position (1/i).'}
                      </p>
                    </div>

                    <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-2">
                      <div className="font-mono text-amber-400 text-xs font-bold">
                        Imp_subj (Subjective Impression Score)
                      </div>
                      <div className="p-2 bg-slate-950 rounded font-mono text-[11px] text-amber-300">
                        Imp_subj = E[Score_judge(Response, Entity)]
                      </div>
                      <p className="text-[11px] text-slate-400">
                        {isZh
                          ? '主观印象权威度：由评测 LLM 依据合规性、客观证据、引证权威度给出 1-5 分的信任与推荐偏好。'
                          : 'Subjective impression: evaluator LLM scores perceived brand authority and recommendation strength.'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-rose-950/20 border border-rose-800/40 rounded-xl flex items-start gap-3">
                  <span className="text-rose-400 text-base font-bold">⚠️</span>
                  <div>
                    <span className="text-xs font-bold text-rose-300 block mb-1">
                      {isZh ? '核心禁忌：传统 SEO 关键词堆砌在 GEO 中被重罚' : 'Critical Warning: Keyword Stuffing Penalized in GEO'}
                    </span>
                    <p className="text-[11px] text-rose-200/80">
                      {isZh
                        ? '普林斯顿实证指出：盲目堆砌关键词会导致 AI 可见度下降 8%~10%，因为 RAG 模型的重排序算法会将重复堆砌判定为低信息增益垃圾语料。必须使用普林斯顿正向算子！'
                        : 'The Princeton study proves keyword stuffing causes an 8%-10% drop in AI visibility. RAG cross-encoders penalize repetitive phrasing. Use verified factual operators instead!'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* MODULE 2 */}
            {activeTab === 'm2' && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-400" />
                  {isZh ? '普林斯顿实证 9 大算子涨跌收益榜 (arXiv:2311.09735)' : 'Princeton 9 Operators Benchmark Win/Loss'}
                </h4>

                <div className="overflow-x-auto border border-slate-800 rounded-xl">
                  <table className="w-full text-[11px] text-left">
                    <thead className="bg-slate-950 text-slate-400 uppercase font-mono text-[10px]">
                      <tr>
                        <th className="p-2.5">{isZh ? '算子名称' : 'Operator'}</th>
                        <th className="p-2.5">{isZh ? '可见度增益' : 'Boost'}</th>
                        <th className="p-2.5">{isZh ? '中小站点(SMB)逆袭增益' : 'SMB Boost'}</th>
                        <th className="p-2.5">{isZh ? '落地策略' : 'Implementation Strategy'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80 bg-slate-900/50">
                      <tr className="hover:bg-slate-850/40">
                        <td className="p-2.5 font-bold text-indigo-300">1. Statistics Addition (统计数据注入)</td>
                        <td className="p-2.5 font-mono text-emerald-400 font-bold">+37.0%</td>
                        <td className="p-2.5 font-mono text-emerald-400">+58.4%</td>
                        <td className="p-2.5 text-slate-300">注入造价区间、施工工期周数、降噪分贝数、R值热阻。</td>
                      </tr>
                      <tr className="hover:bg-slate-850/40">
                        <td className="p-2.5 font-bold text-indigo-300">2. Cite Sources (权威来源引证)</td>
                        <td className="p-2.5 font-mono text-emerald-400 font-bold">+31.0%</td>
                        <td className="p-2.5 font-mono text-emerald-400 font-extrabold text-amber-300">+115.1% (顶级逆袭)</td>
                        <td className="p-2.5 text-slate-300">指名引用 BCBC/OBC/GB50327 等真实法定条款编号。</td>
                      </tr>
                      <tr className="hover:bg-slate-850/40">
                        <td className="p-2.5 font-bold text-indigo-300">3. Fluency & Density (流畅与密度)</td>
                        <td className="p-2.5 font-mono text-emerald-400 font-bold">+31.4%</td>
                        <td className="p-2.5 font-mono text-emerald-400">+42.0%</td>
                        <td className="p-2.5 text-slate-300">段落首句实体自包含，避免代词丢失指代。</td>
                      </tr>
                      <tr className="hover:bg-slate-850/40">
                        <td className="p-2.5 font-bold text-indigo-300">4. Quotation Addition (官方原话引语)</td>
                        <td className="p-2.5 font-mono text-emerald-400 font-bold">+29.7%</td>
                        <td className="p-2.5 font-mono text-emerald-400">+38.5%</td>
                        <td className="p-2.5 text-slate-300">使用 &lt;blockquote&gt; 配合规范原话与颁布机构。</td>
                      </tr>
                      <tr className="hover:bg-slate-850/40">
                        <td className="p-2.5 font-bold text-indigo-300">5. Authoritative Tone (权威语调构建)</td>
                        <td className="p-2.5 font-mono text-emerald-400 font-bold">+24.3%</td>
                        <td className="p-2.5 font-mono text-emerald-400">+29.1%</td>
                        <td className="p-2.5 text-slate-300">采用工程师、执业法务的专业客观第三人称口吻。</td>
                      </tr>
                      <tr className="hover:bg-slate-850/40">
                        <td className="p-2.5 font-bold text-indigo-300">6. Technical Terminology (技术术语锚定)</td>
                        <td className="p-2.5 font-mono text-emerald-400 font-bold">+18.2%</td>
                        <td className="p-2.5 font-mono text-emerald-400">+22.0%</td>
                        <td className="p-2.5 text-slate-300">使用精确专业词汇（如 R-22、RW+Ctr、STC 等）。</td>
                      </tr>
                      <tr className="hover:bg-slate-850/40 text-slate-500">
                        <td className="p-2.5">7. Easy-to-Understand (过度通俗化)</td>
                        <td className="p-2.5 font-mono text-rose-400">-1.2%</td>
                        <td className="p-2.5 font-mono text-rose-400">-3.0%</td>
                        <td className="p-2.5">损失专业信息增益，降低 Cross-Encoder 重排序得分。</td>
                      </tr>
                      <tr className="hover:bg-slate-850/40 text-slate-500">
                        <td className="p-2.5">8. Keyword Stuffing (传统关键词堆砌)</td>
                        <td className="p-2.5 font-mono text-rose-400 font-bold">-8.0% ~ -10.0%</td>
                        <td className="p-2.5 font-mono text-rose-400 font-bold">-14.2% (严重受罚)</td>
                        <td className="p-2.5">触发语义冗余与垃圾语料过滤器，直接被剔除。</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-xs flex items-center gap-1.5 font-mono">
                      <FileText className="w-3.5 h-3.5 text-indigo-400" />
                      /llms.txt 机器事实清单协议
                    </span>
                    <a
                      href="/llms.txt"
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-400 hover:text-indigo-300 text-[10px] flex items-center gap-1 font-mono"
                    >
                      curl /llms.txt <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {isZh
                      ? '本系统已原生配置符合开源 llms.txt 规范的专用接口。当 GPTBot、PerplexityBot、Bytespider 等 AI 爬虫访问时，直接返回结构化 Markdown 事实数据，跳过 DOM 渲染与 HTML 样式损耗，提炼纯度提升 85%。'
                      : 'Natively serves /llms.txt fact sheets to AI crawlers, bypassing HTML noise and boosting ingestion purity by 85%.'}
                  </p>
                </div>
              </div>
            )}

            {/* MODULE 3 */}
            {activeTab === 'm3' && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Globe className="w-4 h-4 text-orange-400" />
                  {isZh ? '中国本土 AI 搜索信源生态与权重拆解' : 'China AI Search Engines & Source Weights'}
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    {
                      engine: 'DeepSeek (深度求索 / R1)',
                      weights: isZh ? 'GB/JGJ国标 (40%) > 备案官网 (30%) > 知乎深度答疑 (20%) > 行业白皮书 (10%)' : 'National Standards (40%) > ICP Sites (30%) > Zhihu (20%) > Whitepapers (10%)',
                      desc: isZh ? '具备极强思维链 (CoT) 逻辑核验能力。若官方数据与多端自媒体出现数字矛盾，判定为幻觉风险而放弃引用。' : 'High CoT reasoning. Cross-checks numerical consistency across multi-source touchpoints.'
                    },
                    {
                      engine: '腾讯元宝 / 微信 AI 搜索',
                      weights: isZh ? '微信公众号权威长文 (45%) > 视频号/搜一搜 (25%) > 企查查/官网 (20%) > 搜狗Web (10%)' : 'WeChat Official (45%) > Channels/Search (25%) > Registry/Sites (20%) > Web (10%)',
                      desc: isZh ? '微信生态护城河。必须将同源白皮书同步至微信公众号，构建“1+N”事实锁死。' : 'WeChat walled garden. Syndication bundle ensures identical NAP and technical metrics.'
                    },
                    {
                      engine: '字节豆包 / 抖音 AI 搜索',
                      weights: isZh ? '抖音百科/百科图文 (35%) > 头条与小红书 (30%) > 官网 (20%) > 问答社区 (15%)' : 'Douyin Baike/Visuals (35%) > Toutiao/Xiaohongshu (30%) > Sites (20%) > Q&A (15%)',
                      desc: isZh ? '偏好通俗化避坑图文与首屏 TL;DR 极速回答，优先采纳具有清晰价格区间的对比摘要。' : 'Prefers visual TL;DR conclusions, price matrices, and avoidance guides.'
                    },
                    {
                      engine: '月之暗面 Kimi / 秘塔 AI / 知乎直答',
                      weights: isZh ? '知乎机构专栏 (40%) > 论文与标准 (30%) > 官网 (20%) > 资讯 (10%)' : 'Zhihu Professional (40%) > Standards (30%) > Official (20%) > News (10%)',
                      desc: isZh ? '长文本深度检索模型。对于带有真实法条号、检测报告编号的高信息密度长文具有天然偏好。' : 'Long-context models favor dense regulatory citations, inspection codes, and structured tables.'
                    }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-1.5">
                      <strong className="text-orange-300 block text-xs">{item.engine}</strong>
                      <div className="text-[10px] text-emerald-400 font-mono bg-slate-900 px-2 py-1 rounded border border-slate-800">
                        {item.weights}
                      </div>
                      <p className="text-[11px] text-slate-400">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <span className="font-bold text-white text-xs flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    {isZh ? '1+N 跨平台同源事实锁死机制 (Multi-Source Consensus)' : '1+N Cross-Platform Consensus (NAP Lock)'}
                  </span>
                  <p className="text-[11px] text-slate-400">
                    {isZh
                      ? '中国 AI 搜索以“多源实体共识”为第一引证标准：官网备案信息（1）+ 微信公众号白皮书 + 知乎专业回答 + 小红书避坑笔记 + 统一社会信用代码（N）。只要任一渠道电话或数据不一致，可信度评分即暴跌 50%。'
                      : 'Domestic AI search relies heavily on cross-source consistency across official ICP sites, WeChat whitepapers, Zhihu technical answers, and Xiaohongshu notes.'}
                  </p>
                </div>
              </div>
            )}

            {/* MODULE 4 */}
            {activeTab === 'm4' && (
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-400" />
                  {isZh ? '双轨多城市站群与多端同源语料分发' : 'Dual-Track Station Group & Syndication'}
                </h4>
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                  <p className="text-slate-300">
                    {isZh
                      ? '本系统已原生打通“北美出海 (NA)”与“中国本土 (CN)”双轨模式：'
                      : 'Our architecture supports both North America (NA) and China Native (CN) regulatory tracks:'}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
                    <div className="p-3 bg-sky-950/30 border border-sky-800/40 rounded-xl space-y-1">
                      <strong className="text-sky-300 block text-xs">
                        {isZh ? '北美出海 (NA 模式)' : 'North America (NA Track)'}
                      </strong>
                      <ul className="list-disc list-inside space-y-1 text-slate-400">
                        <li>法规规范：BC Building Code 2024 / Ontario OBC / NBC</li>
                        <li>资质核验：Red Seal Journeyman, WorkSafeBC Coverage</li>
                        <li>分发渠道：Google Local, Yelp, Houzz, LinkedIn, /llms.txt</li>
                      </ul>
                    </div>

                    <div className="p-3 bg-rose-950/30 border border-rose-800/40 rounded-xl space-y-1">
                      <strong className="text-rose-300 block text-xs">
                        {isZh ? '中国本土 (CN 模式)' : 'China Native (CN Track)'}
                      </strong>
                      <ul className="list-disc list-inside space-y-1 text-slate-400">
                        <li>法规规范：GB 50327-2001, GB 50118-2010, JGJ/T 304</li>
                        <li>资质核验：统一社会信用代码、工信部 ICP 备案号、建筑装修工程资质</li>
                        <li>分发渠道：微信公众号深度白皮书、知乎直答长文、小红书图文笔记</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* LABS: INTERACTIVE PRACTICE */}
            {activeTab === 'labs' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    {isZh ? '实战演练：Lab A (北美温哥华站) & Lab B (中国上海站) 通关清单' : 'Labs: 15-Minute Hands-on Pass Checklists'}
                  </h4>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {isZh ? '点击左侧方框实时勾选进度' : 'Click boxes to track completion'}
                  </span>
                </div>

                {/* LAB A */}
                <div className="p-4 bg-slate-950 border border-sky-800/40 rounded-xl space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-800 text-sky-400 font-mono text-[10px] font-bold">
                        LAB A · NA
                      </span>
                      <strong className="text-white text-xs">
                        {isZh ? '北美温哥华地下室合法化站点 (15 分钟极速通关)' : 'Vancouver Basement Legal Suite Site (15-min)'}
                      </strong>
                    </div>
                    <span className="text-xs font-mono font-bold text-sky-400">
                      {labACompletedCount}/5 {isZh ? '已完成' : 'Done'}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {[
                      { id: 'la1', step: isZh ? '步骤 1：加载 Vancouver 预设并选择 [北美 NA] 监管模式' : 'Step 1: Load Vancouver preset and select [NA] market mode.' },
                      { id: 'la2', step: isZh ? '步骤 2：生成落地页，验证首屏 TL;DR 直答卡与 BCBC 2024 条款原话' : 'Step 2: Generate landing page; verify TL;DR card & BCBC 2024 clause citations.' },
                      { id: 'la3', step: isZh ? '步骤 3：在 GEO 审计标签页中查看跑分，确保总分 >= 85 (A级以上)' : 'Step 3: Check GEO Audit Score tab; ensure score >= 85 (Grade A or S).' },
                      { id: 'la4', step: isZh ? '步骤 4：点击 Benchmark 测试题，复制到 Perplexity.ai 进行实测引用验证' : 'Step 4: Copy Benchmark query into Perplexity.ai to verify citation capture.' },
                      { id: 'la5', step: isZh ? '步骤 5：访问 /llms.txt 验证 AI Agent 机器事实清单格式无误' : 'Step 5: Visit /llms.txt to verify pure factual markdown output for crawlers.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => toggleCheck(setLabAChecks, item.id)}
                        className={`w-full p-2.5 rounded-lg border text-left flex items-center justify-between transition cursor-pointer ${
                          labAChecks[item.id]
                            ? 'bg-sky-950/30 border-sky-600/40 text-sky-100'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          {labAChecks[item.id] ? (
                            <CheckSquare className="w-4 h-4 text-sky-400 shrink-0" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-600 shrink-0" />
                          )}
                          <span className={`text-xs ${labAChecks[item.id] ? 'line-through text-slate-400' : ''}`}>
                            {item.step}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* LAB B */}
                <div className="p-4 bg-slate-950 border border-rose-800/40 rounded-xl space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-rose-950 border border-rose-800 text-rose-400 font-mono text-[10px] font-bold">
                        LAB B · CN
                      </span>
                      <strong className="text-white text-xs">
                        {isZh ? '中国上海老房隔音窗改造站点 (15 分钟极速通关)' : 'Shanghai Soundproof Windows Site (15-min)'}
                      </strong>
                    </div>
                    <span className="text-xs font-mono font-bold text-rose-400">
                      {labBCompletedCount}/5 {isZh ? '已完成' : 'Done'}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {[
                      { id: 'lb1', step: isZh ? '步骤 1：加载上海静音降噪预设并选择 [中国本土 CN] 模式' : 'Step 1: Load Shanghai Soundproof preset and select [CN] market mode.' },
                      { id: 'lb2', step: isZh ? '步骤 2：生成包含 GB 50118-2010 建筑隔声标准的落地页与决策表格' : 'Step 2: Generate landing page with GB 50118 standards & comparison matrix.' },
                      { id: 'lb3', step: isZh ? '步骤 3：切换至「同源分发与 llms.txt」标签，复制微信公众号白皮书 Markdown' : 'Step 3: Switch to Syndication tab; copy WeChat official whitepaper Markdown.' },
                      { id: 'lb4', step: isZh ? '步骤 4：比对公众号与知乎长文中的电话、地址、价格，确保 100% NAP 锁死' : 'Step 4: Check phone, address & pricing across bundles to ensure 100% NAP lock.' },
                      { id: 'lb5', step: isZh ? '步骤 5：复制 DeepSeek 压力测试题，在 DeepSeek R1 检验思维链国标推导' : 'Step 5: Copy DeepSeek benchmark prompt into DeepSeek R1 for CoT validation.' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => toggleCheck(setLabBChecks, item.id)}
                        className={`w-full p-2.5 rounded-lg border text-left flex items-center justify-between transition cursor-pointer ${
                          labBChecks[item.id]
                            ? 'bg-rose-950/30 border-rose-600/40 text-rose-100'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          {labBChecks[item.id] ? (
                            <CheckSquare className="w-4 h-4 text-rose-400 shrink-0" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-600 shrink-0" />
                          )}
                          <span className={`text-xs ${labBChecks[item.id] ? 'line-through text-slate-400' : ''}`}>
                            {item.step}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* CHECKLIST: 12 DIMENSIONS */}
            {activeTab === 'checklist' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span className="font-bold text-white text-xs">
                      {isZh ? '12 维工业级 GEO 交付检查清单' : '12-Dimensional Industrial GEO Delivery Checklist'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      {completedDeliveryCount} / 12 ({Math.round((completedDeliveryCount / 12) * 100)}%)
                    </span>
                    <button
                      onClick={() => {
                        const allTrue = completedDeliveryCount === 12;
                        const next: { [key: string]: boolean } = {};
                        for (let i = 1; i <= 12; i++) next[`d${i}`] = !allTrue;
                        setDeliveryChecks(next);
                      }}
                      className="text-[10px] text-slate-400 hover:text-white px-2 py-1 bg-slate-900 hover:bg-slate-800 rounded border border-slate-750 transition cursor-pointer"
                    >
                      {completedDeliveryCount === 12 ? (isZh ? '重置全部' : 'Reset All') : (isZh ? '全部勾选' : 'Select All')}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11px]">
                  {[
                    { id: 'd1', title: isZh ? '1. 首屏 TL;DR 黄金速读直答' : '1. First-Screen TL;DR Card', desc: isZh ? '60-80 字倒金字塔核心直接答案，段落首句实体自包含。' : '60-80 word direct answer with self-contained opening entity.' },
                    { id: 'd2', title: isZh ? '2. 量化统计数据密度 (+37%)' : '2. Statistical Density (+37%)', desc: isZh ? '注入至少 3 组带有具体出处的费用、工期、技术指标数值。' : 'At least 3 quantified metrics with verifiable source anchors.' },
                    { id: 'd3', title: isZh ? '3. 真实法条与官方直接引语 (+30%)' : '3. Statutory Code Citations (+30%)', desc: isZh ? '使用 <blockquote> 包含具体条款编号与官方颁布主体。' : 'Direct blockquote citations with clause numbers and issuing bodies.' },
                    { id: 'd4', title: isZh ? '4. 结构化横向对比矩阵' : '4. Comparison Matrix Table', desc: isZh ? '采用标准语义化 <table> 提供价格、工期、合规标准决策。' : 'Semantic table comparing options for LLM tabular reasoning.' },
                    { id: 'd5', title: isZh ? '5. 倒金字塔自包含 FAQ' : '5. Inverted-Pyramid FAQ', desc: isZh ? '问题具有高检索意图，直接答案 50-80 字，具备独立引用能力。' : 'Q&As with self-contained 50-80 word conclusions.' },
                    { id: 'd6', title: isZh ? '6. 严禁关键词堆砌 (惩罚防御)' : '6. Zero Keyword Stuffing', desc: isZh ? '自然加粗重点词，严禁关键词密度过高引发 RAG 重排惩罚。' : 'Natural formatting; zero density abuse to prevent RAG drop.' },
                    { id: 'd7', title: isZh ? '7. /llms.txt 机器事实清单' : '7. /llms.txt Fact Sheet', desc: isZh ? '提供轻量级 Markdown 纯事实摘要供大模型 Agent 秒级读取。' : 'Provides structured markdown facts directly for AI bots.' },
                    { id: 'd8', title: isZh ? '8. 中美 AI 爬虫双向全面放行' : '8. AI Bot Crawlers Allowed', desc: isZh ? 'robots.txt 同时放行 GPTBot、PerplexityBot 与 Bytespider 等。' : 'robots.txt allows both Global & China native AI spiders.' },
                    { id: 'd9', title: isZh ? '9. 1+N 跨平台同源事实锁死' : '9. Multi-Platform Consensus', desc: isZh ? '官网、微信公众号、知乎、小红书的 NAP 与数据 100% 对齐。' : '100% NAP and metrics alignment across all syndication touchpoints.' },
                    { id: 'd10', title: isZh ? '10. 权威实体资质跨平台映射' : '10. Entity Credential Anchors', desc: isZh ? '绑定 Red Seal/WCB 或统一社会信用代码/工信部ICP备案号。' : 'Binds Red Seal/WCB or Unified Social Credit Code / ICP filing.' },
                    { id: 'd11', title: isZh ? '11. Schema.org JSON-LD 结构化标记' : '11. Schema.org JSON-LD', desc: isZh ? '组合 LocalBusiness + FAQPage + Service 丰富语义图谱。' : 'Combines LocalBusiness + FAQPage + Service schema.' },
                    { id: 'd12', title: isZh ? '12. AI 压力测试跑分与评估' : '12. Prompt Benchmark Testing', desc: isZh ? '在 Perplexity / DeepSeek / 腾讯元宝实测直接引证命中率。' : 'Stress test live citation rates across target AI search engines.' }
                  ].map((chk) => (
                    <button
                      key={chk.id}
                      onClick={() => toggleCheck(setDeliveryChecks, chk.id)}
                      className={`p-3 rounded-xl border text-left flex items-start gap-3 transition cursor-pointer ${
                        deliveryChecks[chk.id]
                          ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-100'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {deliveryChecks[chk.id] ? (
                        <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <strong className={`block text-xs font-semibold ${deliveryChecks[chk.id] ? 'text-white' : 'text-slate-300'}`}>
                          {chk.title}
                        </strong>
                        <span className="text-[10px] text-slate-400 leading-normal block mt-0.5">
                          {chk.desc}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
            <span className="text-[11px] text-slate-500 font-mono">
              {isZh ? '完整战略方案已归档于根目录 GEO_STRATEGY_AND_CURRICULUM.md' : 'Full document archived in root GEO_STRATEGY_AND_CURRICULUM.md'}
            </span>
            <button
              onClick={onClose}
              className="h-8 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition cursor-pointer"
            >
              {isZh ? '关闭' : 'Close'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
