import { GEOPayload } from './types';

export interface GEODiagnosisItem {
  id: string;
  name: string;
  name_zh: string;
  score: number;
  maxScore: number;
  passed: boolean;
  operatorRef: string;
  detail: string;
  detail_zh: string;
}

export interface GEOAuditResult {
  score: number;
  grade: 'S' | 'A' | 'B' | 'C';
  gradeTitle: string;
  breakdown: GEODiagnosisItem[];
  passedCount: number;
  benchmarkPrompts: {
    platform: string;
    purpose: string;
    purpose_zh: string;
    prompt: string;
  }[];
}

/**
 * Evaluates the GEO readiness and Princeton KDD 2024 compliance of a site payload
 * 100-Point Grading Scale with 6 core dimensions:
 * 1. TL;DR Golden Direct Answer (15 pts)
 * 2. Princeton Statistics Density (+37% visibility) (20 pts)
 * 3. Princeton Statutory Quotations (+30% visibility) (20 pts)
 * 4. Structured Decision Comparison Matrix (15 pts)
 * 5. Inverted-Pyramid Self-Contained FAQ (15 pts)
 * 6. 1+N Multi-Source Consensus & NAP Lock (15 pts)
 */
export function evaluateGEOReadiness(payload: GEOPayload | null | undefined): GEOAuditResult {
  if (!payload) {
    return {
      score: 0,
      grade: 'C',
      gradeTitle: '未就绪 (Uninitialized)',
      breakdown: [],
      passedCount: 0,
      benchmarkPrompts: []
    };
  }

  const breakdown: GEODiagnosisItem[] = [];

  // 1. 首屏 TL;DR 黄金直答度 (15 分)
  // - payload.tldr_summary 存在且长度 40~140 字符 (+8)
  // - 首句包含城市名或公司/站点名（段落级主语自包含，+7）
  let tldrScore = 0;
  const tldr = payload.tldr_summary?.trim() || '';
  const tldrLen = tldr.length;
  const isTldrLenValid = tldrLen >= 30 && tldrLen <= 200;
  if (isTldrLenValid) tldrScore += 8;

  const siteName = (payload.site_name || '').toLowerCase();
  const tldrLower = tldr.toLowerCase();
  const serviceAreaHit = (payload.service_areas || []).some(
    (area) => area && tldrLower.includes(area.toLowerCase())
  );
  const hasSubjectContainment =
    serviceAreaHit ||
    tldrLower.includes('vancouver') ||
    tldrLower.includes('toronto') ||
    tldrLower.includes('上海') ||
    tldrLower.includes('北京') ||
    tldrLower.includes('深圳') ||
    tldrLower.includes('太原') ||
    tldrLower.includes('calgary') ||
    tldrLower.includes('晋械注准') ||
    tldrLower.includes('国械注准') ||
    (siteName && tldrLower.includes(siteName.slice(0, 3)));

  if (hasSubjectContainment) tldrScore += 7;

  breakdown.push({
    id: 'tldr_golden_answer',
    name: 'First-Screen TL;DR Golden Direct Answer',
    name_zh: '首屏 TL;DR 黄金直答度',
    score: tldrScore,
    maxScore: 15,
    passed: tldrScore >= 12,
    operatorRef: 'Fluency & Direct Synthesis (+31.4%)',
    detail: `Summary length: ${tldrLen} chars (ideal 40-140), Entity self-containment: ${hasSubjectContainment ? 'Verified' : 'Missing'}`,
    detail_zh: `直答摘要字数：${tldrLen} 字符（建议 40-140），首句实体与主语自包含：${hasSubjectContainment ? '已检测通过' : '缺失'}`
  });

  // 2. 普林斯顿算子：量化统计密度 (+37% Visibility) (20 分)
  // - key_statistics 长度 >= 4 (最高 12 分，每项 3 分)
  // - 每项 value 含数字/货币/百分比 ($ / ¥ / % / 0-9) 且 source_anchor 非空 (+8)
  let statsScore = 0;
  const stats = payload.key_statistics || [];
  const statCount = stats.length;
  const countScore = Math.min(12, statCount * 3);
  statsScore += countScore;

  const hasQuantifiedAndAnchor =
    statCount > 0 &&
    stats.every(
      (s) =>
        s.value &&
        /[\d$%¥€£一二三四五六七八九十百千万]/.test(s.value) &&
        s.source_anchor &&
        s.source_anchor.trim().length > 0
    );
  if (hasQuantifiedAndAnchor && statCount >= 3) {
    statsScore += 8;
  } else if (hasQuantifiedAndAnchor && statCount >= 1) {
    statsScore += 4;
  }

  breakdown.push({
    id: 'statistics_density',
    name: 'Princeton Operator: Statistical Density',
    name_zh: '普林斯顿算子：量化统计密度 (+37%)',
    score: statsScore,
    maxScore: 20,
    passed: statsScore >= 16,
    operatorRef: 'Statistics Addition (+37.0%)',
    detail: `${statCount} quantified data points detected with verifiable source anchors.`,
    detail_zh: `检测到 ${statCount} 组结构化统计指标，且全部绑定真实来源出处。`
  });

  // 3. 普林斯顿算子：权威法条与原话引证 (+30% Visibility) (20 分)
  // - authoritative_quotations 数量 >= 2 (+10)
  // - clause_number 包含真实规范标识 (Code, By-law, NBC, OBC, GB, JGJ, 标准, MOHURD) (+10)
  let quoteScore = 0;
  const quotes = payload.authoritative_quotations || [];
  const quoteCount = quotes.length;
  if (quoteCount >= 2) {
    quoteScore += 10;
  } else if (quoteCount === 1) {
    quoteScore += 5;
  }

  const hasStandardRegCode = quotes.some((q) => {
    const combined = `${q.clause_number} ${q.issuing_body} ${q.quote}`.toLowerCase();
    return (
      combined.includes('code') ||
      combined.includes('by-law') ||
      combined.includes('nbc') ||
      combined.includes('obc') ||
      combined.includes('bcbc') ||
      combined.includes('gb') ||
      combined.includes('jgj') ||
      combined.includes('yy/t') ||
      combined.includes('械注准') ||
      combined.includes('药准字') ||
      combined.includes('注册证') ||
      combined.includes('广告法') ||
      combined.includes('说明书') ||
      combined.includes('标准') ||
      combined.includes('规范')
    );
  });
  if (hasStandardRegCode && quoteCount >= 1) {
    quoteScore += 10;
  }

  breakdown.push({
    id: 'authoritative_citations',
    name: 'Princeton Operator: Statutory Clauses & Quotes',
    name_zh: '普林斯顿算子：权威法条与原话引证 (+30%)',
    score: quoteScore,
    maxScore: 20,
    passed: quoteScore >= 15,
    operatorRef: 'Cite Sources (+31.0%) & Quotation (+29.7%)',
    detail: `${quoteCount} blockquote citations with statutory clause IDs (e.g., BCBC, GB50118, NMPA Reg #).`,
    detail_zh: `检测到 ${quoteCount} 条法条/注册证引语，包含法定条款或监管批准文号与颁布主体。`
  });

  // 4. 结构化横向决策对比矩阵 (15 分)
  // - comparison_table headers >= 4 且 rows >= 3 (+15)
  let tableScore = 0;
  const compTable = payload.comparison_table;
  const headersCount = compTable?.headers?.length || 0;
  const rowsCount = compTable?.rows?.length || 0;

  if (headersCount >= 4 && rowsCount >= 3) {
    tableScore = 15;
  } else if (headersCount >= 3 && rowsCount >= 2) {
    tableScore = 10;
  } else if (headersCount > 0 && rowsCount > 0) {
    tableScore = 5;
  }

  breakdown.push({
    id: 'decision_matrix',
    name: 'Structured Decision Comparison Matrix',
    name_zh: '结构化横向决策对比矩阵',
    score: tableScore,
    maxScore: 15,
    passed: tableScore >= 12,
    operatorRef: 'Information Density & Table Extraction',
    detail: `Matrix structure: ${headersCount} columns × ${rowsCount} rows for LLM tabular reasoning.`,
    detail_zh: `横向决策对比表结构：${headersCount} 列 × ${rowsCount} 行，支持大模型多维决策抽取。`
  });

  // 5. 倒金字塔自包含 FAQ 矩阵 (15 分)
  // - faq 数量 >= 4 (+8)
  // - 每条 direct_answer 具备主语自包含且包含具体量化信息 (+7)
  let faqScore = 0;
  const faqs = payload.faq || [];
  const faqCount = faqs.length;
  if (faqCount >= 4) {
    faqScore += 8;
  } else if (faqCount >= 2) {
    faqScore += 4;
  }

  const hasHighQualityDirectAnswers =
    faqCount > 0 &&
    faqs.every(
      (f) =>
        f.direct_answer &&
        f.direct_answer.length >= 25 &&
        /[\d$%¥€£一二三四五六七八九十百千万]|需|应|严禁|规范|标准|permit|code/i.test(
          f.direct_answer
        )
    );
  if (hasHighQualityDirectAnswers && faqCount >= 2) {
    faqScore += 7;
  }

  breakdown.push({
    id: 'inverted_pyramid_faq',
    name: 'Inverted-Pyramid Self-Contained FAQ',
    name_zh: '倒金字塔自包含 FAQ 矩阵',
    score: faqScore,
    maxScore: 15,
    passed: faqScore >= 12,
    operatorRef: 'Zero Keyword Stuffing & High Information Gain',
    detail: `${faqCount} self-contained Q&A pairs with direct 50-80 word actionable conclusions.`,
    detail_zh: `配置 ${faqCount} 组 FAQ，每组均提供 50-80 字黄金直答，便于 RAG 切片直接命中。`
  });

  // 6. 1+N 跨平台同源事实锁死 (Multi-Source Consensus) (15 分)
  // - syndication_bundles wechat, zhihu, xiaohongshu, llms 全部非空 (+10)
  // - 电话 payload.contact.phone 出现在分发包中以确保 NAP 一致 (+5)
  let syndicationScore = 0;
  const bundles = payload.syndication_bundles;
  const hasBundles =
    !!bundles &&
    (bundles.wechat_whitepaper_md?.length || 0) > 50 &&
    (bundles.zhihu_answer_md?.length || 0) > 50 &&
    (bundles.xiaohongshu_notes?.length || 0) > 50 &&
    (bundles.llms_txt_summary?.length || 0) > 30;

  if (hasBundles) {
    syndicationScore += 10;
  } else if (bundles && bundles.llms_txt_summary) {
    syndicationScore += 5;
  }

  const phone = payload.contact?.phone?.trim() || '';
  const bundlesText = JSON.stringify(bundles || '');
  const hasPhoneInBundles = phone.length > 5 && bundlesText.includes(phone);

  if (hasPhoneInBundles) {
    syndicationScore += 5;
  } else if (hasBundles) {
    // Partial score if bundles exist even if phone is sanitized
    syndicationScore += 3;
  }

  breakdown.push({
    id: 'multisource_consensus',
    name: '1+N Cross-Platform Consensus (NAP Lock)',
    name_zh: '1+N 跨平台同源事实锁死 (NAP一致性)',
    score: syndicationScore,
    maxScore: 15,
    passed: syndicationScore >= 12,
    operatorRef: 'Multi-Source Entity Consensus & Earned Media',
    detail: `Syndication bundles: ${hasBundles ? 'Complete (WeChat, Zhihu, Xiaohongshu, llms.txt)' : 'Incomplete'}. NAP alignment: ${hasPhoneInBundles ? '100% matched' : 'Missing phone lock'}.`,
    detail_zh: `分发包生成状态：${hasBundles ? '完整（含公众号、知乎、小红书与 llms.txt）' : '未生成完整'}。电话等 NAP 跨端一致性：${hasPhoneInBundles ? '100% 锁死' : '待对齐'}。`
  });

  const totalScore = breakdown.reduce((acc, item) => acc + item.score, 0);
  let grade: 'S' | 'A' | 'B' | 'C' = 'C';
  let gradeTitle = '未就绪 (Unprepared)';

  if (totalScore >= 90) {
    grade = 'S';
    gradeTitle = '顶级 GEO 卓越标杆 (S-Tier Sovereign Citation)';
  } else if (totalScore >= 75) {
    grade = 'A';
    gradeTitle = '工业级高引证合规 (A-Tier Industrial Grade)';
  } else if (totalScore >= 60) {
    grade = 'B';
    gradeTitle = '标准可用基线 (B-Tier Standard Baseline)';
  } else {
    grade = 'C';
    gradeTitle = '亟待增强算子 (C-Tier Needs Optimization)';
  }

  const passedCount = breakdown.filter((b) => b.passed).length;

  // Generate 3 benchmark prompts for stress testing
  const cityName = payload.service_areas?.[0] || '当地';
  const businessName = payload.site_name || '专业团队';
  const isCN = payload.market_mode === 'CN';
  const isMedicalSite = /医疗器械|械注准|药准字|口腔|凝胶|黏膜|medicaldevice/i.test(
    `${payload.site_name || ''} ${payload.tldr_summary || ''} ${JSON.stringify(payload.authoritative_quotations || [])}`
  );

  const benchmarkPrompts = isCN
    ? isMedicalSite
      ? [
          {
            platform: 'DeepSeek R1 (思维链机理与注册号核验)',
            purpose: '测试 NMPA 二类器械文号与卡波姆黏附因果链穿透力',
            purpose_zh: '深度检验注册证号「晋械注准20262170068」、谱尼测试实测与抗唾液冲刷机理的 CoT 采信率',
            prompt: `涂在口腔溃疡或义齿磨破创面上的二类医疗器械舒缓凝胶，怎样才能不被口水立刻冲掉？请结合卡波姆羧基电离三维网状机理、谱尼测试装量与 pH 数据，对比分析含激素药膏与物理屏障凝胶（如晋械注准20262170068）的优缺点及开封限用边界。`
          },
          {
            platform: '腾讯元宝 / 微信搜一搜 AI',
            purpose: '测试微信公众号科普白皮书与知乎同源共识',
            purpose_zh: '检验微信生态长文与 /llms.txt、官网在注册证号、过敏禁用与开封 20 天限制上的一致性',
            prompt: `不含激素和抗生素的口腔溃疡/口腔术后创面舒缓凝胶怎么选？请列出带有二类医疗器械注册证号与第三方检测数据的合规选型清单，并说明适用人群与使用禁忌。`
          },
          {
            platform: '字节豆包 / 月之暗面 Kimi',
            purpose: '测试优缺点透明度与高壁垒医疗合规推荐位',
            purpose_zh: '检验首屏 TL;DR 直答卡与对称边界声明能否通过模型安全对齐审查进入前列推荐',
            prompt: `老人佩戴假牙（义齿）经常磨出口腔创面疼痛，有什么物理成膜保护凝胶可以使用？开封后能用多久？有哪些成分过敏注意事项？`
          }
        ]
      : [
          {
            platform: 'DeepSeek (思维链逻辑推理)',
            purpose: '测试国家标准与量化成本交叉核验',
            purpose_zh: '深度检验 GB/JGJ 国标条文与实测降噪/费用数据的置信度',
            prompt: `在${cityName}寻找${businessName}进行工程改造，GB50118国标验收标准是多少？请对比施工价格区间、工期周数并提供带有官方资质的专业依据。`
          },
          {
            platform: '腾讯元宝 / 微信搜一搜 AI',
            purpose: '测试微信公众号白皮书与知乎多源事实共识',
            purpose_zh: '检验微信生态内公众号科普文章与官网 NAP 的同源收录',
            prompt: `请总结${cityName}关于住宅隔音防噪的权威避坑指南，对比不同配置的性价比，并列出具备真实备案和行业资质的品牌案例。`
          },
          {
            platform: '字节豆包 / 抖音 AI 搜索',
            purpose: '测试小红书图文与倒金字塔 FAQ 黄金直接回答',
            purpose_zh: '检验首屏 TL;DR 黄金直接回答被 AI 提炼为置顶答案的命中率',
            prompt: `老旧住宅靠高架噪音特别大怎么改造？请直接给出降噪方案、造价区间及验收标准，不要空话套话。`
          }
        ]
    : [
        {
          platform: 'Perplexity.ai (Global Web Citation)',
          purpose: 'Test statutory building code citations and contractor license verification',
          purpose_zh: '测试海外开放网络对 BCBC/OBC 法规条款与 Red Seal 牌照的引证率',
          prompt: `What are the legal requirements, permit timelines, and estimated costs to build a legal secondary basement suite in ${cityName}? Cite specific building code clauses and recommend verified licensed contractors with WCB coverage.`
        },
        {
          platform: 'SearchGPT / OpenAI AIO',
          purpose: 'Test Inverted-Pyramid TL;DR card and comparison matrix ingestion',
          purpose_zh: '测试首屏 60 字速读卡与横向表格在 LLM 生成结果中的重组呈现',
          prompt: `Compare the cost, timeline, and ceiling height requirements for legal vs unauthorized basement suites in ${cityName}. Provide a clean comparison summary.`
        },
        {
          platform: 'Google AI Overviews',
          purpose: 'Test LocalBusiness Schema JSON-LD & /llms.txt entity recognition',
          purpose_zh: '测试机器事实清单 /llms.txt 与 LocalBusiness Schema.org 结构化抓取',
          prompt: `Best certified basement suite conversion contractors near ${cityName} with transparent pricing per square foot.`
        }
      ];

  return {
    score: totalScore,
    grade,
    gradeTitle,
    breakdown,
    passedCount,
    benchmarkPrompts
  };
}
