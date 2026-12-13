import React from 'react';
import { Flame, AlertTriangle, CheckCircle2, Info, Search, Eye } from 'lucide-react';
import {
  BlockDensityAnalysis,
  HeatmapTier,
  OverallHeatmapSummary,
  TrackedKeyword,
  analyzeBlockDensity,
  segmentTextByKeywords
} from '../utils/seoHeatmap';

export type KeywordScopeFilter = 'all' | 'primary' | string;

interface HeatmapControlBarProps {
  uiLang: 'zh' | 'en';
  summary: OverallHeatmapSummary;
  allKeywords: TrackedKeyword[];
  selectedScope: KeywordScopeFilter;
  onSelectScope: (scope: KeywordScopeFilter) => void;
  customKeyword: string;
  onCustomKeywordChange: (val: string) => void;
  highlightSpans: boolean;
  onToggleHighlightSpans: () => void;
}

const TIER_STYLES: Record<
  HeatmapTier,
  {
    wrapper: string;
    stripe: string;
    badge: string;
    mark: string;
    labelZh: string;
    labelEn: string;
  }
> = {
  none: {
    wrapper: 'bg-slate-200/20 border-slate-300/60',
    stripe: 'border-l-slate-300',
    badge: 'bg-slate-700 text-slate-100 border-slate-600',
    mark: 'bg-slate-200 text-slate-900',
    labelZh: '无命中',
    labelEn: '0% Match'
  },
  low: {
    wrapper: 'bg-sky-500/10 border-sky-400/55',
    stripe: 'border-l-sky-500',
    badge: 'bg-sky-700 text-white border-sky-500',
    mark: 'bg-sky-200/90 text-sky-950 ring-1 ring-sky-400/60',
    labelZh: '低密自然',
    labelEn: 'Low'
  },
  optimal: {
    wrapper: 'bg-emerald-500/12 border-emerald-500/70',
    stripe: 'border-l-emerald-500',
    badge: 'bg-emerald-700 text-white border-emerald-500',
    mark: 'bg-emerald-200/90 text-emerald-950 ring-1 ring-emerald-500/60',
    labelZh: '黄金区间',
    labelEn: 'Optimal'
  },
  warning: {
    wrapper: 'bg-amber-500/18 border-amber-500/80',
    stripe: 'border-l-amber-500',
    badge: 'bg-amber-600 text-white border-amber-400',
    mark: 'bg-amber-300/90 text-amber-950 ring-1 ring-amber-500/70',
    labelZh: '偏高预警',
    labelEn: 'Elevated'
  },
  stuffing: {
    wrapper: 'bg-rose-500/22 border-rose-500 ring-2 ring-rose-500/25',
    stripe: 'border-l-rose-600',
    badge: 'bg-rose-600 text-white border-rose-400 animate-pulse',
    mark: 'bg-rose-300 text-rose-950 font-bold ring-1 ring-rose-600',
    labelZh: '堆砌高危 (-10%)',
    labelEn: 'Stuffing Risk (-10%)'
  }
};

export const HeatmapControlBar: React.FC<HeatmapControlBarProps> = ({
  uiLang,
  summary,
  allKeywords,
  selectedScope,
  onSelectScope,
  customKeyword,
  onCustomKeywordChange,
  highlightSpans,
  onToggleHighlightSpans
}) => {
  const isZh = uiLang === 'zh';

  const statusTone =
    summary.stuffingBlocks > 0
      ? 'text-rose-300 bg-rose-950/60 border-rose-700/70'
      : summary.warningBlocks > 0
      ? 'text-amber-300 bg-amber-950/60 border-amber-700/70'
      : 'text-emerald-300 bg-emerald-950/60 border-emerald-700/70';

  return (
    <div className="bg-slate-950 border-b border-slate-800 px-4 py-3 space-y-2.5 shrink-0">
      {/* Top Row: Title + Legend + Summary Counters */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-500 to-rose-600 flex items-center justify-center shadow">
            <Flame className="w-3.5 h-3.5 text-white" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-white flex items-center gap-2">
              <span>{isZh ? 'SEO 关键词密度热力图叠加层' : 'SEO Keyword Density Heatmap Overlay'}</span>
              <span className={`px-2 py-0.5 rounded-md border font-mono text-[10px] ${statusTone}`}>
                {isZh ? '全页平均' : 'Avg'}: {summary.overallDensityPct}%
              </span>
            </div>
            <p className="text-[10px] text-slate-400">
              {isZh
                ? '检测普林斯顿 arXiv:2311.09735 Keyword Stuffing（>3.5% 触发重排预警，>5.5% 高危降权）'
                : 'Princeton arXiv:2311.09735 Keyword Stuffing check (>3.5% warning, >5.5% -10% rerank penalty)'}
            </p>
          </div>
        </div>

        {/* Summary Counters + Inline Highlight Toggle */}
        <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
          <span
            className={`px-2 py-1 rounded-md border flex items-center gap-1 ${
              summary.stuffingBlocks > 0
                ? 'bg-rose-950/80 border-rose-700 text-rose-300 font-bold'
                : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            <AlertTriangle className="w-3 h-3 text-rose-400" />
            {isZh ? `高危块 ${summary.stuffingBlocks}` : `Stuffing: ${summary.stuffingBlocks}`}
          </span>
          <span
            className={`px-2 py-1 rounded-md border flex items-center gap-1 ${
              summary.warningBlocks > 0
                ? 'bg-amber-950/70 border-amber-700 text-amber-300'
                : 'bg-slate-900 border-slate-800 text-slate-400'
            }`}
          >
            {isZh ? `预警块 ${summary.warningBlocks}` : `Warning: ${summary.warningBlocks}`}
          </span>
          <span className="px-2 py-1 rounded-md border bg-emerald-950/50 border-emerald-800/70 text-emerald-300 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            {isZh ? `黄金块 ${summary.optimalBlocks}` : `Optimal: ${summary.optimalBlocks}`}
          </span>
          <button
            type="button"
            onClick={onToggleHighlightSpans}
            className={`px-2.5 py-1 rounded-md border font-sans font-semibold flex items-center gap-1 transition cursor-pointer ${
              highlightSpans
                ? 'bg-indigo-600 border-indigo-500 text-white'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>{isZh ? '词组高亮' : 'Highlight Terms'}</span>
          </button>
        </div>
      </div>

      {/* Second Row: Intensity Color Scale Legend + Top Repeated Term */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[10px]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-slate-500 font-semibold">
            {isZh ? '密度色阶：' : 'Intensity Scale:'}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <span className="w-2.5 h-2.5 rounded-sm bg-slate-500/40 border border-slate-400" />
            0%
          </span>
          <span className="inline-flex items-center gap-1 text-sky-300">
            <span className="w-2.5 h-2.5 rounded-sm bg-sky-500/45 border border-sky-400" />
            0.1–1.8% ({isZh ? '低密' : 'Low'})
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-300">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500/50 border border-emerald-400" />
            1.8–3.5% ({isZh ? '黄金' : 'Optimal'})
          </span>
          <span className="inline-flex items-center gap-1 text-amber-300">
            <span className="w-2.5 h-2.5 rounded-sm bg-amber-500/55 border border-amber-400" />
            3.5–5.5% ({isZh ? '预警' : 'Warning'})
          </span>
          <span className="inline-flex items-center gap-1 text-rose-300 font-semibold">
            <span className="w-2.5 h-2.5 rounded-sm bg-rose-500/65 border border-rose-400" />
            &gt;5.5% ({isZh ? '堆砌风险' : 'Stuffing'})
          </span>
        </div>

        {summary.topTerm && (
          <div className="text-slate-400 font-mono flex items-center gap-1">
            <Info className="w-3 h-3 text-indigo-400" />
            <span>{isZh ? '最高频词：' : 'Top Hit:'}</span>
            <strong className="text-indigo-300">{summary.topTerm.term}</strong>
            <span>×{summary.topTerm.count}</span>
          </div>
        )}
      </div>

      {/* Third Row: Keyword Filter Chips + Custom Keyword Probe */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-900">
        <button
          type="button"
          onClick={() => {
            onCustomKeywordChange('');
            onSelectScope('all');
          }}
          className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border transition cursor-pointer ${
            !customKeyword && selectedScope === 'all'
              ? 'bg-indigo-600 border-indigo-500 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          {isZh ? `全部跟踪词 (${allKeywords.length})` : `All Keywords (${allKeywords.length})`}
        </button>
        <button
          type="button"
          onClick={() => {
            onCustomKeywordChange('');
            onSelectScope('primary');
          }}
          className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border transition cursor-pointer ${
            !customKeyword && selectedScope === 'primary'
              ? 'bg-violet-600 border-violet-500 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
          }`}
        >
          {isZh ? '仅主核心词' : 'Primary Only'}
        </button>

        {allKeywords.slice(0, 6).map((kw) => {
          const isActive = !customKeyword && selectedScope === kw.term;
          return (
            <button
              key={kw.term}
              type="button"
              onClick={() => {
                onCustomKeywordChange('');
                onSelectScope(kw.term);
              }}
              className={`px-2 py-0.5 rounded-md text-[10px] border transition cursor-pointer truncate max-w-[160px] ${
                isActive
                  ? 'bg-amber-600 border-amber-500 text-white font-semibold'
                  : kw.kind === 'primary'
                  ? 'bg-slate-900 border-indigo-900/60 text-indigo-300 hover:border-indigo-700'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
              title={kw.term}
            >
              {kw.kind === 'primary' ? '★ ' : ''}
              {kw.term}
            </button>
          );
        })}

        <div className="relative ml-auto min-w-[150px] flex-1 sm:flex-initial">
          <Search className="w-3 h-3 text-slate-500 absolute left-2 top-1.5" />
          <input
            type="text"
            value={customKeyword}
            onChange={(e) => onCustomKeywordChange(e.target.value)}
            placeholder={isZh ? '探测任意词密度...' : 'Probe custom keyword...'}
            className="w-full h-6 pl-6 pr-2 bg-slate-900 border border-slate-800 rounded-md text-[10px] text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>
    </div>
  );
};

interface HeatmapBlockProps {
  enabled: boolean;
  text: string;
  blockName: string;
  keywords: TrackedKeyword[];
  uiLang: 'zh' | 'en';
  compact?: boolean;
  className?: string;
  children: React.ReactNode;
}

export const HeatmapBlock: React.FC<HeatmapBlockProps> = ({
  enabled,
  text,
  blockName,
  keywords,
  uiLang,
  compact = false,
  className = '',
  children
}) => {
  if (!enabled) {
    return <>{children}</>;
  }

  const analysis: BlockDensityAnalysis = analyzeBlockDensity(text, keywords);
  const style = TIER_STYLES[analysis.tier];
  const isZh = uiLang === 'zh';

  return (
    <div
      className={`relative group rounded-xl border border-l-4 transition-all ${style.wrapper} ${style.stripe} ${
        compact ? 'p-1.5' : 'p-2'
      } ${className}`}
    >
      {/* Top-right Density Pill */}
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-700 bg-white/85 px-1.5 py-0.5 rounded border border-slate-300/60">
          {blockName}
        </span>
        <span
          className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-bold border shadow-sm inline-flex items-center gap-1 tabular-nums ${style.badge}`}
        >
          <span>{analysis.densityPct}%</span>
          <span>·</span>
          <span>
            {analysis.matchCount} {isZh ? '次' : analysis.matchCount === 1 ? 'hit' : 'hits'}
          </span>
          <span>·</span>
          <span>{isZh ? style.labelZh : style.labelEn}</span>
        </span>
      </div>

      {children}

      {/* Hover / inline term breakdown footer when matches exist */}
      {analysis.hits.length > 0 && (
        <div className="mt-1.5 pt-1 border-t border-slate-900/10 flex flex-wrap items-center gap-1 text-[9px] font-mono text-slate-700">
          {analysis.hits.slice(0, 4).map((hit) => (
            <span
              key={hit.term}
              className="px-1.5 py-0.2 bg-white/80 border border-slate-300/70 rounded text-slate-800"
            >
              {hit.term} ×{hit.count}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

interface HighlightedHeatmapTextProps {
  text: string;
  enabled: boolean;
  keywords: TrackedKeyword[];
  blockTier?: HeatmapTier;
}

export const HighlightedHeatmapText: React.FC<HighlightedHeatmapTextProps> = ({
  text,
  enabled,
  keywords,
  blockTier
}) => {
  if (!enabled || !text || keywords.length === 0) {
    return <>{text}</>;
  }

  const segments = segmentTextByKeywords(text, keywords);
  const analysis = blockTier ? null : analyzeBlockDensity(text, keywords);
  const tier = blockTier || analysis?.tier || 'low';
  const markClass = TIER_STYLES[tier === 'none' ? 'low' : tier].mark;

  return (
    <>
      {segments.map((seg, idx) =>
        seg.matchedKeyword ? (
          <mark
            key={idx}
            className={`px-0.5 rounded-sm ${markClass}`}
            title={`${seg.matchedKeyword.term} (${seg.matchedKeyword.kind})`}
          >
            {seg.text}
          </mark>
        ) : (
          <React.Fragment key={idx}>{seg.text}</React.Fragment>
        )
      )}
    </>
  );
};
