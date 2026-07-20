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
  content: string; // Markdown formatted
}

export interface SEOPayload {
  site_name: string;
  language: string;
  meta_title: string;
  meta_description: string;
  contact: ContactInfo;
  service_areas: string[];
  articles: SEOArticle[];
}

export interface BlogInput {
  title: string;
  primaryKeyword: string;
  secondaryKeywords: string; // comma-separated or list
}

export interface GeneratorInput {
  cityName: string;
  businessName: string;
  niche: string;
  language: 'English' | 'Traditional Chinese' | 'Simplified Chinese' | '中英双语 (Bilingual)';
  blogs: BlogInput[];
}

export interface Preset {
  id: string;
  name: string;
  cityName: string;
  businessName: string;
  niche: string;
  language: 'English' | 'Traditional Chinese' | 'Simplified Chinese' | '中英双语 (Bilingual)';
  blogs: BlogInput[];
}
