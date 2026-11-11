export interface ContactInfo {
  email: string;
  whatsapp: string;
  wechat: string;
  phone: string;
  address: string;
}

export interface SEOArticle {
  title: string;
  primary_keyword: string;
  secondary_keywords: string[];
  content: string; // Markdown formatted with **bold** keywords
}

export interface GEOFAQItem {
  question: string;
  direct_answer: string; // 50-80 word crisp conclusion for AI citation/snippets
  detailed_answer: string; // in-depth regulatory & technical explanations
}

export interface GEOStatisticItem {
  metric: string;        // e.g. "平均施工工期" or "Average Permit Approval Duration"
  value: string;         // e.g. "3-5 周" or "$140-$210 / sq.ft"
  source_anchor: string; // e.g. "BC Building Code 2024" or "GB 50327-2001 装饰装修工程验收规范"
}

export interface GEOQuotationItem {
  quote: string;          // Direct quotation or regulatory clause text
  clause_number: string;  // e.g. "BCBC Part 9.36" or "GB 50210-2018 节 4.2"
  issuing_body: string;   // e.g. "City of Vancouver" or "住房和城乡建设部 (MOHURD)"
  year: string;           // e.g. "2024" or "2026"
}

export interface GEOComparisonTable {
  headers: string[];
  rows: string[][];
}

export interface EntityVerification {
  type: 'NA_LICENSE' | 'CN_ICP_CREDIT';
  identifier_label: string; // e.g. "WCB & Red Seal" or "统一社会信用代码 / ICP备案"
  identifier_code: string;  // e.g. "BC-LIC-2026-9812" or "沪ICP备202409812号-1"
  issuing_authority: string;
  same_as_links: string[]; // Cross-platform entity consensus URLs (Zhihu, LinkedIn, Google Maps, Official Registry)
}

export interface GEOSyndicationBundle {
  wechat_whitepaper_md: string; // 微信公众号深度科普白皮书排版
  zhihu_answer_md: string;      // 知乎直答/机构号专业答疑排版
  xiaohongshu_notes: string;    // 小红书避坑与数据图文排版
  llms_txt_summary: string;     // llms.txt 规范下的 Markdown 事实清单
}

export interface SEOPayload {
  site_name: string;
  language: string;
  meta_title: string;
  meta_description: string;
  contact: ContactInfo;
  service_areas: string[];
  articles: SEOArticle[];

  // Extended GEO Core Capabilities
  market_mode?: 'NA' | 'CN';
  tldr_summary?: string; // 60-word AI Quick Answer
  faq?: GEOFAQItem[];
  key_statistics?: GEOStatisticItem[];
  authoritative_quotations?: GEOQuotationItem[];
  comparison_table?: GEOComparisonTable;
  entity_verification?: EntityVerification;
  syndication_bundles?: GEOSyndicationBundle;
}

export type GEOPayload = SEOPayload;

export interface BlogInput {
  title: string;
  primaryKeyword: string;
  secondaryKeywords: string;
}

export interface GeneratorInput {
  cityName: string;
  businessName: string;
  niche: string;
  language: 'English' | 'Traditional Chinese' | 'Simplified Chinese' | '中英双语 (Bilingual)';
  marketMode: 'NA' | 'CN';
  blogs: BlogInput[];
}

export type UILanguage = 'zh' | 'en';

export interface Preset {
  id: string;
  name: string;
  name_en?: string;
  name_zh?: string;
  cityName: string;
  businessName: string;
  niche: string;
  language: 'English' | 'Traditional Chinese' | 'Simplified Chinese' | '中英双语 (Bilingual)';
  marketMode: 'NA' | 'CN';
  blogs: BlogInput[];
}

