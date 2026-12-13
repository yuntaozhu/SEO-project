import { GEOPayload } from '../types';

export type HeatmapTier = 'none' | 'low' | 'optimal' | 'warning' | 'stuffing';

export interface TrackedKeyword {
  term: string;
  kind: 'primary' | 'secondary' | 'custom';
  weight: number;
}

export interface KeywordHitDetail {
  term: string;
  kind: TrackedKeyword['kind'];
  count: number;
  weightContribution: number;
}

export interface BlockDensityAnalysis {
  densityPct: number;
  matchCount: number;
  lexicalUnits: number;
  matchedUnits: number;
  tier: HeatmapTier;
  hits: KeywordHitDetail[];
}

export interface OverallHeatmapSummary {
  overallDensityPct: number;
  overallTier: HeatmapTier;
  totalBlocks: number;
  stuffingBlocks: number;
  warningBlocks: number;
  optimalBlocks: number;
  totalHits: number;
  topTerm: { term: string; count: number } | null;
}

export function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Counts lexical units consistently across English, Chinese, and bilingual text:
 * - Each CJK character counts as 0.5 units (approx. 2 chars per semantic word)
 * - Each Latin/alphanumeric token counts as 1.0 unit
 */
export function countLexicalUnits(text: string): number {
  if (!text || !text.trim()) return 0;
  const cjkMatches = text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || [];
  const withoutCjk = text.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ');
  const latinMatches = withoutCjk.match(/[a-zA-Z0-9]+(?:['’.-][a-zA-Z0-9]+)*/g) || [];
  return Number((cjkMatches.length * 0.5 + latinMatches.length).toFixed(2));
}

export function extractTrackedKeywords(
  payload: GEOPayload | null | undefined,
  customKeyword?: string
): TrackedKeyword[] {
  const map = new Map<string, TrackedKeyword>();

  if (customKeyword && customKeyword.trim().length > 0) {
    const clean = customKeyword.trim();
    map.set(clean.toLowerCase(), {
      term: clean,
      kind: 'custom',
      weight: Math.max(0.5, countLexicalUnits(clean))
    });
    return Array.from(map.values());
  }

  if (!payload) return [];

  (payload.articles || []).forEach((art) => {
    const pk = art.primary_keyword?.trim();
    if (pk) {
      const key = pk.toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          term: pk,
          kind: 'primary',
          weight: Math.max(0.5, countLexicalUnits(pk))
        });
      }
    }

    (art.secondary_keywords || []).forEach((sk) => {
      const clean = sk.trim();
      if (clean) {
        const key = clean.toLowerCase();
        if (!map.has(key)) {
          map.set(key, {
            term: clean,
            kind: 'secondary',
            weight: Math.max(0.5, countLexicalUnits(clean))
          });
        }
      }
    });
  });

  // Fallback if articles didn't declare explicit keywords
  if (map.size === 0 && payload.site_name) {
    const clean = payload.site_name.trim();
    map.set(clean.toLowerCase(), {
      term: clean,
      kind: 'primary',
      weight: Math.max(0.5, countLexicalUnits(clean))
    });
  }

  return Array.from(map.values());
}

export function classifyDensityTier(densityPct: number, matchCount: number): HeatmapTier {
  if (matchCount === 0 || densityPct <= 0) return 'none';
  if (densityPct < 1.8) return 'low';
  if (densityPct <= 3.5) return 'optimal';
  if (densityPct <= 5.5) return 'warning';
  return 'stuffing';
}

export interface TextMatchSegment {
  text: string;
  matchedKeyword: TrackedKeyword | null;
}

/**
 * Splits a string into non-overlapping matched keyword segments (longest match first)
 * so both highlighting and density math use the exact same non-overlapping spans.
 */
export function segmentTextByKeywords(
  text: string,
  keywords: TrackedKeyword[]
): TextMatchSegment[] {
  if (!text) return [];
  const validKeywords = keywords
    .filter((k) => k.term.trim().length > 0)
    .sort((a, b) => b.term.length - a.term.length);

  if (validKeywords.length === 0) {
    return [{ text, matchedKeyword: null }];
  }

  const pattern = validKeywords.map((k) => escapeRegExp(k.term.trim())).join('|');
  const regex = new RegExp(`(${pattern})`, 'gi');
  const keywordLookup = new Map<string, TrackedKeyword>();
  validKeywords.forEach((k) => keywordLookup.set(k.term.trim().toLowerCase(), k));

  const segments: TextMatchSegment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: text.slice(lastIndex, match.index), matchedKeyword: null });
    }
    const matchedText = match[0];
    const kw = keywordLookup.get(matchedText.toLowerCase()) || null;
    segments.push({ text: matchedText, matchedKeyword: kw });
    lastIndex = match.index + matchedText.length;

    if (regex.lastIndex === match.index) {
      regex.lastIndex++;
    }
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), matchedKeyword: null });
  }

  return segments;
}

export function analyzeBlockDensity(
  text: string,
  keywords: TrackedKeyword[]
): BlockDensityAnalysis {
  const cleanText = text || '';
  const lexicalUnits = countLexicalUnits(cleanText);

  if (!cleanText.trim() || lexicalUnits <= 0 || keywords.length === 0) {
    return {
      densityPct: 0,
      matchCount: 0,
      lexicalUnits,
      matchedUnits: 0,
      tier: 'none',
      hits: []
    };
  }

  const segments = segmentTextByKeywords(cleanText, keywords);
  const hitMap = new Map<string, KeywordHitDetail>();
  let matchCount = 0;
  let matchedUnits = 0;

  segments.forEach((seg) => {
    if (!seg.matchedKeyword) return;
    matchCount += 1;
    const unitWeight = Math.max(0.5, countLexicalUnits(seg.text));
    matchedUnits += unitWeight;

    const key = seg.matchedKeyword.term.toLowerCase();
    const prev = hitMap.get(key);
    if (prev) {
      prev.count += 1;
      prev.weightContribution += unitWeight;
    } else {
      hitMap.set(key, {
        term: seg.matchedKeyword.term,
        kind: seg.matchedKeyword.kind,
        count: 1,
        weightContribution: unitWeight
      });
    }
  });

  const densityPct =
    lexicalUnits > 0 ? Number(Math.min(100, (matchedUnits / lexicalUnits) * 100).toFixed(1)) : 0;
  const tier = classifyDensityTier(densityPct, matchCount);
  const hits = Array.from(hitMap.values()).sort((a, b) => b.count - a.count);

  return {
    densityPct,
    matchCount,
    lexicalUnits,
    matchedUnits: Number(matchedUnits.toFixed(1)),
    tier,
    hits
  };
}

export function computeOverallHeatmapSummary(
  payload: GEOPayload | null | undefined,
  keywords: TrackedKeyword[]
): OverallHeatmapSummary {
  if (!payload) {
    return {
      overallDensityPct: 0,
      overallTier: 'none',
      totalBlocks: 0,
      stuffingBlocks: 0,
      warningBlocks: 0,
      optimalBlocks: 0,
      totalHits: 0,
      topTerm: null
    };
  }

  const blocks: string[] = [
    `${payload.meta_title || ''} ${payload.meta_description || ''}`,
    payload.tldr_summary || '',
    ...(payload.key_statistics || []).map((s) => `${s.metric} ${s.value} ${s.source_anchor}`),
    ...(payload.comparison_table
      ? [
          [
            ...(payload.comparison_table.headers || []),
            ...(payload.comparison_table.rows || []).flat()
          ].join(' ')
        ]
      : []),
    ...(payload.articles || []).flatMap((art) => [
      art.title,
      ...art.content
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
    ]),
    ...(payload.faq || []).map((f) => `${f.question} ${f.direct_answer} ${f.detailed_answer}`)
  ].filter((b) => b.trim().length > 0);

  let totalUnits = 0;
  let totalMatchedUnits = 0;
  let totalHits = 0;
  let stuffingBlocks = 0;
  let warningBlocks = 0;
  let optimalBlocks = 0;
  const termCounts = new Map<string, { term: string; count: number }>();

  blocks.forEach((blk) => {
    const analysis = analyzeBlockDensity(blk, keywords);
    totalUnits += analysis.lexicalUnits;
    totalMatchedUnits += analysis.matchedUnits;
    totalHits += analysis.matchCount;
    if (analysis.tier === 'stuffing') stuffingBlocks += 1;
    else if (analysis.tier === 'warning') warningBlocks += 1;
    else if (analysis.tier === 'optimal') optimalBlocks += 1;

    analysis.hits.forEach((h) => {
      const k = h.term.toLowerCase();
      const prev = termCounts.get(k);
      if (prev) prev.count += h.count;
      else termCounts.set(k, { term: h.term, count: h.count });
    });
  });

  const overallDensityPct =
    totalUnits > 0 ? Number(Math.min(100, (totalMatchedUnits / totalUnits) * 100).toFixed(1)) : 0;
  const overallTier = classifyDensityTier(overallDensityPct, totalHits);

  let topTerm: { term: string; count: number } | null = null;
  termCounts.forEach((v) => {
    if (!topTerm || v.count > topTerm.count) {
      topTerm = v;
    }
  });

  return {
    overallDensityPct,
    overallTier,
    totalBlocks: blocks.length,
    stuffingBlocks,
    warningBlocks,
    optimalBlocks,
    totalHits,
    topTerm
  };
}
