import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  BookOpen,
  CheckSquare,
  Square,
  Terminal,
  Copy,
  Check,
  CheckCircle2,
  Scale,
  Compass,
  ChevronLeft,
  ChevronRight,
  Minimize2,
  Flame,
  Play,
  Search,
  Award,
  RotateCcw
} from 'lucide-react';
import { UILanguage } from '../types';
import { CurriculumModules } from './curriculum/CurriculumModules';
import { ModuleId } from './curriculum/ModuleQuizCard';

interface GEOCurriculumModalProps {
  isOpen: boolean;
  onClose: () => void;
  uiLang: UILanguage;
  onLaunchLab?: (
    siteId: string,
    tab: 'preview' | 'audit' | 'aeo' | 'syndication' | 'json',
    enableHeatmap?: boolean
  ) => void;
}

type ModalTab = ModuleId | 'labs' | 'checklist';

const loadSavedRecord = <T extends Record<string, boolean>>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return { ...fallback, ...JSON.parse(raw) };
    }
  } catch {
    // ignore storage errors
  }
  return fallback;
};

export const GEOCurriculumModal: React.FC<GEOCurriculumModalProps> = ({
  isOpen,
  onClose,
  uiLang,
  onLaunchLab
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('m1');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [syllabusQuery, setSyllabusQuery] = useState<string>('');
  const [showReportDrawer, setShowReportDrawer] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  const [moduleQuizPassed, setModuleQuizPassed] = useState<Record<ModuleId, boolean>>(() =>
    loadSavedRecord<Record<ModuleId, boolean>>('geo_curriculum_quizzes_v1', {
      m1: false,
      m2: false,
      m3: false,
      m4: false,
      m5: false,
      m6: false,
      m7: false,
      m8: false
    })
  );

  const [labAChecks, setLabAChecks] = useState<{ [key: string]: boolean }>(() =>
    loadSavedRecord('geo_curriculum_laba_v1', {
      la1: true,
      la2: true,
      la3: false,
      la4: false,
      la5: false
    })
  );

  const [labBChecks, setLabBChecks] = useState<{ [key: string]: boolean }>(() =>
    loadSavedRecord('geo_curriculum_labb_v1', {
      lb1: true,
      lb2: false,
      lb3: false,
      lb4: false,
      lb5: false
    })
  );

  const [labCChecks, setLabCChecks] = useState<{ [key: string]: boolean }>(() =>
    loadSavedRecord('geo_curriculum_labc_v1', {
      lc1: true,
      lc2: false,
      lc3: false,
      lc4: false,
      lc5: false
    })
  );

  const [deliveryChecks, setDeliveryChecks] = useState<{ [key: string]: boolean }>(() =>
    loadSavedRecord('geo_curriculum_chk_v1', {
      d1: true,
      d2: true,
      d3: true,
      d4: true,
      d5: false,
      d6: true,
      d7: true,
      d8: true,
      d9: false,
      d10: true,
      d11: false,
      d12: true
    })
  );

  useEffect(() => {
    localStorage.setItem('geo_curriculum_quizzes_v1', JSON.stringify(moduleQuizPassed));
  }, [moduleQuizPassed]);

  useEffect(() => {
    localStorage.setItem('geo_curriculum_laba_v1', JSON.stringify(labAChecks));
  }, [labAChecks]);

  useEffect(() => {
    localStorage.setItem('geo_curriculum_labb_v1', JSON.stringify(labBChecks));
  }, [labBChecks]);

  useEffect(() => {
    localStorage.setItem('geo_curriculum_labc_v1', JSON.stringify(labCChecks));
  }, [labCChecks]);

  useEffect(() => {
    localStorage.setItem('geo_curriculum_chk_v1', JSON.stringify(deliveryChecks));
  }, [deliveryChecks]);

  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const selectTab = (tabId: ModalTab) => {
    setActiveTab(tabId);
    if (contentRef.current) {
      contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (!isOpen) return null;

  const isZh = uiLang === 'zh';

  const toggleCheck = (
    setter: React.Dispatch<React.SetStateAction<{ [key: string]: boolean }>>,
    id: string
  ) => {
    setter((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopySnippet = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handlePassQuiz = (moduleId: ModuleId) => {
    setModuleQuizPassed((prev) => ({ ...prev, [moduleId]: true }));
  };

  const completedQuizCount = Object.values(moduleQuizPassed).filter(Boolean).length;
  const completedDeliveryCount = Object.values(deliveryChecks).filter(Boolean).length;
  const labACompletedCount = Object.values(labAChecks).filter(Boolean).length;
  const labBCompletedCount = Object.values(labBChecks).filter(Boolean).length;
  const labCCompletedCount = Object.values(labCChecks).filter(Boolean).length;
  const overallMasteryPct = Math.round(
    ((completedQuizCount + labACompletedCount + labBCompletedCount + labCCompletedCount + completedDeliveryCount) /
      (8 + 15 + 12)) *
      100
  );

  const tabs: { id: ModalTab; code: string; label: string; sub: string; keywords: string }[] = [
    { id: 'm1', code: '01', label: isZh ? '范式大迁徙' : 'Paradigm Shift', sub: isZh ? 'SEO vs AEO vs GEO · 零点击基准' : 'Zero-Click & Agentic 5-Step', keywords: 'seo aeo geo 零点击 zero-click agentic deepseek 豆包' },
    { id: 'm2', code: '02', label: isZh ? '意图与理由战' : 'Shortlist Battle', sub: isZh ? '14购物意图 · 25题 Prompt Bank' : '14 Intents & Justification', keywords: 'shortlist 短名单 reddit 14 prompt bank 25 conflictingqa pros cons' },
    { id: 'm3', code: '03', label: isZh ? '引擎与信源池' : 'Engine Profiles', sub: isZh ? 'Earned 93.5% · 8大引擎画像' : 'Global 4 + China 6 Engines', keywords: 'earned media 93.5 wikipedia youtube claude 331 perplexity chatgpt kimi 元宝 豆包 deepseek' },
    { id: 'm4', code: '04', label: isZh ? '9算子与7改写' : '9 Operators', sub: isZh ? '512切块自包含 · 热力图 & Imp_wc' : 'Chunking, Heatmap & Paraphrases', keywords: 'princeton 9算子 imp_wc 12x 512 token 自包含 热力图 heatmap keyword stuffing 堆砌' },
    { id: 'm5', code: '05', label: isZh ? 'SSR 与 Schema' : 'SSR & Schema', sub: isZh ? '三层 SSOT · JSON-LD · /llms.txt' : 'Three-Tier & Crawler Spec', keywords: 'ssr csr express curl json-ld schema datemodified llms.txt 多模态 字幕' },
    { id: 'm6', code: '06', label: isZh ? '本地与医疗NMPA' : 'Local & Medical', sub: isZh ? '破62.2%偏置 · 晋械注准20262170068' : 'Big Brand Bias & NMPA Case', keywords: 'local 62.2 cola 医疗 nmpa 晋械注准20262170068 口腔凝胶 谱尼 103% ph 卡波姆 20天 广告法' },
    { id: 'm7', code: '07', label: isZh ? '跨语与 1+N 锁死' : 'Global & 1+N', sub: isZh ? '围墙花园穿透 · 同源不重复 SOP' : 'Cross-Lang & China Playbook', keywords: '跨语言 jaccard 微信 公众号 知乎 小红书 1+n nap 同源不重复 cot' },
    { id: 'm8', code: '08', label: isZh ? 'GEO OS 与波动率' : 'GEO OS & σ', sub: isZh ? '五支柱 · 8公式 · σ 演算台' : '5 Pillars & 8 Metrics', keywords: 'geo os 五支柱 som coverage volatility sigma σ 0.85 1.35 aeo raci' },
    { id: 'labs', code: 'LAB', label: isZh ? '实训 Lab A/B/C & 评分' : 'Labs A/B/C & Rubric', sub: isZh ? '100分 Rubric · SSR curl 验真' : 'Hands-on Checklists & curl', keywords: 'lab a lab b lab c 温哥华 上海 口腔 100 rubric curl' },
    { id: 'checklist', code: 'CHK', label: isZh ? `12 维交付清单 (${completedDeliveryCount}/12)` : `12-D Audit (${completedDeliveryCount}/12)`, sub: isZh ? '上线前全维度合规自检' : 'Production Readiness', keywords: '12 checklist 交付 核验 检查清单' }
  ];

  const normalizedQuery = syllabusQuery.trim().toLowerCase();
  const visibleTabs = normalizedQuery
    ? tabs.filter(
        (t) =>
          t.label.toLowerCase().includes(normalizedQuery) ||
          t.sub.toLowerCase().includes(normalizedQuery) ||
          t.keywords.toLowerCase().includes(normalizedQuery) ||
          t.code.toLowerCase().includes(normalizedQuery)
      )
    : tabs;

  const activeIndex = tabs.findIndex((t) => t.id === activeTab);
  const prevTab = activeIndex > 0 ? tabs[activeIndex - 1] : null;
  const nextTab = activeIndex < tabs.length - 1 ? tabs[activeIndex + 1] : null;

  const totalLabCount = labACompletedCount + labBCompletedCount + labCCompletedCount;
  const masteryTier =
    overallMasteryPct >= 90
      ? isZh
        ? 'S 级 · GEO 首席架构师认证'
        : 'Tier S · Certified GEO Architect'
      : overallMasteryPct >= 75
      ? isZh
        ? 'A 级 · 工业级实战通关'
        : 'Tier A · Production Ready'
      : isZh
      ? '进修中 · 请完成自测与 Lab 打卡'
      : 'In Progress · Complete Quizzes & Labs';

  const handleResetProgress = () => {
    setModuleQuizPassed({
      m1: false,
      m2: false,
      m3: false,
      m4: false,
      m5: false,
      m6: false,
      m7: false,
      m8: false
    });
    setLabAChecks({ la1: false, la2: false, la3: false, la4: false, la5: false });
    setLabBChecks({ lb1: false, lb2: false, lb3: false, lb4: false, lb5: false });
    setLabCChecks({ lc1: false, lc2: false, lc3: false, lc4: false, lc5: false });
    const resetDelivery: { [key: string]: boolean } = {};
    for (let i = 1; i <= 12; i++) resetDelivery[`d${i}`] = false;
    setDeliveryChecks(resetDelivery);
    setConfirmReset(false);
  };

  const buildMasteryReportMarkdown = () => {
    const passedModules = tabs
      .filter((t) => t.id !== 'labs' && t.id !== 'checklist' && moduleQuizPassed[t.id as ModuleId])
      .map((t) => `- [x] ${t.code} ${t.label}`)
      .join('\n');
    const pendingModules = tabs
      .filter((t) => t.id !== 'labs' && t.id !== 'checklist' && !moduleQuizPassed[t.id as ModuleId])
      .map((t) => `- [ ] ${t.code} ${t.label}`)
      .join('\n');

    return `# AEO-GEO-801 实战训营结业考核成绩单

- **综合实训掌握度**：**${overallMasteryPct}%**（${masteryTier}）
- **生成时间**：${new Date().toLocaleString()}
- **8 模块随堂自测**：${completedQuizCount} / 8
- **三大实战实验室（Lab A/B/C）**：${totalLabCount} / 15 （Lab A: ${labACompletedCount}/5 · Lab B: ${labBCompletedCount}/5 · Lab C 医疗 NMPA: ${labCCompletedCount}/5）
- **12 维工业级交付检查**：${completedDeliveryCount} / 12

## 章节通关明细
${passedModules || '- （暂无已通关章节）'}
${pendingModules ? `\n### 待完成章节\n${pendingModules}` : ''}

> 系统架构参考：arXiv:2311.09735 & 2509.08919 · 含 SEO 关键词热力图、SSR 首字节直出与 Lab C (晋械注准20262170068) 合规审计。`;
  };

  const curlLabCmd = `# 1) CSR 盲区测试（若仅返回 <div id="root"></div> 即表示轻量 AI 爬虫看不见正文）
curl -s http://localhost:3000/ | grep -i -E "<h1|晋械注准|GB 50118" || echo "CSR Empty Shell"

# 2) 验证服务端预置 /api/site 事实源与 /llms.txt 协议输出
curl -s http://localhost:3000/api/site/oral-soothing-gel | head -c 400`;

  const isModuleTab = activeTab !== 'labs' && activeTab !== 'checklist';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 w-screen h-screen bg-slate-950 flex flex-col overflow-hidden text-slate-200">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="w-full h-full flex flex-col overflow-hidden bg-slate-950"
        >
          {/* Full-Screen Top Header */}
          <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between bg-slate-950 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-900/30 shrink-0">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold text-white flex flex-wrap items-center gap-2 truncate">
                  {isZh
                    ? 'AEO-GEO-801 全景实战教案：从底层算法到商业与医疗合规霸权 (v3.0 · 全屏授课模式)'
                    : 'AEO-GEO-801 Masterclass Curriculum & Lab Portal (Full-Screen Mode)'}
                  <span className="text-[10px] font-mono px-2 py-0.5 bg-indigo-950 text-indigo-300 rounded border border-indigo-800 shrink-0">
                    arXiv:2311.09735 &amp; 2509.08919
                  </span>
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                  {isZh
                    ? '16 学时 8 大核心模块 · 北美出海 + 中国 1+N + Ⅱ类医疗器械 NMPA（晋械注准20262170068）+ AEO 多维诊断'
                    : '8 Modules (16 Hours) · NA Global + China 1+N + Class II Medical NMPA + AEO Multi-Metric Telemetry'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowReportDrawer((prev) => !prev)}
                className={`h-8 px-3 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  showReportDrawer
                    ? 'bg-emerald-600 border-emerald-500 text-white'
                    : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-emerald-300'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isZh ? '实训成绩单' : 'Report'}</span>
                <span className="font-mono text-[11px] tabular-nums">{overallMasteryPct}%</span>
              </button>
              <button
                onClick={onClose}
                className="h-8 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5 transition cursor-pointer"
                title={isZh ? '退出全屏教案 (Esc)' : 'Exit Full-Screen (Esc)'}
              >
                <Minimize2 className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline">{isZh ? '退出全屏 (ESC)' : 'Exit (ESC)'}</span>
              </button>
              <button
                onClick={onClose}
                aria-label="Close curriculum workspace"
                className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Collapsible Study Report & Certification Strip */}
          {showReportDrawer && (
            <div className="px-5 py-3 bg-slate-900/95 border-b border-emerald-800/50 flex flex-col md:flex-row md:items-center justify-between gap-3 shrink-0">
              <div className="space-y-1 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-700 text-emerald-300 font-bold text-[11px]">
                    {masteryTier}
                  </span>
                  <span className="text-slate-300 font-mono text-[11px] tabular-nums">
                    {isZh
                      ? `自测 ${completedQuizCount}/8 · Lab A/B/C ${totalLabCount}/15 · 交付核验 ${completedDeliveryCount}/12`
                      : `Quizzes ${completedQuizCount}/8 · Labs ${totalLabCount}/15 · Checklist ${completedDeliveryCount}/12`}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  {isZh
                    ? '可一键导出标准化 Markdown 结业报告用于团队归档或课堂提交；所有进度已持久化保存在本地浏览器。'
                    : 'Export your formatted Markdown mastery report for team records; all progress persists locally.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopySnippet(buildMasteryReportMarkdown(), 'mastery-report')}
                  className="h-8 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                >
                  {copiedKey === 'mastery-report' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'mastery-report'
                    ? isZh
                      ? '已复制成绩单'
                      : 'Report Copied'
                    : isZh
                    ? '复制 Markdown 成绩单'
                    : 'Copy Markdown Report'}
                </button>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="h-8 px-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-rose-300 text-[11px] flex items-center gap-1 transition cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    {isZh ? '重置进度' : 'Reset'}
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5 bg-rose-950/50 border border-rose-700/60 px-2 py-1 rounded-lg">
                    <span className="text-[10px] text-rose-200">{isZh ? '确认清空?' : 'Reset all?'}</span>
                    <button
                      type="button"
                      onClick={handleResetProgress}
                      className="px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold cursor-pointer"
                    >
                      {isZh ? '确认' : 'Yes'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] cursor-pointer"
                    >
                      {isZh ? '取消' : 'No'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Mobile / Tablet Compact Top Tab Strip */}
          <div className="lg:hidden px-4 pt-2 bg-slate-950 border-b border-slate-800 flex gap-1 overflow-x-auto scrollbar-thin shrink-0">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => selectTab(t.id)}
                className={`px-3 py-2 text-[11px] font-semibold border-b-2 transition whitespace-nowrap cursor-pointer ${
                  activeTab === t.id
                    ? 'border-indigo-500 text-indigo-300 bg-slate-900/80 rounded-t-lg font-bold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {t.code} {t.label}
              </button>
            ))}
          </div>

          {/* Full-Screen Split Workspace: Left Course Outline Sidebar + Right Spacious Reading Canvas */}
          <div className="flex-1 flex overflow-hidden">
            {/* Desktop Chapter Outline Sidebar */}
            <aside className="hidden lg:flex w-72 shrink-0 bg-slate-950 border-r border-slate-800 flex-col overflow-y-auto p-3.5 space-y-1.5 scrollbar-thin">
              {/* Overall Course Progress Card */}
              <div className="p-2.5 mb-1.5 bg-slate-900/90 border border-slate-800 rounded-xl space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-slate-400 font-semibold">
                    {isZh ? '实训掌握度' : 'Course Mastery'}
                  </span>
                  <span className="text-emerald-400 font-bold tabular-nums">{overallMasteryPct}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-300"
                    style={{ width: `${overallMasteryPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono tabular-nums">
                  <span>{isZh ? `自测 ${completedQuizCount}/8` : `Quiz ${completedQuizCount}/8`}</span>
                  <span>
                    {isZh
                      ? `实验 ${labACompletedCount + labBCompletedCount + labCCompletedCount}/15`
                      : `Labs ${labACompletedCount + labBCompletedCount + labCCompletedCount}/15`}
                  </span>
                  <span>{isZh ? `核验 ${completedDeliveryCount}/12` : `Chk ${completedDeliveryCount}/12`}</span>
                </div>
              </div>

              <div className="relative mb-1">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={syllabusQuery}
                  onChange={(e) => setSyllabusQuery(e.target.value)}
                  placeholder={isZh ? '检索知识点 (如 SSR, σ, NMPA, 热力图)...' : 'Search syllabus (SSR, σ, NMPA)...'}
                  className="w-full pl-8 pr-6 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-[11px] text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                {syllabusQuery && (
                  <button
                    type="button"
                    onClick={() => setSyllabusQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs cursor-pointer"
                    aria-label="Clear syllabus filter"
                  >
                    ×
                  </button>
                )}
              </div>

              <div className="px-2 pb-1 text-[10px] font-mono uppercase tracking-wider text-slate-500 flex items-center justify-between">
                <span>{isZh ? '课程章节导航 (8+2)' : 'Course Syllabus'}</span>
                <span className="tabular-nums">{visibleTabs.length} / {tabs.length}</span>
              </div>
              {visibleTabs.length === 0 && (
                <div className="p-3 text-[11px] text-slate-500 text-center bg-slate-900/40 rounded-xl border border-slate-800/60">
                  {isZh ? '未匹配到相关章节，请清除关键词重试' : 'No matching modules'}
                </div>
              )}
              {visibleTabs.map((t) => {
                const isActive = activeTab === t.id;
                const isLab = t.id === 'labs';
                const isChk = t.id === 'checklist';
                const isPassed = !isLab && !isChk && moduleQuizPassed[t.id as ModuleId];
                return (
                  <button
                    key={t.id}
                    onClick={() => selectTab(t.id)}
                    className={`w-full text-left p-2.5 rounded-xl border transition flex items-start gap-2.5 cursor-pointer ${
                      isActive
                        ? 'bg-indigo-950/50 border-indigo-600/60 text-white shadow-sm'
                        : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:bg-slate-900 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <span
                      className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-bold shrink-0 mt-0.5 ${
                        isActive
                          ? 'bg-indigo-600 text-white'
                          : isLab
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-800/50'
                          : isChk
                          ? 'bg-sky-950 text-sky-400 border border-sky-800/50'
                          : isPassed
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/60'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {t.code}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className={`text-xs font-bold truncate flex items-center justify-between gap-1 ${isActive ? 'text-white' : 'text-slate-200'}`}>
                        <span className="truncate">{t.label}</span>
                        {isPassed && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate mt-0.5">{t.sub}</div>
                    </div>
                  </button>
                );
              })}
            </aside>

            {/* Right Main Reading Canvas */}
            <div ref={contentRef} className="flex-1 overflow-y-auto bg-slate-900 scrollbar-thin">
              <div className="max-w-5xl mx-auto p-5 sm:p-7 lg:p-8 space-y-5 text-xs text-slate-300 leading-relaxed">
                {isModuleTab && (
                  <CurriculumModules
                    activeModule={activeTab as ModuleId}
                    isZh={isZh}
                    copiedKey={copiedKey}
                    onCopy={handleCopySnippet}
                    onJumpToLabs={() => selectTab('labs')}
                    quizPassed={moduleQuizPassed[activeTab as ModuleId]}
                    onPassQuiz={handlePassQuiz}
                    onQuickLaunchHeatmap={
                      onLaunchLab
                        ? () => onLaunchLab('oral-soothing-gel', 'preview', true)
                        : undefined
                    }
                    onQuickLaunchLab={onLaunchLab}
                  />
                )}

            {/* ==================== LABS A/B/C + RUBRIC + TOOLBOX ==================== */}
            {activeTab === 'labs' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    {isZh ? '实战通关演练：Lab A (北美) · Lab B (国内) · Lab C (医疗 NMPA)' : 'Hands-on Labs: A / B / C Checklists'}
                  </h4>
                  <span className="text-[11px] text-emerald-300 bg-emerald-950/50 border border-emerald-800/50 px-2.5 py-1 rounded-lg">
                    {isZh ? '提示：左侧站点列表已预置 Lab C (oral-soothing-gel)，可直接选中免配额实操' : 'Tip: Lab C preset is pre-loaded in sidebar'}
                  </span>
                </div>

                {/* LAB A */}
                <div className="p-4 bg-slate-950 border border-sky-800/40 rounded-xl space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-sky-950 border border-sky-800 text-sky-400 font-mono text-[10px] font-bold">
                        LAB A · NA
                      </span>
                      <strong className="text-white text-xs">
                        {isZh ? '北美温哥华地下室合法化站点 (15 分钟极速通关)' : 'Vancouver Basement Legal Suite Site'}
                      </strong>
                    </div>
                    <div className="flex items-center gap-2">
                      {onLaunchLab && (
                        <button
                          type="button"
                          onClick={() => onLaunchLab('vancouver-basement', 'audit')}
                          className="px-2.5 py-1 rounded-lg bg-sky-600/20 hover:bg-sky-600/40 border border-sky-500/40 text-sky-300 text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                        >
                          <Play className="w-3 h-3" />
                          {isZh ? '载入 Lab A 审计台' : 'Open Lab A'}
                        </button>
                      )}
                      <span className="text-xs font-mono font-bold text-sky-400 tabular-nums">
                        {labACompletedCount}/5
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { id: 'la1', step: '步骤 1：加载 vancouver-basement 并确认 [北美出海 NA] 监管模式' },
                      { id: 'la2', step: '步骤 2：核验首屏 TL;DR 直答卡与 BC Building Code 2024 条款原话' },
                      { id: 'la3', step: '步骤 3：在 GEO Audit Score 标签页查看跑分，确保总分 >= 85 (A级以上)' },
                      { id: 'la4', step: '步骤 4：在 AEO Performance 切换 12M 与 Perplexity / GPT 视角，检查 σ < 1.0' },
                      { id: 'la5', step: '步骤 5：复制 Benchmark 测试题到 Perplexity.ai 并核对 /llms.txt 格式' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => toggleCheck(setLabAChecks, item.id)}
                        className={`w-full p-2 rounded-lg border text-left flex items-center gap-2.5 transition cursor-pointer ${
                          labAChecks[item.id]
                            ? 'bg-sky-950/30 border-sky-600/40 text-sky-100'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {labAChecks[item.id] ? (
                          <CheckSquare className="w-4 h-4 text-sky-400 shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-600 shrink-0" />
                        )}
                        <span className={`text-xs ${labAChecks[item.id] ? 'line-through text-slate-400' : ''}`}>
                          {item.step}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* LAB B */}
                <div className="p-4 bg-slate-950 border border-rose-800/40 rounded-xl space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-rose-950 border border-rose-800 text-rose-400 font-mono text-[10px] font-bold">
                        LAB B · CN
                      </span>
                      <strong className="text-white text-xs">
                        {isZh ? '中国上海老房隔音窗改造站点 (15 分钟极速通关)' : 'Shanghai Soundproof Windows Site'}
                      </strong>
                    </div>
                    <div className="flex items-center gap-2">
                      {onLaunchLab && (
                        <button
                          type="button"
                          onClick={() => onLaunchLab('shanghai-soundproof', 'preview', true)}
                          className="px-2.5 py-1 rounded-lg bg-rose-600/20 hover:bg-rose-600/40 border border-rose-500/40 text-rose-300 text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                        >
                          <Flame className="w-3 h-3" />
                          {isZh ? '载入 Lab B + 热力图' : 'Open Lab B + Heatmap'}
                        </button>
                      )}
                      <span className="text-xs font-mono font-bold text-rose-400 tabular-nums">
                        {labBCompletedCount}/5
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { id: 'lb1', step: '步骤 1：加载 shanghai-soundproof 并确认 [中国本土 CN] 模式' },
                      { id: 'lb2', step: '步骤 2：核验 GB 50118-2010 建筑隔声标准、实测分贝值与决策矩阵' },
                      { id: 'lb3', step: '步骤 3：切换「同源分发与 llms.txt」，比对公众号白皮书与知乎回答' },
                      { id: 'lb4', step: '步骤 4：检查各平台电话、统一社会信用代码、ICP 备案 100% NAP 锁死' },
                      { id: 'lb5', step: '步骤 5：复制 DeepSeek 压力测试题，验证推理链对国标条款的引用' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => toggleCheck(setLabBChecks, item.id)}
                        className={`w-full p-2 rounded-lg border text-left flex items-center gap-2.5 transition cursor-pointer ${
                          labBChecks[item.id]
                            ? 'bg-rose-950/30 border-rose-600/40 text-rose-100'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {labBChecks[item.id] ? (
                          <CheckSquare className="w-4 h-4 text-rose-400 shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-600 shrink-0" />
                        )}
                        <span className={`text-xs ${labBChecks[item.id] ? 'line-through text-slate-400' : ''}`}>
                          {item.step}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* LAB C */}
                <div className="p-4 bg-slate-950 border border-emerald-800/40 rounded-xl space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-400 font-mono text-[10px] font-bold">
                        LAB C · NMPA
                      </span>
                      <strong className="text-white text-xs">
                        {isZh ? '高壁垒医疗器械站点（Ⅱ类口腔舒缓凝胶 晋械注准20262170068）' : 'Class II Oral Soothing Gel (NMPA 20262170068)'}
                      </strong>
                    </div>
                    <div className="flex items-center gap-2">
                      {onLaunchLab && (
                        <>
                          <button
                            type="button"
                            onClick={() => onLaunchLab('oral-soothing-gel', 'preview', true)}
                            className="px-2.5 py-1 rounded-lg bg-amber-600/20 hover:bg-amber-600/40 border border-amber-500/40 text-amber-300 text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                          >
                            <Flame className="w-3 h-3" />
                            {isZh ? '热力图验真' : 'Heatmap Check'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onLaunchLab('oral-soothing-gel', 'aeo')}
                            className="px-2.5 py-1 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/40 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                          >
                            <Play className="w-3 h-3" />
                            {isZh ? '打开 AEO 看板' : 'Open AEO'}
                          </button>
                        </>
                      )}
                      <span className="text-xs font-mono font-bold text-emerald-400 tabular-nums">
                        {labCCompletedCount}/5
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { id: 'lc1', step: '步骤 1：在左侧选中 oral-soothing-gel，核验注册证「晋械注准20262170068」与谱尼测试 103%/pH 4.5~7.5 数据' },
                      { id: 'lc2', step: '步骤 2：核验“卡波姆羧基电离三维网状结构 + 黏蛋白氢键缠结”耐口水冲刷机理' },
                      { id: 'lc3', step: '步骤 3：确认显式声明“成分过敏禁用”与“开封后仅 20 天内可用”，零绝对化违禁词' },
                      { id: 'lc4', step: '步骤 4：在 AEO Performance 看板切换 DeepSeek / Kimi 与 元宝 / 豆包 视角诊断份额缺口' },
                      { id: 'lc5', step: '步骤 5：复制审计页自动生成的医疗测试题，在 DeepSeek 验证推理链推荐顺位' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => toggleCheck(setLabCChecks, item.id)}
                        className={`w-full p-2 rounded-lg border text-left flex items-center gap-2.5 transition cursor-pointer ${
                          labCChecks[item.id]
                            ? 'bg-emerald-950/30 border-emerald-600/40 text-emerald-100'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {labCChecks[item.id] ? (
                          <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-600 shrink-0" />
                        )}
                        <span className={`text-xs ${labCChecks[item.id] ? 'line-through text-slate-400' : ''}`}>
                          {item.step}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 100-Point Grading Rubric & curl SSR Lab */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2.5">
                    <strong className="text-white text-xs flex items-center gap-1.5">
                      <Scale className="w-4 h-4 text-indigo-400" />
                      {isZh ? '100 分制实训结业考核评分细则 (Rubric)' : '100-Point Workshop Grading Rubric'}
                    </strong>
                    <div className="space-y-1.5 text-[11px] tabular-nums">
                      {[
                        { d: '首屏 TL;DR 与首句实体自包含', w: '20 分', s: '40-140字直答，零“本公司/它”指代断裂' },
                        { d: '普林斯顿统计注入 + 法条文号引用', w: '25 分', s: '≥4 组实测数字 + ≥2 条规范/注册证引语' },
                        { d: '优缺点对称性与红线合规', w: '20 分', s: '零违禁词 + 对比矩阵 + 明确禁忌/效期边界' },
                        { d: '1+N 跨平台同源 NAP 锁死', w: '20 分', s: '官网 /llms.txt / 微信 / 知乎参数字符级对齐' },
                        { d: 'AEO 多维看板诊断与抗波动', w: '15 分', s: '识别 σ>1.35 预警并给出渠道与时间戳修补方案' }
                      ].map((r, i) => (
                        <div key={i} className="p-2 bg-slate-900 rounded-lg border border-slate-800 flex items-start justify-between gap-2">
                          <div>
                            <span className="text-slate-200 font-semibold">{r.d}</span>
                            <span className="text-[10px] text-slate-400 block">{r.s}</span>
                          </div>
                          <span className="font-mono font-bold text-indigo-300 shrink-0">{r.w}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                    <div className="flex items-center justify-between">
                      <strong className="text-white text-xs flex items-center gap-1.5">
                        <Compass className="w-4 h-4 text-sky-400" />
                        {isZh ? '5 分钟 SSR 命令行验真实验 & 故障处方' : '5-Min SSR curl Lab & Quick Fixes'}
                      </strong>
                      <button
                        onClick={() => handleCopySnippet(curlLabCmd, 'curl')}
                        className="text-[10px] px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 flex items-center gap-1 cursor-pointer"
                      >
                        {copiedKey === 'curl' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        {copiedKey === 'curl' ? (isZh ? '已复制' : 'Copied') : (isZh ? '复制命令' : 'Copy')}
                      </button>
                    </div>
                    <pre className="text-[10px] font-mono text-sky-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800 overflow-x-auto">
                      {curlLabCmd}
                    </pre>
                    <div className="space-y-1.5 text-[11px] text-slate-400">
                      <div><strong className="text-amber-300">波动率 σ &gt; 1.35：</strong>核对全端电话/报价，刷新 Schema <code className="text-slate-200">dateModified</code>。</div>
                      <div><strong className="text-rose-300">热力图亮红 (&gt;5.5%) / 密度 &gt;3.5%：</strong>开启预览「关键词热力图」排查爆红段落，用“羧基三维网状膜”等 Unique Words 替换机械重复。</div>
                      <div><strong className="text-emerald-300">审计缺法条分：</strong>在 <code className="text-slate-200">clause_number</code> 显式填入 GB/BCBC/晋械注准代号。</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== CHECKLIST: 12 DIMENSIONS ==================== */}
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
                    <span className="text-xs font-mono font-bold text-emerald-400 tabular-nums">
                      {completedDeliveryCount} / 12 ({Math.round((completedDeliveryCount / 12) * 100)}%)
                    </span>
                    <button
                      onClick={() => {
                        const allTrue = completedDeliveryCount === 12;
                        const next: { [key: string]: boolean } = {};
                        for (let i = 1; i <= 12; i++) next[`d${i}`] = !allTrue;
                        setDeliveryChecks(next);
                      }}
                      className="text-[10px] text-slate-300 hover:text-white px-2.5 py-1 bg-slate-900 hover:bg-slate-800 rounded border border-slate-700 transition cursor-pointer"
                    >
                      {completedDeliveryCount === 12 ? (isZh ? '重置全部' : 'Reset All') : (isZh ? '全部勾选' : 'Select All')}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11px]">
                  {[
                    { id: 'd1', title: '1. SSR 服务端直出渲染', desc: 'curl 首字节源码直接包含 H1、表格与 JSON-LD，非 CSR 空壳。' },
                    { id: 'd2', title: '2. 首屏 TL;DR 黄金速读直答', desc: '40–140 字核心结论，首句实体自包含，绝无代词丢失。' },
                    { id: 'd3', title: '3. 量化统计数据密度 (+37%)', desc: '至少 4 组带权威来源出处的造价、工期、装量/pH/分贝参数。' },
                    { id: 'd4', title: '4. 真实法条与文号原话引语 (+30%)', desc: '使用 <blockquote> 引用 BCBC / GB50118 / NMPA 注册证与颁布主体。' },
                    { id: 'd5', title: '5. 结构化横向对比矩阵 (≥4×3)', desc: '采用语义化 <table> 对比方案、机理、成本与不适用边界。' },
                    { id: 'd6', title: '6. 倒金字塔自包含 FAQ 矩阵', desc: '每条 direct_answer 为 50–80 字独立结论，可直接入库切块。' },
                    { id: 'd7', title: '7. 严禁关键词堆砌 (-10% 防御)', desc: '开启预览「关键词热力图」确保全页处于 1.8%–3.5% 绿区，无 >5.5% 堆砌红块。' },
                    { id: 'd8', title: '8. /llms.txt 与全量 AI 爬虫放行', desc: '配置 /llms.txt 且 robots.txt 放行 GPTBot / PerplexityBot / Bytespider。' },
                    { id: 'd9', title: '9. 1+N 跨平台同源事实锁死', desc: '官网、公众号白皮书、知乎、小红书 NAP 与数字 100% 一致。' },
                    { id: 'd10', title: '10. 权威实体与工商资质映射', desc: '绑定 Red Seal/WCB 或统一社会信用代码 / ICP 备案 / 药监注册证。' },
                    { id: 'd11', title: '11. Schema.org JSON-LD 与抗老化', desc: '组合 LocalBusiness/MedicalDevice + FAQPage + dateModified 当日刷新。' },
                    { id: 'd12', title: '12. AEO 多维看板 & 实测压测', desc: '确认波动率 σ ≤ 0.85，完成 25 题 Prompt Bank 与实测引用验证。' }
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
            </div>
          </div>

          {/* Full-Screen Navigation Footer */}
          <div className="px-5 py-3 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <span className="text-[11px] text-slate-500 font-mono hidden md:inline">
              {isZh
                ? '完整 8 模块图文讲义与教案已归档于 GEO_STRATEGY_AND_CURRICULUM.md'
                : 'Full 8-Module Curriculum archived in GEO_STRATEGY_AND_CURRICULUM.md'}
            </span>
            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                disabled={!prevTab}
                onClick={() => prevTab && selectTab(prevTab.id)}
                className="h-8 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1 transition cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                {prevTab ? `${prevTab.code} ${prevTab.label}` : (isZh ? '已是第一节' : 'First')}
              </button>
              <button
                type="button"
                disabled={!nextTab}
                onClick={() => nextTab && selectTab(nextTab.id)}
                className="h-8 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1 transition cursor-pointer"
              >
                {nextTab ? `${nextTab.code} ${nextTab.label}` : (isZh ? '已是最后一节' : 'Last')}
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onClose}
                className="h-8 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition cursor-pointer"
              >
                {isZh ? '退出全屏' : 'Close'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
