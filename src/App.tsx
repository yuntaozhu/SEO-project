import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Globe,
  MapPin,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Plus,
  Trash2,
  Code,
  Layout,
  Search,
  Building2,
  RefreshCw,
  ExternalLink,
  Settings,
  Eye,
  EyeOff,
  Github,
  Monitor,
  Smartphone,
  Clock,
  Send,
  Loader2,
  X,
  FileJson,
  Layers,
  ShieldCheck,
  Award,
  BookOpen,
  FileText,
  Share2,
  Info,
  Target,
  Zap,
  BarChart3,
  TrendingUp,
  Flame
} from 'lucide-react';
import { SEOPayload, BlogInput, GEOPayload, UILanguage } from './types';
import { PRESETS } from './presets';
import { useI18n } from './i18n';
import { GEOCurriculumModal } from './components/GEOCurriculumModal';
import { evaluateGEOReadiness } from './geoAuditor';
import { AEOPerformanceTab } from './components/AEOPerformanceTab';
import {
  HeatmapControlBar,
  HeatmapBlock,
  HighlightedHeatmapText,
  KeywordScopeFilter
} from './components/SEOHeatmapOverlay';
import {
  TrackedKeyword,
  extractTrackedKeywords,
  computeOverallHeatmapSummary
} from './utils/seoHeatmap';

interface SiteItem {
  id: string;
  subdomain: string;
  site_name: string;
  cityName: string;
  businessName: string;
  niche: string;
  language: 'English' | 'Traditional Chinese' | 'Simplified Chinese' | '中英双语 (Bilingual)';
  market_mode: 'NA' | 'CN';
  status: 'Draft' | 'Generating' | 'Ready to Sync' | 'Live on Vercel';
  lastUpdated: string;
  blogs: BlogInput[];
  payload: GEOPayload | null;
}

// Default pre-loaded sites showcasing both North America and China GEO templates
const DEFAULT_SITES: SiteItem[] = [
  {
    id: 'vancouver-basement',
    subdomain: 'vancouver-basement',
    site_name: 'Vancouver Basement Legal Suite Pros',
    cityName: 'Vancouver',
    businessName: 'Apex Vancouver Renovations',
    niche: 'Legal Basement Suite Conversions',
    language: '中英双语 (Bilingual)',
    market_mode: 'NA',
    status: 'Live on Vercel',
    lastUpdated: '2026-07-20 01:27',
    blogs: [
      {
        title: 'Vancouver Basement Suite Legal Requirements & Permits',
        primaryKeyword: 'basement suite Vancouver',
        secondaryKeywords: 'renovation permit, suite code compliance, secondary suite layout'
      },
      {
        title: 'How a Secondary Suite Boosts Your Vancouver Home Value',
        primaryKeyword: 'basement renovation investment',
        secondaryKeywords: 'rental income, home valuation GTA, tenant ready'
      }
    ],
    payload: null // will be loaded from site json or fallback
  },
  {
    id: 'shanghai-soundproof',
    subdomain: 'shanghai-soundproof',
    site_name: '沪静优居工程技术（上海）有限公司',
    cityName: '上海',
    businessName: '沪静优居工程技术',
    niche: '住宅静音降噪与门窗工程',
    language: 'Simplified Chinese',
    market_mode: 'CN',
    status: 'Ready to Sync',
    lastUpdated: '2026-07-20 01:20',
    blogs: [
      {
        title: '上海高架沿线老旧住宅隔音窗选型与GB50118国标实测指南',
        primaryKeyword: '上海隔音窗改造',
        secondaryKeywords: '高架噪音治理, 夹胶中空玻璃, GB50118建筑隔声标准, 老房门窗密闭'
      }
    ],
    payload: null
  },
  {
    id: 'toronto-insulation',
    subdomain: 'toronto-insulation',
    site_name: 'Toronto Attic & Home Insulation',
    cityName: 'Toronto',
    businessName: 'GTA Thermal Shields',
    niche: 'Attic Insulation & Home Comfort',
    language: 'English',
    market_mode: 'NA',
    status: 'Ready to Sync',
    lastUpdated: '2026-07-20 01:10',
    blogs: [
      {
        title: 'Preparing Your Toronto Home for Winter: Attic Insulation Guide',
        primaryKeyword: 'attic insulation Toronto',
        secondaryKeywords: 'energy rebate, heat loss GTA, R-value standard, cold draft prevention'
      }
    ],
    payload: null
  },
  {
    id: 'oral-soothing-gel',
    subdomain: 'oral-soothing-gel',
    site_name: '麦叶医疗科普示范站 · 口腔创面舒缓凝胶 (Lab C)',
    cityName: '太原 / 全国',
    businessName: '麦叶医疗科普示范站（晋械注准20262170068）',
    niche: '口腔溃疡与口腔术后创面疼痛缓解（二类医疗器械）',
    language: 'Simplified Chinese',
    market_mode: 'CN',
    status: 'Ready to Sync',
    lastUpdated: '2026-11-15 10:00',
    blogs: [
      {
        title: '口腔溃疡总被口水冲掉涂不住？揭秘卡波姆三维网状成膜与口腔黏膜氢键黏附机理',
        primaryKeyword: '口腔舒缓凝胶',
        secondaryKeywords: '晋械注准20262170068, 口腔溃疡物理屏障止痛, 卡波姆三维网状结构, pH4.5-7.5适配口腔黏膜'
      },
      {
        title: '不含激素与抗生素的二类医疗器械：义齿压痛与口腔术后创面护理选型指南',
        primaryKeyword: '二类医疗器械口腔凝胶',
        secondaryKeywords: '义齿佩戴口腔疼痛, 口腔术后创面缓解, 谱尼测试装量103%, 开封后20天内可用'
      }
    ],
    payload: null
  }
];

export default function App() {
  // Public multi-tenant site rendering states
  const [isPublicSite, setIsPublicSite] = useState<boolean>(false);
  const [publicSubdomain, setPublicSubdomain] = useState<string>('');
  const [publicPayload, setPublicPayload] = useState<GEOPayload | null>(null);
  const [publicLoading, setPublicLoading] = useState<boolean>(false);
  const [publicError, setPublicError] = useState<string | null>(null);
  const [publicActiveBlogIdx, setPublicActiveBlogIdx] = useState<number>(0);
  const [isPublicBlogOpen, setIsPublicBlogOpen] = useState<boolean>(false);
  const [isPublicLeadModalOpen, setIsPublicLeadModalOpen] = useState<boolean>(false);
  
  // Public Lead form states
  const [leadName, setLeadName] = useState<string>('');
  const [leadEmail, setLeadEmail] = useState<string>('');
  const [leadPhone, setLeadPhone] = useState<string>('');
  const [leadMessage, setLeadMessage] = useState<string>('');
  const [leadSubmitting, setLeadSubmitting] = useState<boolean>(false);
  const [leadSubmitted, setLeadSubmitted] = useState<boolean>(false);

  // Management State
  const [sites, setSites] = useState<SiteItem[]>(DEFAULT_SITES);
  const [selectedSiteId, setSelectedSiteId] = useState<string>('vancouver-basement');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Active form config values
  const [formSiteName, setFormSiteName] = useState<string>('');
  const [formSubdomain, setFormSubdomain] = useState<string>('');
  const [formCityName, setFormCityName] = useState<string>('Vancouver');
  const [formBusinessName, setFormBusinessName] = useState<string>('');
  const [formNiche, setFormNiche] = useState<string>('');
  const [formMarketMode, setFormMarketMode] = useState<'NA' | 'CN'>('NA');
  const [formLanguage, setFormLanguage] = useState<'English' | 'Traditional Chinese' | 'Simplified Chinese' | '中英双语 (Bilingual)'>('中英双语 (Bilingual)');
  const [formBlogs, setFormBlogs] = useState<BlogInput[]>([
    { title: '', primaryKeyword: '', secondaryKeywords: '' }
  ]);

  // Operational states for AI generation
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);

  // Settings Configuration in sidebar
  const [geminiKey, setGeminiKey] = useState<string>('');
  const [githubPat, setGithubPat] = useState<string>('');
  const [githubRepo, setGithubRepo] = useState<string>('');
  const [rootDomain, setRootDomain] = useState<string>('');
  const [showKeys, setShowKeys] = useState<boolean>(false);
  const [githubStatus, setGithubStatus] = useState<{ status: 'idle' | 'testing' | 'success' | 'error'; message: string }>({ status: 'idle', message: '' });

  // Split View Right Column Tabs & Toggles (5-Tab Workbench)
  const [rightViewTab, setRightViewTab] = useState<'preview' | 'syndication' | 'audit' | 'aeo' | 'json'>('preview');
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  
  // JSON Editor raw text input
  const [jsonRawText, setJsonRawText] = useState<string>('');
  const [jsonValidationError, setJsonValidationError] = useState<string | null>(null);

  // Interactive Live Preview active states
  const [activePreviewBlogIndex, setActivePreviewBlogIndex] = useState<number>(0);
  const [isPreviewBlogOpen, setIsPreviewBlogOpen] = useState<boolean>(false);

  // SEO Heatmap Overlay states for Live Preview
  const [isHeatmapEnabled, setIsHeatmapEnabled] = useState<boolean>(false);
  const [heatmapScope, setHeatmapScope] = useState<KeywordScopeFilter>('all');
  const [heatmapCustomKw, setHeatmapCustomKw] = useState<string>('');
  const [heatmapHighlightSpans, setHeatmapHighlightSpans] = useState<boolean>(true);

  // UI Language & Curriculum Modal State
  const [uiLang, setUiLang] = useState<UILanguage>(() => {
    return (localStorage.getItem('geo_ui_lang') as UILanguage) || 'zh';
  });
  const [isCurriculumModalOpen, setIsCurriculumModalOpen] = useState<boolean>(false);
  const t = useI18n(uiLang);

  const toggleUiLang = () => {
    const nextLang: UILanguage = uiLang === 'zh' ? 'en' : 'zh';
    setUiLang(nextLang);
    localStorage.setItem('geo_ui_lang', nextLang);
    showToast(nextLang === 'zh' ? '已切换至中文界面' : 'Switched to English interface', 'info');
  };

  // Syndication Modal State
  const [isSyndicationModalOpen, setIsSyndicationModalOpen] = useState<boolean>(false);
  const [syndicationTab, setSyndicationTab] = useState<'wechat' | 'zhihu' | 'xiaohongshu' | 'llms'>('wechat');

  // General Toast State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const loadingMilestones = [
    'Applying Princeton GEO Operators: Statistical Anchors & Statutory Citations...',
    'Synthesizing localized telephone, WeChat & physical entity credentials...',
    'Constructing Inverted-Pyramid TL;DR answers & comparison matrices...',
    'Authoring chunk-isolated Markdown articles with zero keyword stuffing penalty...'
  ];

  // Rotate milestones during generation
  useEffect(() => {
    let interval: any;
    if (loading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev < 3 ? prev + 1 : prev));
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  // Load public site if path or query param matches
  useEffect(() => {
    const path = window.location.pathname;
    const searchParams = new URLSearchParams(window.location.search);
    let sub = '';
    
    if (path.startsWith('/site/')) {
      sub = path.split('/site/')[1]?.trim();
    } else if (searchParams.get('site')) {
      sub = searchParams.get('site')?.trim() || '';
    }

    if (sub) {
      setIsPublicSite(true);
      setPublicSubdomain(sub);
      setPublicLoading(true);

      const loadSitePayload = async () => {
        // 1. Vite glob dynamic import (eagerly bundled to avoid runtime 404s on Vercel)
        try {
          const siteModules = (import.meta as any).glob('/src/data/sites/*.json', { eager: true });
          const targetKey = `/src/data/sites/${sub}.json`;
          if (siteModules[targetKey]) {
            const mod = siteModules[targetKey];
            const payload = (mod as any).default || mod;
            if (payload && payload.site_name) {
              setPublicPayload(payload as GEOPayload);
              setPublicLoading(false);
              return;
            }
          }
        } catch (globErr) {
          console.warn("Vite glob eager import error:", globErr);
        }

        // 2. Express API fetch
        try {
          const res = await fetch(`${window.location.origin}/api/site/${sub}`);
          if (res.ok) {
            const data = await res.json();
            if (data && data.site_name) {
              setPublicPayload(data);
              setPublicLoading(false);
              return;
            }
          }
        } catch (apiErr) {
          console.warn("Express API load failed:", apiErr);
        }

        // 3. Fallback to localStorage
        const savedSites = localStorage.getItem('seo_sites');
        if (savedSites) {
          try {
            const parsed = JSON.parse(savedSites) as SiteItem[];
            const matching = parsed.find(s => s.subdomain === sub);
            if (matching && matching.payload) {
              setPublicPayload(matching.payload);
              setPublicLoading(false);
              return;
            }
          } catch (e) {
            console.error(e);
          }
        }

        setPublicError(`Could not load site payload for subdomain "${sub}". Please ensure the site schema is generated.`);
        setPublicLoading(false);
      };

      loadSitePayload();
    }
  }, []);

  // Initial dashboard load
  useEffect(() => {
    const key = localStorage.getItem('settings_gemini_key') || '';
    const pat = localStorage.getItem('settings_github_pat') || '';
    const repo = localStorage.getItem('settings_github_repo') || '';
    const dom = localStorage.getItem('settings_root_domain') || 'vercel.app';
    setGeminiKey(key);
    setGithubPat(pat);
    setGithubRepo(repo);
    setRootDomain(dom);

    const loadInitialSites = async () => {
      let currentList: SiteItem[] = DEFAULT_SITES;
      const savedSites = localStorage.getItem('seo_sites');
      if (savedSites) {
        try {
          const parsed: SiteItem[] = JSON.parse(savedSites);
          const existingIds = new Set(parsed.map((item) => item.id));
          const missingDefaults = DEFAULT_SITES.filter((def) => !existingIds.has(def.id));
          currentList = [...parsed, ...missingDefaults];
        } catch (e) {
          console.error(e);
        }
      }

      // Populate payloads for default sites from JSON files if null
      const siteModules = (import.meta as any).glob('/src/data/sites/*.json', { eager: true });
      const enriched = currentList.map(item => {
        const key = `/src/data/sites/${item.subdomain}.json`;
        if (!item.payload && siteModules[key]) {
          const mod = siteModules[key];
          const payload = (mod as any).default || mod;
          return { ...item, payload, market_mode: payload.market_mode || item.market_mode || 'NA' };
        }
        return item;
      });

      setSites(enriched);
      if (enriched.length > 0) {
        setSelectedSiteId(enriched[0].id);
      }
    };

    loadInitialSites();
  }, []);

  // Sync active site details to form inputs
  useEffect(() => {
    const activeSite = sites.find(s => s.id === selectedSiteId);
    if (activeSite) {
      setFormSiteName(activeSite.site_name);
      setFormSubdomain(activeSite.subdomain);
      setFormCityName(activeSite.cityName);
      setFormBusinessName(activeSite.businessName);
      setFormNiche(activeSite.niche);
      setFormMarketMode(activeSite.market_mode || (activeSite.cityName === '上海' || activeSite.cityName === '深圳' ? 'CN' : 'NA'));
      setFormLanguage(activeSite.language);
      setFormBlogs(activeSite.blogs && activeSite.blogs.length > 0 ? activeSite.blogs : [{ title: '', primaryKeyword: '', secondaryKeywords: '' }]);
      
      if (activeSite.payload) {
        setJsonRawText(JSON.stringify(activeSite.payload, null, 2));
      } else {
        setJsonRawText('');
      }
      setJsonValidationError(null);
      setIsPreviewBlogOpen(false);
      setActivePreviewBlogIndex(0);
    }
  }, [selectedSiteId, sites]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    showToast('Copied to clipboard!', 'success');
    setTimeout(() => setCopiedText(null), 2000);
  };

  const getVercelLiveUrl = (sub: string) => {
    const dom = rootDomain ? rootDomain.trim() : 'seo-project-ten.vercel.app';
    if (!dom || dom.includes('vercel.app')) {
      const cleanDom = dom.includes('vercel.app') ? dom : 'seo-project-ten.vercel.app';
      return `https://${cleanDom}/site/${sub}`;
    }
    return `https://${sub}.${dom}`;
  };

  const handleSaveSettings = () => {
    const trimmedGeminiKey = geminiKey.trim();
    const trimmedGithubPat = githubPat.trim();
    const trimmedGithubRepo = githubRepo.trim().replace(/^\/|\/$/g, '');
    const trimmedRootDomain = rootDomain.trim();

    setGeminiKey(trimmedGeminiKey);
    setGithubPat(trimmedGithubPat);
    setGithubRepo(trimmedGithubRepo);
    setRootDomain(trimmedRootDomain);

    localStorage.setItem('settings_gemini_key', trimmedGeminiKey);
    localStorage.setItem('settings_github_pat', trimmedGithubPat);
    localStorage.setItem('settings_github_repo', trimmedGithubRepo);
    localStorage.setItem('settings_root_domain', trimmedRootDomain);
    showToast('Settings saved successfully!', 'success');
  };

  const testGithubConnection = async () => {
    if (!githubPat) {
      setGithubStatus({ status: 'error', message: 'GitHub Token is required.' });
      return;
    }
    if (!githubRepo) {
      setGithubStatus({ status: 'error', message: 'GitHub Target Repo is required.' });
      return;
    }
    
    setGithubStatus({ status: 'testing', message: 'Testing repository connection...' });
    
    try {
      const cleanedRepo = githubRepo.trim().replace(/^\/|\/$/g, '');
      const url = `https://api.github.com/repos/${cleanedRepo}`;
      const response = await fetch(url, {
        headers: {
          "Authorization": `Bearer ${githubPat.trim()}`,
          "Accept": "application/vnd.github+json"
        }
      });

      if (response.ok) {
        const repoData = await response.json();
        const scopes = response.headers.get('X-OAuth-Scopes') || 'N/A';
        const isPrivate = repoData.private ? 'Private' : 'Public';
        setGithubStatus({
          status: 'success',
          message: `Success! Repo is ${isPrivate}. Token scopes: ${scopes}`
        });
      } else {
        setGithubStatus({
          status: 'error',
          message: `Error ${response.status}: Ensure repo exists and PAT has Contents: Read/Write permissions.`
        });
      }
    } catch (err: any) {
      setGithubStatus({
        status: 'error',
        message: `Network error: ${err.message || 'Could not connect to GitHub'}`
      });
    }
  };

  const handleCreateNewSite = () => {
    const id = `site_${Date.now()}`;
    const newSite: SiteItem = {
      id,
      subdomain: 'new-geo-landing',
      site_name: 'New GEO Verified Landings',
      cityName: 'Vancouver',
      businessName: 'Apex Craft Renovations',
      niche: 'Basement Conversion',
      language: '中英双语 (Bilingual)',
      market_mode: 'NA',
      status: 'Draft',
      lastUpdated: new Date().toISOString().slice(0, 16).replace('T', ' '),
      blogs: [
        {
          title: 'Legal Permitting and BC Building Code Requirements',
          primaryKeyword: 'basement renovation Vancouver',
          secondaryKeywords: 'BC building code, fire separation, egress windows'
        }
      ],
      payload: null
    };

    const updated = [newSite, ...sites];
    setSites(updated);
    localStorage.setItem('seo_sites', JSON.stringify(updated));
    setSelectedSiteId(id);
    showToast('New GEO landing draft initialized!', 'info');
  };

  const handleDeleteSite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this landing page draft?')) {
      const filtered = sites.filter(s => s.id !== id);
      setSites(filtered);
      localStorage.setItem('seo_sites', JSON.stringify(filtered));
      if (selectedSiteId === id && filtered.length > 0) {
        setSelectedSiteId(filtered[0].id);
      }
      showToast('Site draft deleted.', 'info');
    }
  };

  const updateSiteDetails = (updates: Partial<SiteItem>) => {
    const updated = sites.map(s => {
      if (s.id === selectedSiteId) {
        return {
          ...s,
          ...updates,
          lastUpdated: new Date().toISOString().slice(0, 16).replace('T', ' ')
        };
      }
      return s;
    });
    setSites(updated);
    localStorage.setItem('seo_sites', JSON.stringify(updated));
  };

  const handleBlogChange = (index: number, field: keyof BlogInput, value: string) => {
    const nextBlogs = [...formBlogs];
    nextBlogs[index][field] = value;
    setFormBlogs(nextBlogs);
    updateSiteDetails({ blogs: nextBlogs });
  };

  const handleAddBlogField = () => {
    const nextBlogs = [...formBlogs, { title: '', primaryKeyword: '', secondaryKeywords: '' }];
    setFormBlogs(nextBlogs);
    updateSiteDetails({ blogs: nextBlogs });
  };

  const handleRemoveBlogField = (index: number) => {
    if (formBlogs.length <= 1) {
      showToast('At least one blog topic must be provided.', 'error');
      return;
    }
    const nextBlogs = formBlogs.filter((_, i) => i !== index);
    setFormBlogs(nextBlogs);
    updateSiteDetails({ blogs: nextBlogs });
  };

  const handleSaveLocalDraft = async () => {
    updateSiteDetails({
      site_name: formSiteName,
      subdomain: formSubdomain,
      cityName: formCityName,
      businessName: formBusinessName,
      niche: formNiche,
      language: formLanguage,
      market_mode: formMarketMode,
      blogs: formBlogs,
      status: 'Draft'
    });

    const activeSite = sites.find(s => s.id === selectedSiteId);
    if (activeSite && activeSite.payload) {
      try {
        await fetch(`${window.location.origin}/api/local/save`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subdomain: formSubdomain, payload: activeSite.payload })
        });
      } catch (e) {
        console.warn('Local save failed:', e);
      }
    }
    showToast('Draft changes saved locally!', 'success');
  };

  const handleGenerateSEOContent = async () => {
    setLoading(true);
    setError(null);

    if (!formSiteName || !formSubdomain || !formCityName || !formBusinessName || !formNiche) {
      setError('Please fill in all Basic Site Config parameters.');
      setLoading(false);
      return;
    }

    try {
      let generatedPayload: GEOPayload | null = null;
      let success = false;

      // 1. Try Backend Proxy First
      try {
        const response = await fetch(`${window.location.origin}/api/generate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-gemini-key': geminiKey
          },
          body: JSON.stringify({
            cityName: formCityName,
            businessName: formBusinessName,
            niche: formNiche,
            language: formLanguage,
            marketMode: formMarketMode,
            blogs: formBlogs.map(b => ({
              title: b.title,
              primaryKeyword: b.primaryKeyword,
              secondaryKeywords: b.secondaryKeywords
            }))
          })
        });

        if (response.ok) {
          const contentType = response.headers.get("content-type");
          if (contentType && contentType.includes("application/json")) {
            generatedPayload = await response.json() as GEOPayload;
            success = true;
          }
        }
      } catch (proxyErr) {
        console.warn("Backend proxy generation failed, falling back to direct client call:", proxyErr);
      }

      if (!success) {
        throw new Error('API server returned an error. Ensure GEMINI_API_KEY is configured in Settings.');
      }

      const updatedSites = sites.map(s => {
        if (s.id === selectedSiteId) {
          return {
            ...s,
            site_name: formSiteName,
            subdomain: formSubdomain,
            cityName: formCityName,
            businessName: formBusinessName,
            niche: formNiche,
            language: formLanguage,
            market_mode: formMarketMode,
            blogs: formBlogs,
            payload: generatedPayload!,
            status: 'Ready to Sync' as const,
            lastUpdated: new Date().toISOString().slice(0, 16).replace('T', ' ')
          };
        }
        return s;
      });

      setSites(updatedSites);
      localStorage.setItem('seo_sites', JSON.stringify(updatedSites));
      setJsonRawText(JSON.stringify(generatedPayload, null, 2));

      // Auto-save to workspace filesystem
      try {
        await fetch(`${window.location.origin}/api/local/save`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subdomain: formSubdomain, payload: generatedPayload })
        });
      } catch (e) {
        console.warn(e);
      }

      showToast('GEOPayload successfully generated with Princeton Operators & Fact Anchors!', 'success');
      setRightViewTab('preview');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Generation error');
    } finally {
      setLoading(false);
    }
  };

  const handleJsonTextChange = async (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const rawVal = e.target.value;
    setJsonRawText(rawVal);

    try {
      const parsed = JSON.parse(rawVal) as GEOPayload;
      setJsonValidationError(null);
      updateSiteDetails({ payload: parsed });

      try {
        await fetch(`${window.location.origin}/api/local/save`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subdomain: formSubdomain, payload: parsed })
        });
      } catch (localSaveErr) {
        console.warn(localSaveErr);
      }
    } catch (err: any) {
      setJsonValidationError(err.message || 'Invalid JSON syntax');
    }
  };

  const handleDeployToVercel = async () => {
    const activeSite = sites.find(s => s.id === selectedSiteId);
    if (!activeSite || !activeSite.payload) {
      showToast('No generated content payload to deploy.', 'error');
      return;
    }

    if (!githubPat || !githubRepo) {
      showToast('Please configure GITHUB_PAT and GITHUB_REPO in the Settings panel.', 'error');
      return;
    }

    showToast('Starting secure GitOps commit flow...', 'info');

    try {
      let success = false;
      // 1. Try Express backend proxy commit
      try {
        const response = await fetch(`${window.location.origin}/api/github/commit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            pat: githubPat,
            repo: githubRepo,
            subdomain: activeSite.subdomain,
            payload: activeSite.payload
          })
        });

        if (response.ok) {
          const resultData = await response.json();
          if (resultData && resultData.success) {
            success = true;
          }
        }
      } catch (proxyErr) {
        console.warn("Backend proxy commit failed, trying browser direct GitOps fallback...", proxyErr);
      }

      // 2. Client-side direct GitHub fallback if backend is unavailable or running as static Vite SPA on Vercel
      if (!success) {
        console.info("Using browser direct client-side GitHub integration...");
        try {
          const cleanedRepo = githubRepo.trim().replace(/^\/|\/$/g, '');
          const filePath = `src/data/sites/${activeSite.subdomain}.json`;
          const getFileUrl = `https://api.github.com/repos/${cleanedRepo}/contents/${filePath}`;
          
          let sha: string | undefined;
          const checkRes = await fetch(getFileUrl, {
            headers: {
              "Authorization": `Bearer ${githubPat.trim()}`,
              "Accept": "application/vnd.github+json"
            }
          });
          if (checkRes.ok) {
            const existingFile = await checkRes.json();
            sha = existingFile.sha;
          }

          const fileContentStr = JSON.stringify(activeSite.payload, null, 2);
          const encodedContent = btoa(unescape(encodeURIComponent(fileContentStr)));

          const commitRes = await fetch(getFileUrl, {
            method: "PUT",
            headers: {
              "Authorization": `Bearer ${githubPat.trim()}`,
              "Accept": "application/vnd.github+json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              message: `feat(geo): sync landing page for ${activeSite.subdomain} [skip ci]`,
              content: encodedContent,
              ...(sha ? { sha } : {})
            })
          });

          if (commitRes.ok) {
            success = true;
          } else {
            const errData = await commitRes.json().catch(() => ({}));
            throw new Error(errData.message || `GitHub returned HTTP ${commitRes.status}`);
          }
        } catch (directErr: any) {
          console.error("Direct GitHub commit error:", directErr);
          throw new Error(`Client GitOps commit failed: ${directErr.message || 'Check PAT permissions'}`);
        }
      }

      if (success) {
        updateSiteDetails({ status: 'Live on Vercel' });
        showToast('Repository updated successfully! Vercel redeployment triggered.', 'success');
      } else {
        throw new Error('Could not complete GitHub deployment. Check your GitHub PAT and Repo settings.');
      }
    } catch (err: any) {
      console.error(err);
      showToast(`Deployment error: ${err.message}`, 'error');
    }
  };

  const parseMarkdownToReact = (
    md: string,
    heatmapOpts?: {
      enabled: boolean;
      highlightSpans: boolean;
      keywords: TrackedKeyword[];
    }
  ) => {
    if (!md) return null;
    const hmOn = Boolean(heatmapOpts?.enabled);
    const hmSpans = Boolean(heatmapOpts?.enabled && heatmapOpts?.highlightSpans);
    const hmKeywords = heatmapOpts?.keywords || [];
    const lines = md.split('\n');

    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('###')) {
        const headingText = trimmed.replace(/^###\s*/, '');
        const headingEl = (
          <h3 className="text-sm font-bold text-slate-800 mt-3 mb-1">
            <HighlightedHeatmapText text={headingText} enabled={hmSpans} keywords={hmKeywords} />
          </h3>
        );
        return hmOn ? (
          <HeatmapBlock
            key={idx}
            enabled={true}
            compact={true}
            text={headingText}
            blockName={`H3 #${idx + 1}`}
            keywords={hmKeywords}
            uiLang={uiLang}
            className="my-1.5"
          >
            {headingEl}
          </HeatmapBlock>
        ) : (
          <React.Fragment key={idx}>{headingEl}</React.Fragment>
        );
      }
      if (trimmed.startsWith('##')) {
        const headingText = trimmed.replace(/^##\s*/, '');
        const headingEl = (
          <h2 className="text-base font-bold text-slate-800 mt-4 mb-2 border-b pb-1">
            <HighlightedHeatmapText text={headingText} enabled={hmSpans} keywords={hmKeywords} />
          </h2>
        );
        return hmOn ? (
          <HeatmapBlock
            key={idx}
            enabled={true}
            compact={true}
            text={headingText}
            blockName={`H2 #${idx + 1}`}
            keywords={hmKeywords}
            uiLang={uiLang}
            className="my-1.5"
          >
            {headingEl}
          </HeatmapBlock>
        ) : (
          <React.Fragment key={idx}>{headingEl}</React.Fragment>
        );
      }
      if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
        const listText = trimmed.replace(/^[-*]\s*/, '');
        const liEl = (
          <li className="ml-4 list-disc text-slate-600 my-0.5 text-xs">
            <HighlightedHeatmapText text={listText} enabled={hmSpans} keywords={hmKeywords} />
          </li>
        );
        return hmOn ? (
          <HeatmapBlock
            key={idx}
            enabled={true}
            compact={true}
            text={listText}
            blockName={`List #${idx + 1}`}
            keywords={hmKeywords}
            uiLang={uiLang}
            className="my-1"
          >
            {liEl}
          </HeatmapBlock>
        ) : (
          <React.Fragment key={idx}>{liEl}</React.Fragment>
        );
      }
      if (trimmed === '') {
        return <div key={idx} className="h-1.5" />;
      }

      const parts = line.split('**');
      const paraEl = (
        <p className="text-slate-600 text-xs leading-relaxed my-1.5">
          {parts.map((part, pIdx) => {
            if (pIdx % 2 === 1) {
              return (
                <strong key={pIdx} className="text-indigo-600 font-semibold bg-indigo-50 px-1 py-0.5 rounded border border-indigo-100/30">
                  <HighlightedHeatmapText text={part} enabled={hmSpans} keywords={hmKeywords} />
                </strong>
              );
            }
            return (
              <React.Fragment key={pIdx}>
                <HighlightedHeatmapText text={part} enabled={hmSpans} keywords={hmKeywords} />
              </React.Fragment>
            );
          })}
        </p>
      );

      return hmOn ? (
        <HeatmapBlock
          key={idx}
          enabled={true}
          compact={true}
          text={line.replace(/\*\*/g, '')}
          blockName={uiLang === 'zh' ? `段落 #${idx + 1}` : `Para #${idx + 1}`}
          keywords={hmKeywords}
          uiLang={uiLang}
          className="my-1.5"
        >
          {paraEl}
        </HeatmapBlock>
      ) : (
        <React.Fragment key={idx}>{paraEl}</React.Fragment>
      );
    });
  };

  const currentPayload = sites.find(s => s.id === selectedSiteId)?.payload || null;

  const allTrackedKeywords = useMemo(
    () => extractTrackedKeywords(currentPayload),
    [currentPayload]
  );

  const activeHeatmapKeywords = useMemo(() => {
    if (heatmapCustomKw.trim().length > 0) {
      return extractTrackedKeywords(currentPayload, heatmapCustomKw);
    }
    if (heatmapScope === 'primary') {
      return allTrackedKeywords.filter((k) => k.kind === 'primary');
    }
    if (heatmapScope !== 'all') {
      const found = allTrackedKeywords.filter((k) => k.term === heatmapScope);
      if (found.length > 0) return found;
    }
    return allTrackedKeywords;
  }, [currentPayload, allTrackedKeywords, heatmapScope, heatmapCustomKw]);

  const heatmapSummary = useMemo(
    () => computeOverallHeatmapSummary(currentPayload, activeHeatmapKeywords),
    [currentPayload, activeHeatmapKeywords]
  );

  const filteredSites = sites.filter(s => 
    s.site_name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.subdomain.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.cityName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Generate Schema.org JSON-LD Script for SEO/GEO bots
  const renderSchemaJsonLd = (payload: GEOPayload) => {
    const schemaData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "HomeAndConstructionBusiness",
          "name": payload.site_name,
          "description": payload.meta_description,
          "telephone": payload.contact.phone,
          "email": payload.contact.email,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": payload.contact.address
          },
          "areaServed": payload.service_areas.map(area => ({
            "@type": "AdministrativeArea",
            "name": area
          })),
          "identifier": payload.entity_verification?.identifier_code,
          "sameAs": payload.entity_verification?.same_as_links || []
        },
        ...(payload.faq && payload.faq.length > 0 ? [{
          "@type": "FAQPage",
          "mainEntity": payload.faq.map(item => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": `${item.direct_answer} ${item.detailed_answer}`
            }
          }))
        }] : [])
      ]
    };

    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
    );
  };

  // ==========================================
  // PUBLIC STANDALONE LANDING PAGE VIEW
  // ==========================================
  if (isPublicSite) {
    if (publicLoading) {
      return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-slate-100">
          <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center animate-spin mb-4 shadow-lg shadow-indigo-950/40">
            <RefreshCw className="w-6 h-6 text-indigo-100" />
          </div>
          <p className="text-sm font-semibold tracking-wide text-slate-300 animate-pulse">
            Loading Live GEO Localized Landing...
          </p>
        </div>
      );
    }

    if (publicError || !publicPayload) {
      return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-slate-100">
          <div className="max-w-md w-full bg-slate-950 border border-slate-800 rounded-2xl p-8 text-center shadow-2xl">
            <AlertCircle className="w-16 h-16 text-rose-500 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-200">Tenant Page Offline</h3>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              {publicError || "The requested local subdomain doesn't have an active generated content schema yet."}
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <a
                href="/"
                className="w-full h-10 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs rounded-xl flex items-center justify-center transition"
              >
                Go to GEO Admin Dashboard
              </a>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans relative antialiased selection:bg-indigo-600 selection:text-white">
        {/* Machine-Readable Schema.org JSON-LD for AI Search Indexers */}
        {renderSchemaJsonLd(publicPayload)}

        {/* Navigation Bar */}
        <header className="px-6 py-4 bg-white border-b border-slate-200/60 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-indigo-200">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight">
              {publicPayload.site_name}
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={toggleUiLang}
              className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center gap-1.5 transition cursor-pointer"
              title="Switch Language / 切换语言"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-600" />
              <span>{uiLang === 'zh' ? 'EN' : '中文'}</span>
            </button>
            <span className="px-3 py-1 bg-indigo-50 border border-indigo-100 text-xs font-semibold rounded-full text-indigo-600 hidden sm:inline-block">
              {publicPayload.language} · {publicPayload.market_mode === 'CN' ? t.marketCnTag : t.marketNaTag}
            </span>
            <button
              onClick={() => setIsPublicLeadModalOpen(true)}
              className="h-9 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-sm transition active:scale-95 cursor-pointer"
            >
              {t.getEstimate}
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="px-6 py-14 sm:py-20 bg-gradient-to-b from-indigo-50/70 via-indigo-50/20 to-white text-center relative overflow-hidden">
          <div className="max-w-4xl mx-auto flex flex-col items-center">
            {publicPayload.entity_verification && (
              <span className="px-3 py-1 bg-emerald-50 text-[11px] font-bold uppercase text-emerald-700 rounded-full tracking-wider shadow-sm border border-emerald-200 flex items-center gap-1.5 mb-4">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                {publicPayload.entity_verification.identifier_label}: {publicPayload.entity_verification.identifier_code}
              </span>
            )}
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight max-w-3xl">
              {publicPayload.meta_title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed max-w-2xl mx-auto">
              {publicPayload.meta_description}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => setIsPublicLeadModalOpen(true)}
                className="w-full sm:w-auto h-11 px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-200 transition active:scale-95 cursor-pointer"
              >
                {t.instantQuote}
              </button>
              <a
                href={`tel:${publicPayload.contact.phone.replace(/[^0-9+]/g, '')}`}
                className="w-full sm:w-auto h-11 px-6 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-bold text-sm rounded-xl hover:bg-slate-50 transition active:scale-95 flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-slate-500" />
                {publicPayload.contact.phone}
              </a>
            </div>
          </div>
        </section>

        {/* 1. GEOTldrCard: AI Direct Answer Card */}
        {publicPayload.tldr_summary && (
          <section className="px-6 py-6 max-w-4xl mx-auto w-full">
            <article
              data-geo-summary="true"
              className="p-5 sm:p-6 bg-gradient-to-r from-indigo-900 to-slate-900 text-white rounded-2xl shadow-xl border border-indigo-700/40 relative overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span className="text-[11px] uppercase tracking-widest font-mono font-bold text-indigo-200">
                  {t.aiQuickAnswer}
                </span>
              </div>
              <p className="text-sm sm:text-base text-slate-100 font-medium leading-relaxed">
                {publicPayload.tldr_summary}
              </p>
            </article>
          </section>
        )}

        {/* 2. GEOStatsAndQuotesBoard: Princeton Operator 1 & 3 */}
        {publicPayload.key_statistics && publicPayload.key_statistics.length > 0 && (
          <section className="py-10 bg-white border-y border-slate-200/80 px-6">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Award className="w-4 h-4 text-indigo-500" />
                  {t.factualMetrics}
                </h2>
                <span className="text-[10px] text-emerald-600 font-mono bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {t.princetonBoost}
                </span>
              </div>

              {/* Grid of Quantified Anchors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {publicPayload.key_statistics.map((stat, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 border border-slate-200/70 rounded-xl flex flex-col justify-between">
                    <span className="text-xs text-slate-500 font-medium">{stat.metric}</span>
                    <span className="text-xl font-extrabold text-slate-900 my-1">{stat.value}</span>
                    <span className="text-[10px] text-indigo-600 font-mono line-clamp-1">Ref: {stat.source_anchor}</span>
                  </div>
                ))}
              </div>

              {/* Authoritative Statutory Quotations */}
              {publicPayload.authoritative_quotations && publicPayload.authoritative_quotations.length > 0 && (
                <div className="space-y-3 pt-4">
                  <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                    {t.regulatoryClauses}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {publicPayload.authoritative_quotations.map((q, idx) => (
                      <blockquote key={idx} className="p-4 bg-indigo-50/40 border-l-4 border-indigo-600 rounded-r-xl text-xs text-slate-700 space-y-2">
                        <p className="italic leading-relaxed">"{q.quote}"</p>
                        <footer className="text-[10px] font-semibold text-slate-500 flex items-center justify-between">
                          <span>{q.issuing_body} ({q.clause_number})</span>
                          <span className="font-mono text-indigo-600">{t.sourceYear}: {q.year}</span>
                        </footer>
                      </blockquote>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* 3. GEOComparisonMatrix: Decision Comparison Table */}
        {publicPayload.comparison_table && (
          <section className="py-12 px-6 max-w-4xl mx-auto w-full">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-4">
              <FileText className="w-4 h-4 text-indigo-500" />
              {t.comparisonMatrix}
            </h2>
            <div className="overflow-x-auto bg-white rounded-xl border border-slate-200 shadow-sm">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200">
                    {publicPayload.comparison_table.headers.map((h, idx) => (
                      <th key={idx} className="p-3 font-bold text-slate-800">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  {publicPayload.comparison_table.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-50 transition">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className={`p-3 ${cIdx === 0 ? 'font-semibold text-slate-900' : ''}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Coverage Areas Panel */}
        <section className="py-10 bg-white border-y border-slate-100 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-4">
              <MapPin className="w-4 h-4 text-indigo-500" />
              {t.neighborhoodCoverage}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {publicPayload.service_areas.map((area, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-semibold text-slate-700 hover:border-indigo-100 hover:bg-indigo-50/20 transition flex items-center gap-2"
                >
                  <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full" />
                  {area}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. GEO FAQ Section: FAQPage Schema backed */}
        {publicPayload.faq && publicPayload.faq.length > 0 && (
          <section className="py-12 px-6 max-w-4xl mx-auto w-full">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-6">
              <MessageSquare className="w-4 h-4 text-indigo-500" />
              {t.faqTitle}
            </h2>
            <div className="space-y-4">
              {publicPayload.faq.map((item, idx) => (
                <div key={idx} className="p-5 bg-white border border-slate-200/80 rounded-2xl shadow-sm space-y-2">
                  <h3 className="text-sm font-bold text-slate-900 flex items-start gap-2">
                    <span className="text-indigo-600 font-mono">Q{idx + 1}:</span>
                    {item.question}
                  </h3>
                  <div className="p-3 bg-emerald-50/50 border border-emerald-100/60 rounded-xl text-xs font-semibold text-emerald-900">
                    <span className="text-[10px] uppercase font-bold text-emerald-700 block mb-0.5">{t.quickDirectAnswer}</span>
                    {item.direct_answer}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    {item.detailed_answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Informational Blogs / Articles Section */}
        <section className="py-12 px-6 max-w-4xl mx-auto flex-1">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-6">
            <Globe className="w-4 h-4 text-indigo-500" />
            {t.articlesTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {publicPayload.articles.map((art, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setPublicActiveBlogIdx(idx);
                  setIsPublicBlogOpen(true);
                }}
                className="p-6 bg-white border border-slate-100 rounded-2xl hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/5 transition cursor-pointer flex flex-col gap-3 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider font-mono bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100/40">
                    {t.geoArticleGuide}
                  </span>
                  <span className="text-xs text-slate-400 group-hover:text-indigo-600 transition flex items-center gap-1">
                    {t.readArticle} <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 group-hover:text-indigo-600 transition">
                  {art.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                  {art.content.replace(/[#*]/g, '')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-300 py-16 px-6 border-t border-slate-800">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Verified Entity Directory</span>
                <h3 className="text-lg font-bold text-white mt-1">{publicPayload.site_name}</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Licensed and code-compliant contractor operating under verified regional standards.
              </p>
              {publicPayload.entity_verification && (
                <div className="text-xs text-slate-400 font-mono bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <div><strong>Credential:</strong> {publicPayload.entity_verification.identifier_code}</div>
                  <div><strong>Authority:</strong> {publicPayload.entity_verification.issuing_authority}</div>
                </div>
              )}
              <div className="text-[10px] text-slate-500">
                © 2026 {publicPayload.site_name}. All rights reserved.
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Contact & Headquarters</h4>
              <div className="space-y-3 text-xs text-slate-400">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                  <a href={`mailto:${publicPayload.contact.email}`} className="hover:text-indigo-400 hover:underline">{publicPayload.contact.email}</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                  <a href={`tel:${publicPayload.contact.phone}`} className="hover:text-indigo-400 hover:underline">{publicPayload.contact.phone}</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>WhatsApp / Mobile: {publicPayload.contact.whatsapp}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>WeChat: {publicPayload.contact.wechat}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" />
                  <span>{publicPayload.contact.address}</span>
                </div>
              </div>
            </div>
          </div>
        </footer>

        {/* Modal: Article Reader */}
        <AnimatePresence>
          {isPublicBlogOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-slate-950/70 p-4 flex items-center justify-center backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[85vh] text-slate-800"
              >
                <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-indigo-600 uppercase tracking-widest">GEO Resource Guide</span>
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-950 leading-tight">
                      {publicPayload.articles[publicActiveBlogIdx].title}
                    </h4>
                  </div>
                  <button
                    onClick={() => setIsPublicBlogOpen(false)}
                    className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-700 transition cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6 overflow-y-auto scrollbar-thin space-y-4">
                  <div className="p-4 bg-indigo-50/50 border border-indigo-100/30 rounded-xl">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-600 block mb-1">
                      Target Search Keywords
                    </span>
                    <p className="text-xs text-slate-600 leading-normal">
                      Primary keyword: <strong className="text-indigo-600">"{publicPayload.articles[publicActiveBlogIdx].primary_keyword}"</strong>. Secondary terms: <strong className="text-slate-700">{publicPayload.articles[publicActiveBlogIdx].secondary_keywords.join(', ')}</strong>.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {parseMarkdownToReact(publicPayload.articles[publicActiveBlogIdx].content)}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal: Lead Modal */}
        <AnimatePresence>
          {isPublicLeadModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-slate-950/70 p-4 flex items-center justify-center backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="w-full max-w-md bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-800"
              >
                <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-indigo-50/50">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-indigo-600 uppercase tracking-widest">{t.getEstimate}</span>
                    <h4 className="text-base font-extrabold text-slate-950 leading-tight">
                      {t.requestConsultation}
                    </h4>
                  </div>
                  <button
                    onClick={() => {
                      setIsPublicLeadModalOpen(false);
                      setLeadSubmitted(false);
                    }}
                    className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-700 transition cursor-pointer shrink-0"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-6">
                  {leadSubmitted ? (
                    <div className="text-center py-6 space-y-3">
                      <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                      <h4 className="text-base font-bold text-slate-900">{t.consultationRequested}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {t.consultationThanks}
                      </p>
                      <button
                        onClick={() => {
                          setIsPublicLeadModalOpen(false);
                          setLeadSubmitted(false);
                        }}
                        className="mt-4 h-9 px-5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl cursor-pointer"
                      >
                        {t.close}
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setLeadSubmitting(true);
                        setTimeout(() => {
                          setLeadSubmitting(false);
                          setLeadSubmitted(true);
                        }, 1000);
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">{t.fullName}</label>
                        <input
                          type="text"
                          required
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          placeholder={uiLang === 'zh' ? '如：王先生 / 张女士' : 'Your Name'}
                          className="w-full h-10 px-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">{t.email}</label>
                          <input
                            type="email"
                            required
                            value={leadEmail}
                            onChange={(e) => setLeadEmail(e.target.value)}
                            placeholder="name@email.com"
                            className="w-full h-10 px-3 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">{t.phone}</label>
                          <input
                            type="tel"
                            required
                            value={leadPhone}
                            onChange={(e) => setLeadPhone(e.target.value)}
                            placeholder={uiLang === 'zh' ? '联系电话' : 'Phone Number'}
                            className="w-full h-10 px-3 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">{t.projectDetails}</label>
                        <textarea
                          required
                          value={leadMessage}
                          onChange={(e) => setLeadMessage(e.target.value)}
                          placeholder={uiLang === 'zh' ? '请简要说明您的项目地址、面积与施工需求...' : 'Tell us about your project...'}
                          rows={3}
                          className="w-full p-3 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={leadSubmitting}
                        className="w-full h-10 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition disabled:opacity-50 cursor-pointer"
                      >
                        {leadSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            {t.submitting}
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            {t.sendRequest}
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // ==========================================
  // MANAGEMENT ADMIN DASHBOARD VIEW
  // ==========================================
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Dynamic Toast System */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-xl shadow-2xl border text-sm flex items-center gap-3 font-medium ${
              toast.type === 'success'
                ? 'bg-slate-800 text-emerald-400 border-emerald-500/30 shadow-emerald-950/20'
                : toast.type === 'error'
                ? 'bg-slate-800 text-rose-400 border-rose-500/30 shadow-rose-950/20'
                : 'bg-slate-800 text-sky-400 border-sky-500/30 shadow-sky-950/20'
            }`}
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            ) : toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            ) : (
              <Sparkles className="w-4 h-4 shrink-0 text-sky-400" />
            )}
            <span>{toast.message}</span>
            <button onClick={() => setToast(null)} className="ml-2 text-slate-400 hover:text-slate-200">
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Header */}
      <header className="h-16 border-b border-slate-800 bg-slate-950 px-4 sm:px-6 flex items-center justify-between shrink-0 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-900/30 border border-indigo-500/25">
            <Layers className="w-5 h-5 text-indigo-100" />
          </div>
          <div>
            <h1 className="font-bold text-sm sm:text-base tracking-tight text-white flex items-center gap-2">
              {t.appName}
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 bg-indigo-950 text-indigo-400 rounded-md border border-indigo-800 font-semibold hidden md:inline-block">
                {t.versionBadge}
              </span>
            </h1>
            <p className="text-[11px] text-slate-400 hidden lg:block">{t.appSubtitle}</p>
          </div>
        </div>

        {/* Global Action Bar */}
        <div className="flex items-center gap-2 sm:gap-3 text-xs">
          {/* Language Switcher */}
          <button
            onClick={toggleUiLang}
            className="h-8 px-2.5 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white rounded-lg flex items-center gap-1.5 transition border border-slate-700 text-xs font-semibold cursor-pointer shadow-sm"
            title="Toggle Language / 切换语言"
          >
            <Globe className="w-3.5 h-3.5 text-indigo-400" />
            <span>{t.langToggle}</span>
          </button>

          {/* Curriculum Guide Button */}
          <button
            onClick={() => setIsCurriculumModalOpen(true)}
            className="h-8 px-2.5 sm:px-3 bg-gradient-to-r from-indigo-950/80 to-purple-950/80 hover:from-indigo-900 hover:to-purple-900 text-indigo-300 hover:text-white rounded-lg flex items-center gap-1.5 transition border border-indigo-700/60 text-xs font-semibold cursor-pointer shadow-sm"
            title="GEO Strategy & Curriculum Guide / GEO 实战教案"
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
            <span className="hidden sm:inline">{t.curriculumGuide}</span>
          </button>

          {currentPayload?.syndication_bundles && (
            <button
              onClick={() => setIsSyndicationModalOpen(true)}
              className="h-8 px-2.5 sm:px-3 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white font-bold rounded-lg flex items-center gap-1.5 shadow-md shadow-orange-950/30 transition cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.syndicationBtn}</span>
            </button>
          )}

          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-slate-900 border border-slate-800 rounded-lg text-emerald-400 font-mono">
            <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase tracking-wider font-semibold">{t.engineActive}</span>
          </div>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* SECTION 1: Sidebar Site List Manager */}
        <aside className="w-full lg:w-80 border-r border-slate-800 bg-slate-950 flex flex-col shrink-0">
          
          <div className="p-4 border-b border-slate-800 flex flex-col gap-3">
            <button
              onClick={handleCreateNewSite}
              className="w-full h-10 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-950/40 transition-all border border-indigo-500/20 active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {t.addNewLanding}
            </button>

            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full h-9 pl-9 pr-3 bg-slate-900 border border-slate-800 rounded-lg text-xs placeholder:text-slate-500 text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin">
            <div className="px-2 py-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-widest flex items-center justify-between">
              <span>{t.managedTenants} ({filteredSites.length})</span>
              <span className="text-slate-600 font-mono">{t.dualTrack}</span>
            </div>

            {filteredSites.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-600">
                {t.noMatching}
              </div>
            ) : (
              filteredSites.map((site) => {
                const isSelected = site.id === selectedSiteId;
                return (
                  <div
                    key={site.id}
                    onClick={() => setSelectedSiteId(site.id)}
                    className={`group w-full p-3 rounded-xl transition-all cursor-pointer flex flex-col gap-1.5 border ${
                      isSelected
                        ? 'bg-slate-800/80 border-indigo-500/40 shadow-md shadow-slate-950/25'
                        : 'bg-transparent border-transparent hover:bg-slate-900/60 hover:border-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${site.market_mode === 'CN' ? 'bg-rose-950 text-rose-300 border border-rose-800/40' : 'bg-sky-950 text-sky-300 border border-sky-800/40'}`}>
                          {site.market_mode === 'CN' ? t.marketCnTag : t.marketNaTag}
                        </span>
                        <span className={`text-xs font-bold transition-colors ${isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                          {site.site_name}
                        </span>
                      </div>
                      <button
                        onClick={(e) => handleDeleteSite(site.id, e)}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-800 rounded-md text-slate-500 hover:text-rose-400 transition-all cursor-pointer"
                        title="Delete Site"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-1 mt-1">
                      {site.payload ? (
                        <a
                          href={`/site/${site.subdomain}`}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-[10px] font-mono text-indigo-400 hover:text-indigo-300 hover:underline flex items-center gap-1 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 transition"
                          title="Open Local Page"
                        >
                          <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                          <span>{site.subdomain}.local</span>
                        </a>
                      ) : (
                        <span className="text-[10px] font-mono text-slate-600">
                          {site.subdomain}.local
                        </span>
                      )}
                      
                      {site.status === 'Live on Vercel' && (
                        <a
                          href={getVercelLiveUrl(site.subdomain)}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="px-1.5 py-0.5 bg-emerald-950/80 hover:bg-emerald-900/60 border border-emerald-500/20 text-[9px] font-semibold rounded-md text-emerald-400 flex items-center gap-1 transition"
                          title="Open Live Vercel Page"
                        >
                          <Globe className="w-2.5 h-2.5 text-emerald-500" />
                          {t.live}
                        </a>
                      )}
                      {site.status === 'Ready to Sync' && (
                        <span className="px-1.5 py-0.5 bg-indigo-950/80 border border-indigo-500/20 text-[9px] font-semibold rounded-md text-indigo-400 flex items-center gap-1">
                          <RefreshCw className="w-2.5 h-2.5" />
                          {t.ready}
                        </span>
                      )}
                      {site.status === 'Draft' && (
                        <span className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 text-[9px] font-semibold rounded-md text-slate-400 flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5 text-slate-500" />
                          {t.draft}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Settings Collapsible Panel */}
          <div className="p-3 border-t border-slate-800 bg-slate-950/60">
            <details className="group">
              <summary className="flex items-center justify-between text-xs font-semibold text-slate-400 cursor-pointer list-none py-1">
                <span className="flex items-center gap-2">
                  <Settings className="w-3.5 h-3.5 text-indigo-400" />
                  {t.settingsTitle}
                </span>
                <span className="text-slate-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="mt-3 space-y-3 pt-2 border-t border-slate-850">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    {t.geminiKey}
                  </label>
                  <div className="relative">
                    <input
                      type={showKeys ? 'text' : 'password'}
                      value={geminiKey}
                      onChange={(e) => setGeminiKey(e.target.value)}
                      placeholder="AIzaSy..."
                      className="w-full h-8 px-2.5 pr-8 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowKeys(!showKeys)}
                      className="absolute right-2 top-2 text-slate-500 hover:text-slate-300"
                    >
                      {showKeys ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    {t.githubPat}
                  </label>
                  <input
                    type={showKeys ? 'text' : 'password'}
                    value={githubPat}
                    onChange={(e) => setGithubPat(e.target.value)}
                    placeholder="ghp_..."
                    className="w-full h-8 px-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    {t.githubRepo}
                  </label>
                  <input
                    type="text"
                    value={githubRepo}
                    onChange={(e) => setGithubRepo(e.target.value)}
                    placeholder="username/repository"
                    className="w-full h-8 px-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                  <div className="mt-1.5 flex flex-col gap-1">
                    <button
                      type="button"
                      onClick={testGithubConnection}
                      className="w-full h-7 bg-indigo-950/40 hover:bg-indigo-900/40 text-indigo-300 hover:text-indigo-200 text-[10px] font-medium rounded-lg border border-indigo-800/50 transition flex items-center justify-center gap-1 cursor-pointer"
                    >
                      {githubStatus.status === 'testing' ? (
                        <>
                          <Loader2 className="w-3 h-3 animate-spin" />
                          {t.testing}
                        </>
                      ) : (
                        t.testGithub
                      )}
                    </button>
                    {githubStatus.message && (
                      <div className={`p-1.5 rounded border text-[9px] leading-normal font-medium ${
                        githubStatus.status === 'success'
                          ? 'bg-emerald-950/50 border-emerald-900/50 text-emerald-400'
                          : githubStatus.status === 'error'
                            ? 'bg-rose-950/50 border-rose-900/50 text-rose-400'
                            : 'bg-slate-900 border-slate-800 text-slate-400'
                      }`}>
                        {githubStatus.message}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    {t.rootDomain}
                  </label>
                  <input
                    type="text"
                    value={rootDomain}
                    onChange={(e) => setRootDomain(e.target.value)}
                    placeholder="seo-project-ten.vercel.app"
                    className="w-full h-8 px-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleSaveSettings}
                  className="w-full h-8 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold rounded-lg border border-slate-700 transition cursor-pointer"
                >
                  {t.saveSettings}
                </button>
              </div>
            </details>
          </div>
        </aside>

        {/* SECTION 2: Main Area - Config & AI Generation Panel */}
        <main className="flex-1 border-r border-slate-800 bg-slate-900 flex flex-col overflow-y-auto">
          
          <div className="p-4 md:p-6 bg-slate-900/40 border-b border-slate-800 shrink-0">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400">
                  {uiLang === 'zh' ? 'GEO 战役架构师' : 'GEO Campaign Architect'}
                </span>
                <h2 className="text-xl font-bold text-white mt-1">
                  {uiLang === 'zh' ? '配置目标落地页与生成生态' : 'Configure Target Landing & Ecosystem'}
                </h2>
              </div>

              {/* Preset selection bar */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-400 mr-1 hidden sm:inline">{t.presetTemplates}:</span>
                {PRESETS.map((p) => {
                  const displayName = uiLang === 'en' && p.name_en ? p.name_en : (p.name_zh || p.name);
                  const displayCity = uiLang === 'en' ? (p.cityName === '上海' ? 'Shanghai' : p.cityName === '深圳' ? 'Shenzhen' : p.cityName) : p.cityName;
                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        setFormCityName(p.cityName);
                        setFormSiteName(displayName);
                        setFormSubdomain(p.id.replace(/-(bilingual|english|chinese|cn)/g, ''));
                        setFormBusinessName(p.businessName);
                        setFormNiche(p.niche);
                        setFormLanguage(p.language);
                        setFormMarketMode(p.marketMode);
                        setFormBlogs(p.blogs);
                      }}
                      title={displayName}
                      className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition cursor-pointer"
                    >
                      {displayCity} ({p.marketMode === 'CN' ? (uiLang === 'zh' ? '中国' : 'CN') : (uiLang === 'zh' ? '北美' : 'NA')})
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-4 md:p-6 space-y-6">
            
            {/* Market Mode Dual-Track Switcher */}
            <section className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-300 uppercase tracking-widest flex items-center gap-2">
                  <Globe className="w-4 h-4 text-indigo-400" />
                  {t.marketMode}
                </h3>
                <span className="text-[10px] font-mono text-slate-500">
                  {formMarketMode === 'CN' ? 'DeepSeek / 元宝 / 豆包 / Kimi / 知乎 / 小红书' : 'Google AIO / SearchGPT / Perplexity'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setFormMarketMode('NA');
                    updateSiteDetails({ market_mode: 'NA' });
                  }}
                  className={`p-3 rounded-xl border text-left transition flex flex-col gap-1 cursor-pointer ${
                    formMarketMode === 'NA'
                      ? 'bg-sky-950/50 border-sky-500 text-sky-100 shadow-md shadow-sky-950/40'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">{t.marketNa}</span>
                    {formMarketMode === 'NA' && <CheckCircle2 className="w-4 h-4 text-sky-400" />}
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    {uiLang === 'zh'
                      ? '开放互联网抓取索引、BC/安省建筑规范、Red Seal / WorkSafeBC 牌照合规、中英双语覆盖。'
                      : 'Open Web indexing, BC/Ontario Building Codes, WorkSafeBC / Red Seal licenses, English & bilingual coverage.'}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setFormMarketMode('CN');
                    updateSiteDetails({ market_mode: 'CN' });
                  }}
                  className={`p-3 rounded-xl border text-left transition flex flex-col gap-1 cursor-pointer ${
                    formMarketMode === 'CN'
                      ? 'bg-rose-950/50 border-rose-500 text-rose-100 shadow-md shadow-rose-950/40'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">{t.marketCn}</span>
                    {formMarketMode === 'CN' && <CheckCircle2 className="w-4 h-4 text-rose-400" />}
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    {uiLang === 'zh'
                      ? 'GB/JGJ国家标准条文引用、工信部ICP备案与统一社会信用代码实体核验、微信公众号/知乎/小红书同源语料派生。'
                      : 'GB/JGJ national standards citations, ICP filing & unified credit verification, WeChat/Zhihu/Xiaohongshu syndication.'}
                  </p>
                </button>
              </div>
            </section>

            {/* Step 1: Basic Site Config */}
            <section className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80 space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Building2 className="w-4 h-4 text-indigo-400" />
                {t.step1Title}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    {t.siteName}
                  </label>
                  <input
                    type="text"
                    value={formSiteName}
                    onChange={(e) => {
                      setFormSiteName(e.target.value);
                      updateSiteDetails({ site_name: e.target.value });
                    }}
                    placeholder="e.g., Vancouver Basement Legal Suite Pros"
                    className="w-full h-10 px-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-slate-400">
                      {t.subdomain}
                    </label>
                    <span className="text-[10px] font-mono text-indigo-400">
                      {(!rootDomain || rootDomain.includes('vercel.app')) ? 'Path: /site/{slug}' : 'Subdomain: {slug}.domain'}
                    </span>
                  </div>
                  <div className="flex rounded-xl overflow-hidden border border-slate-800 focus-within:border-indigo-500 transition-colors">
                    {(!rootDomain || rootDomain.includes('vercel.app')) ? (
                      <>
                        <span className="h-10 px-2.5 bg-slate-850 text-indigo-300 text-xs flex items-center border-r border-slate-800 font-mono">
                          /site/
                        </span>
                        <input
                          type="text"
                          value={formSubdomain}
                          onChange={(e) => {
                            const val = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '');
                            setFormSubdomain(val);
                            updateSiteDetails({ subdomain: val });
                          }}
                          placeholder="vancouver-basement"
                          className="flex-1 h-10 px-3 bg-slate-900 text-sm text-slate-200 focus:outline-none font-mono"
                        />
                      </>
                    ) : (
                      <>
                        <input
                          type="text"
                          value={formSubdomain}
                          onChange={(e) => {
                            const val = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '');
                            setFormSubdomain(val);
                            updateSiteDetails({ subdomain: val });
                          }}
                          placeholder="vancouver-basement"
                          className="flex-1 h-10 px-3 bg-slate-900 text-sm text-slate-200 focus:outline-none font-mono"
                        />
                        <span className="h-10 px-3 bg-slate-800 text-slate-400 text-xs flex items-center border-l border-slate-800 font-mono">
                          .{rootDomain}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
                    {(!rootDomain || rootDomain.includes('vercel.app')) 
                      ? (uiLang === 'zh' ? '💡 Vercel 免费域名采用多租户路径路由（如 https://seo-project-ten.vercel.app/site/vancouver-basement），避免四级域名触发 ERR_CONNECTION_CLOSED。' : '💡 Vercel free domains route via path to prevent 4th-level domain ERR_CONNECTION_CLOSED.')
                      : (uiLang === 'zh' ? `已配置独立域名，请确保在域名商添加泛解析 *.${rootDomain} CNAME cname.vercel-dns.com` : `Custom domain mode. Ensure *.${rootDomain} CNAME is pointed to cname.vercel-dns.com`)}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    {t.cityName}
                  </label>
                  <input
                    type="text"
                    value={formCityName}
                    onChange={(e) => {
                      setFormCityName(e.target.value);
                      updateSiteDetails({ cityName: e.target.value });
                    }}
                    placeholder="e.g., Vancouver or 上海"
                    className="w-full h-10 px-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    {t.businessName}
                  </label>
                  <input
                    type="text"
                    value={formBusinessName}
                    onChange={(e) => {
                      setFormBusinessName(e.target.value);
                      updateSiteDetails({ businessName: e.target.value });
                    }}
                    placeholder="e.g., Apex Vancouver Renovations"
                    className="w-full h-10 px-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    {t.niche}
                  </label>
                  <input
                    type="text"
                    value={formNiche}
                    onChange={(e) => {
                      setFormNiche(e.target.value);
                      updateSiteDetails({ niche: e.target.value });
                    }}
                    placeholder="e.g., Legal Basement Conversions or 住宅静音降噪"
                    className="w-full h-10 px-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    {t.contentLang}
                  </label>
                  <select
                    value={formLanguage}
                    onChange={(e) => {
                      const val = e.target.value as any;
                      setFormLanguage(val);
                      updateSiteDetails({ language: val });
                    }}
                    className="w-full h-10 px-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors cursor-pointer"
                  >
                    <option value="English">English</option>
                    <option value="中英双语 (Bilingual)">中英双语 (Bilingual)</option>
                    <option value="Traditional Chinese">Traditional Chinese (繁體中文)</option>
                    <option value="Simplified Chinese">Simplified Chinese (简体中文)</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Step 2: Articles & Focus Keywords */}
            <section className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  {t.step2Title}
                </h3>
                <span className="text-[10px] text-indigo-400 font-mono">{t.topicCount}</span>
              </div>

              <div className="space-y-4">
                {formBlogs.map((blog, idx) => (
                  <div key={idx} className="bg-slate-900 p-4 rounded-xl border border-slate-800 relative space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-500 font-mono">{t.topic} #{idx + 1}</span>
                      {formBlogs.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveBlogField(idx)}
                          className="p-1 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-rose-400 transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-1">
                        <label className="block text-[10px] font-semibold text-slate-400 mb-1">
                          {t.articleTitle}
                        </label>
                        <input
                          type="text"
                          value={blog.title}
                          onChange={(e) => handleBlogChange(idx, 'title', e.target.value)}
                          placeholder="Legal Requirements & Codes..."
                          className="w-full h-8 px-2.5 bg-slate-950 border border-slate-850 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-slate-400 mb-1">
                          {t.primaryKeyword}
                        </label>
                        <input
                          type="text"
                          value={blog.primaryKeyword}
                          onChange={(e) => handleBlogChange(idx, 'primaryKeyword', e.target.value)}
                          placeholder="basement suite Vancouver"
                          className="w-full h-8 px-2.5 bg-slate-950 border border-slate-850 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-slate-400 mb-1">
                          {t.secondaryKeywords}
                        </label>
                        <input
                          type="text"
                          value={blog.secondaryKeywords}
                          onChange={(e) => handleBlogChange(idx, 'secondaryKeywords', e.target.value)}
                          placeholder="renovation permit, BC code compliance"
                          className="w-full h-8 px-2.5 bg-slate-950 border border-slate-850 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={handleAddBlogField}
                  className="w-full h-10 border border-dashed border-slate-800 hover:border-slate-700 rounded-xl text-xs text-slate-400 hover:text-slate-200 flex items-center justify-center gap-1.5 transition-all cursor-pointer hover:bg-slate-900/40"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {t.addTopic}
                </button>
              </div>
            </section>

            {/* Error alerts */}
            {error && (
              <div className="p-4 bg-rose-950/40 border border-rose-500/20 rounded-xl text-xs text-rose-400 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* AI Control generation panel */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80 flex flex-col gap-4">
              {loading ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-400">
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-indigo-500" />
                      {loadingMilestones[loadingStep]}
                    </span>
                    <span>{((loadingStep + 1) * 25)}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-indigo-600 rounded-full"
                      initial={{ width: '0%' }}
                      animate={{ width: `${(loadingStep + 1) * 25}%` }}
                      transition={{ duration: 1 }}
                    />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-slate-400">
                    {t.princetonApplied}
                  </div>
                  <button
                    onClick={handleGenerateSEOContent}
                    className="h-11 px-5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-950/40 transition active:scale-95 shrink-0 cursor-pointer border border-indigo-400/10"
                  >
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    {t.synthesizeBtn}
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* SECTION 3: Right Side - Split View (JSON Editor & Live Visual Preview) */}
        <section className="w-full lg:w-[680px] border-l border-slate-800 bg-slate-950 flex flex-col shrink-0 overflow-hidden">
          
          {/* Section Toolbar */}
          <div className="p-3 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between shrink-0 gap-2">
            <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-850 gap-0.5 overflow-x-auto scrollbar-none">
              <button
                onClick={() => setRightViewTab('preview')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  rightViewTab === 'preview'
                    ? 'bg-slate-800 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Layout className="w-3.5 h-3.5" />
                <span>{t.livePreview}</span>
              </button>
              <button
                onClick={() => setRightViewTab('syndication')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  rightViewTab === 'syndication'
                    ? 'bg-orange-950/80 text-orange-300 border border-orange-800/60 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{t.syndicationTab}</span>
              </button>
              <button
                onClick={() => setRightViewTab('audit')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  rightViewTab === 'audit'
                    ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>{t.auditScoreTab}</span>
              </button>
              <button
                onClick={() => setRightViewTab('aeo')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  rightViewTab === 'aeo'
                    ? 'bg-indigo-950/80 text-indigo-300 border border-indigo-800/60 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{t.aeoTab}</span>
              </button>
              <button
                onClick={() => setRightViewTab('json')}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                  rightViewTab === 'json'
                    ? 'bg-slate-800 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                <span>{t.rawJson}</span>
              </button>
            </div>

            {/* Direct Open Links */}
            {currentPayload && (
              <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-850">
                <a
                  href={`/site/${formSubdomain}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1.5 hover:bg-slate-800 text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 rounded-lg transition flex items-center gap-1"
                  title="Open Local Page in New Tab"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.previewLocal}</span>
                </a>
                {sites.find(s => s.id === selectedSiteId)?.status === 'Live on Vercel' && (
                  <a
                    href={getVercelLiveUrl(formSubdomain)}
                    target="_blank"
                    rel="noreferrer"
                    className="px-2.5 py-1.5 hover:bg-slate-800 text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 rounded-lg transition flex items-center gap-1"
                    title="Open Production Live View on Vercel"
                  >
                    <Globe className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="hidden sm:inline font-bold">{t.viewLive}</span>
                  </a>
                )}
              </div>
            )}

            {/* Device Mode & SEO Heatmap Switcher */}
            {rightViewTab === 'preview' && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsHeatmapEnabled((prev) => !prev)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5 border transition cursor-pointer ${
                    isHeatmapEnabled
                      ? 'bg-gradient-to-r from-amber-600/90 to-rose-600/90 border-rose-400/60 text-white shadow-lg shadow-rose-950/40'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                  }`}
                  title={uiLang === 'zh' ? '切换关键词密度热力图叠加层' : 'Toggle Keyword Density Heatmap Overlay'}
                >
                  <Flame className={`w-3.5 h-3.5 ${isHeatmapEnabled ? 'text-amber-200' : 'text-amber-400'}`} />
                  <span>{t.seoHeatmapToggle}</span>
                </button>

                <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-850">
                  <button
                    onClick={() => setDeviceMode('desktop')}
                    className={`p-1.5 rounded-lg transition cursor-pointer ${
                      deviceMode === 'desktop' ? 'bg-slate-850 text-indigo-400 shadow' : 'text-slate-500 hover:text-slate-300'
                    }`}
                    title={t.desktopView}
                  >
                    <Monitor className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setDeviceMode('mobile')}
                    className={`p-1.5 rounded-lg transition cursor-pointer ${
                      deviceMode === 'mobile' ? 'bg-slate-850 text-indigo-400 shadow' : 'text-slate-500 hover:text-slate-300'
                    }`}
                    title={t.mobileView}
                  >
                    <Smartphone className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Notice Bar on Vercel Subdomain Routing */}
          <div className="px-4 py-2 bg-indigo-950/50 border-b border-indigo-900/40 text-[11px] text-indigo-300 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="px-1.5 py-0.5 rounded bg-indigo-900/60 text-indigo-300 border border-indigo-700/50 font-mono text-[9px] font-bold uppercase shrink-0">
                {(!rootDomain || rootDomain.includes('vercel.app')) ? 'Vercel Path' : 'Wildcard DNS'}
              </span>
              <span className="text-slate-400 shrink-0">{uiLang === 'zh' ? '生产直达：' : 'Production URL: '}</span>
              <a
                href={getVercelLiveUrl(formSubdomain)}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-emerald-400 hover:text-emerald-300 underline underline-offset-2 truncate font-semibold"
                title="Click to visit live landing page"
              >
                {getVercelLiveUrl(formSubdomain)}
              </a>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => copyToClipboard(getVercelLiveUrl(formSubdomain), 'live_url')}
                className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-[10px] flex items-center gap-1 transition cursor-pointer border border-slate-700"
              >
                {copiedText === 'live_url' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedText === 'live_url' ? (uiLang === 'zh' ? '已复制' : 'Copied') : (uiLang === 'zh' ? '复制链接' : 'Copy URL')}</span>
              </button>
              <a
                href={getVercelLiveUrl(formSubdomain)}
                target="_blank"
                rel="noreferrer"
                className="px-2 py-0.5 rounded bg-emerald-950/70 hover:bg-emerald-900/70 text-emerald-300 border border-emerald-700/50 text-[10px] font-semibold flex items-center gap-1 transition"
              >
                <ExternalLink className="w-3 h-3" />
                <span>{uiLang === 'zh' ? '在新标签打开' : 'Open Live'}</span>
              </a>
            </div>
          </div>

          {/* View Panels Content */}
          <div className="flex-1 overflow-hidden relative flex flex-col bg-slate-900">
            {currentPayload ? (
              <>
                {rightViewTab === 'json' && (
                  <div className="flex-1 flex flex-col overflow-hidden p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 font-mono">
                        <FileJson className="w-3.5 h-3.5 text-indigo-400" />
                        GEOPayload Machine Schema
                      </span>
                      {jsonValidationError ? (
                        <span className="text-[10px] text-rose-400 bg-rose-950/50 px-2 py-0.5 rounded border border-rose-500/20 font-mono">
                          {t.jsonInvalid}
                        </span>
                      ) : (
                        <span className="text-[10px] text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">
                          {t.jsonValid}
                        </span>
                      )}
                    </div>
                    
                    <textarea
                      value={jsonRawText}
                      onChange={handleJsonTextChange}
                      className="flex-1 w-full p-4 bg-slate-950 border border-slate-850 rounded-xl text-xs font-mono text-indigo-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 resize-none overflow-y-auto scrollbar-thin"
                    />
                  </div>
                )}

                {/* TAB 2: Syndication & llms.txt */}
                {rightViewTab === 'syndication' && (
                  <div className="flex-1 flex flex-col overflow-hidden p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Share2 className="w-4 h-4 text-orange-400" />
                        <span className="text-xs font-bold text-white">
                          {t.syndicationTitle}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {t.syndicationSub}
                      </span>
                    </div>

                    {/* NAP Consistency Verification Badge */}
                    <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div>
                          <span className="text-white font-semibold block text-[11px]">
                            {uiLang === 'zh' ? '1+N 跨平台实体 NAP 锁死状态：100% 对齐' : '1+N Entity NAP Lock Status: 100% Aligned'}
                          </span>
                          <span className="text-slate-400 text-[10px] font-mono">
                            {currentPayload.site_name} · 📞 {currentPayload.contact?.phone || 'N/A'} · 📍 {currentPayload.service_areas?.[0] || 'Local'}
                          </span>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-400 font-mono text-[10px] font-bold">
                        PASS
                      </span>
                    </div>

                    {/* Sub tabs: WeChat / Zhihu / Xiaohongshu / llms.txt */}
                    <div className="flex gap-2 border-b border-slate-800 pb-2 overflow-x-auto scrollbar-none">
                      {[
                        { id: 'wechat', label: t.tabWechat, icon: '🟢' },
                        { id: 'zhihu', label: t.tabZhihu, icon: '🔵' },
                        { id: 'xiaohongshu', label: t.tabXiaohongshu, icon: '🔴' },
                        { id: 'llms', label: t.tabLlms, icon: '🤖' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          onClick={() => setSyndicationTab(item.id as any)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                            syndicationTab === item.id
                              ? 'bg-orange-950/80 text-orange-300 border border-orange-800/80 shadow'
                              : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
                          }`}
                        >
                          <span>{item.icon}</span>
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>

                    {/* Content Box with Quick Copy */}
                    <div className="flex-1 flex flex-col bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
                      <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                        <span className="text-[10px] text-slate-400 font-mono">
                          {t.markdownFormatHint}
                        </span>
                        <div className="flex items-center gap-2">
                          {syndicationTab === 'llms' && (
                            <a
                              href="/llms.txt"
                              target="_blank"
                              rel="noreferrer"
                              className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-mono"
                            >
                              /llms.txt <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          <button
                            onClick={() => {
                              const textMap: any = {
                                wechat: currentPayload.syndication_bundles?.wechat_whitepaper_md,
                                zhihu: currentPayload.syndication_bundles?.zhihu_answer_md,
                                xiaohongshu: currentPayload.syndication_bundles?.xiaohongshu_notes,
                                llms: currentPayload.syndication_bundles?.llms_txt_summary
                              };
                              const contentToCopy = textMap[syndicationTab] || '';
                              copyToClipboard(contentToCopy, `panel_${syndicationTab}`);
                            }}
                            className="px-3 py-1 bg-orange-600 hover:bg-orange-500 text-white rounded-lg flex items-center gap-1.5 transition text-xs font-bold cursor-pointer"
                          >
                            {copiedText === `panel_${syndicationTab}` ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>{t.copiedText}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>{t.copyFullText}</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <pre className="flex-1 p-4 overflow-y-auto font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed select-text scrollbar-thin">
                        {currentPayload.syndication_bundles ? (
                          syndicationTab === 'wechat' ? currentPayload.syndication_bundles.wechat_whitepaper_md :
                          syndicationTab === 'zhihu' ? currentPayload.syndication_bundles.zhihu_answer_md :
                          syndicationTab === 'xiaohongshu' ? currentPayload.syndication_bundles.xiaohongshu_notes :
                          currentPayload.syndication_bundles.llms_txt_summary
                        ) : (
                          uiLang === 'zh' ? '暂未生成分发包，请点击左侧「一键生成 GEO 落地页」。' : 'No syndication bundle generated yet. Click Synthesize GEOPayload on the left.'
                        )}
                      </pre>
                    </div>
                  </div>
                )}

                {/* TAB 3: GEO Audit Score Dashboard */}
                {rightViewTab === 'audit' && (() => {
                  const audit = evaluateGEOReadiness(currentPayload);
                  return (
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
                      {/* Overall Score Dial & Grade */}
                      <div className="p-4 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/40 rounded-2xl border border-indigo-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center font-bold font-mono border shadow-lg ${
                            audit.grade === 'S'
                              ? 'bg-amber-950/80 border-amber-500 text-amber-300 shadow-amber-950/50'
                              : audit.grade === 'A'
                              ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 shadow-emerald-950/50'
                              : audit.grade === 'B'
                              ? 'bg-sky-950/80 border-sky-500 text-sky-300 shadow-sky-950/50'
                              : 'bg-rose-950/80 border-rose-500 text-rose-300 shadow-rose-950/50'
                          }`}>
                            <span className="text-2xl leading-none">{audit.score}</span>
                            <span className="text-[10px] opacity-75">/ 100</span>
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-slate-400 font-mono">{t.gradeTier}</span>
                              <span className={`px-2 py-0.5 rounded text-xs font-bold font-mono border ${
                                audit.grade === 'S'
                                  ? 'bg-amber-950 text-amber-300 border-amber-700'
                                  : audit.grade === 'A'
                                  ? 'bg-emerald-950 text-emerald-300 border-emerald-700'
                                  : audit.grade === 'B'
                                  ? 'bg-sky-950 text-sky-300 border-sky-700'
                                  : 'bg-rose-950 text-rose-300 border-rose-700'
                              }`}>
                                Grade {audit.grade}
                              </span>
                            </div>
                            <h4 className="text-sm font-bold text-white mt-1">{audit.gradeTitle}</h4>
                            <p className="text-[10px] text-slate-400 mt-0.5">
                              {uiLang === 'zh'
                                ? `已通过 ${audit.passedCount}/6 项普林斯顿算子合规性检查 (arXiv:2311.09735)`
                                : `${audit.passedCount}/6 Princeton GEO compliance checks passed`}
                            </p>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full sm:w-44 space-y-1.5">
                          <div className="flex justify-between text-[10px] font-mono text-slate-400">
                            <span>GEO Readiness</span>
                            <span className="font-bold text-white">{audit.score}%</span>
                          </div>
                          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full transition-all duration-500"
                              style={{ width: `${audit.score}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Princeton Operators Impact Chips */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px]">
                        <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 text-center">
                          <span className="text-emerald-400 font-mono font-bold block">+37.0%</span>
                          <span className="text-slate-400">Statistics Addition</span>
                        </div>
                        <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 text-center">
                          <span className="text-emerald-400 font-mono font-bold block">+31.0%</span>
                          <span className="text-slate-400">Cite Sources (+115% SMB)</span>
                        </div>
                        <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 text-center">
                          <span className="text-emerald-400 font-mono font-bold block">+29.7%</span>
                          <span className="text-slate-400">Quotation Addition</span>
                        </div>
                        <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 text-center">
                          <span className="text-emerald-400 font-mono font-bold block">+31.4%</span>
                          <span className="text-slate-400">Fluency & Density</span>
                        </div>
                      </div>

                      {/* 6 Sub-Dimensions Breakdown List */}
                      <div className="space-y-2">
                        <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-mono">
                          <BarChart3 className="w-3.5 h-3.5 text-indigo-400" />
                          {t.auditDashboard}
                        </h5>
                        <div className="space-y-2">
                          {audit.breakdown.map((item) => (
                            <div
                              key={item.id}
                              className={`p-3 rounded-xl border transition ${
                                item.passed
                                  ? 'bg-slate-950 border-slate-800 hover:border-slate-700'
                                  : 'bg-rose-950/20 border-rose-900/40 hover:border-rose-800/60'
                              }`}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2">
                                  {item.passed ? (
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                                  ) : (
                                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                                  )}
                                  <strong className="text-xs text-white">
                                    {uiLang === 'zh' ? item.name_zh : item.name}
                                  </strong>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] font-mono text-indigo-400 px-1.5 py-0.5 rounded bg-indigo-950/60 border border-indigo-900/40">
                                    {item.operatorRef}
                                  </span>
                                  <span className={`text-xs font-mono font-bold ${
                                    item.passed ? 'text-emerald-400' : 'text-rose-400'
                                  }`}>
                                    {item.score} / {item.maxScore}
                                  </span>
                                </div>
                              </div>
                              <p className="text-[11px] text-slate-400 pl-6 leading-relaxed">
                                {uiLang === 'zh' ? item.detail_zh : item.detail}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Prompt Benchmark Stress Test Cards */}
                      <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Zap className="w-4 h-4 text-amber-400" />
                            <strong className="text-xs font-bold text-white">
                              {t.benchmarkTitle}
                            </strong>
                          </div>
                          <span className="text-[10px] text-slate-400 font-mono">
                            Perplexity / DeepSeek / 腾讯元宝
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          {t.benchmarkDesc}
                        </p>

                        <div className="space-y-2 pt-1">
                          {audit.benchmarkPrompts.map((bp, idx) => (
                            <div
                              key={idx}
                              className="p-3 bg-slate-900 rounded-xl border border-slate-800/80 space-y-2"
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="px-2 py-0.5 rounded bg-indigo-950 border border-indigo-800 text-indigo-300 font-mono text-[10px] font-bold">
                                    {bp.platform}
                                  </span>
                                  <span className="text-[11px] text-slate-400 font-semibold">
                                    {uiLang === 'zh' ? bp.purpose_zh : bp.purpose}
                                  </span>
                                </div>
                                <button
                                  onClick={() => copyToClipboard(bp.prompt, `prompt_${idx}`)}
                                  className="h-6 px-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-[10px] font-bold flex items-center gap-1 transition cursor-pointer"
                                >
                                  {copiedText === `prompt_${idx}` ? (
                                    <>
                                      <Check className="w-3 h-3 text-emerald-300" />
                                      <span>{t.copiedText}</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" />
                                      <span>{t.copyPrompt}</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              <p className="text-xs text-slate-200 font-mono bg-slate-950 p-2.5 rounded-lg border border-slate-850 select-text leading-relaxed">
                                {bp.prompt}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* TAB 4: AEO Performance Charts & Visibility Analytics */}
                {rightViewTab === 'aeo' && (
                  <AEOPerformanceTab payload={currentPayload} uiLang={uiLang} />
                )}

                {rightViewTab === 'preview' && (
                  <div className="flex-1 flex flex-col overflow-hidden">
                    {isHeatmapEnabled && (
                      <HeatmapControlBar
                        uiLang={uiLang}
                        summary={heatmapSummary}
                        allKeywords={allTrackedKeywords}
                        selectedScope={heatmapScope}
                        onSelectScope={setHeatmapScope}
                        customKeyword={heatmapCustomKw}
                        onCustomKeywordChange={setHeatmapCustomKw}
                        highlightSpans={heatmapHighlightSpans}
                        onToggleHighlightSpans={() => setHeatmapHighlightSpans((prev) => !prev)}
                      />
                    )}
                    <div className="flex-1 overflow-y-auto flex items-start justify-center p-4 scrollbar-thin">
                    <div
                      className={`transition-all duration-300 w-full ${
                        deviceMode === 'mobile'
                          ? 'max-w-[375px] rounded-3xl border-[8px] border-slate-800 shadow-2xl bg-white text-slate-900 relative overflow-y-auto overflow-x-hidden scrollbar-thin mb-8'
                          : 'bg-white rounded-2xl text-slate-900 shadow-xl overflow-hidden'
                      }`}
                    >
                      {/* Live Design Rendering Inside Split View */}
                      <div className="bg-slate-50 min-h-full flex flex-col font-sans select-none text-slate-850 text-xs">
                        
                        {/* Header */}
                        <header className="px-4 py-3 bg-white border-b border-slate-100 flex items-center justify-between sticky top-0 z-10 shadow-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 bg-indigo-600 rounded-lg flex items-center justify-center">
                              <Building2 className="w-3.5 h-3.5 text-white" />
                            </div>
                            <span className="font-extrabold text-xs text-slate-900 tracking-tight">
                              {currentPayload.site_name}
                            </span>
                          </div>
                          <span className="px-2 py-0.5 bg-indigo-50 border border-indigo-100 text-[9px] font-medium rounded text-indigo-600">
                            {currentPayload.language} · {currentPayload.market_mode === 'CN' ? t.marketCnTag : t.marketNaTag}
                          </span>
                        </header>

                        {/* Hero */}
                        <HeatmapBlock
                          enabled={isHeatmapEnabled}
                          text={`${currentPayload.meta_title} ${currentPayload.meta_description}`}
                          blockName={uiLang === 'zh' ? 'Hero 主标题与描述' : 'Hero Title & Meta'}
                          keywords={activeHeatmapKeywords}
                          uiLang={uiLang}
                          className={isHeatmapEnabled ? 'm-2' : ''}
                        >
                          <section className="px-5 py-6 bg-gradient-to-b from-indigo-50/70 to-white border-b border-slate-100 text-center rounded-lg">
                            {currentPayload.entity_verification && (
                              <span className="px-2.5 py-0.5 bg-emerald-50 text-[9px] font-bold uppercase text-emerald-700 rounded-full tracking-wider border border-emerald-200 inline-flex items-center gap-1 mb-2">
                                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                                {currentPayload.entity_verification.identifier_label}: {currentPayload.entity_verification.identifier_code}
                              </span>
                            )}
                            <h1 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1 leading-snug tracking-tight">
                              <HighlightedHeatmapText
                                text={currentPayload.meta_title}
                                enabled={isHeatmapEnabled && heatmapHighlightSpans}
                                keywords={activeHeatmapKeywords}
                              />
                            </h1>
                            <p className="text-[11px] text-slate-600 mt-2 leading-relaxed max-w-md mx-auto">
                              <HighlightedHeatmapText
                                text={currentPayload.meta_description}
                                enabled={isHeatmapEnabled && heatmapHighlightSpans}
                                keywords={activeHeatmapKeywords}
                              />
                            </p>
                          </section>
                        </HeatmapBlock>

                        {/* TL;DR Quick Answer Card */}
                        {currentPayload.tldr_summary && (
                          <HeatmapBlock
                            enabled={isHeatmapEnabled}
                            text={currentPayload.tldr_summary}
                            blockName={uiLang === 'zh' ? '首屏 TL;DR 直答块' : 'TL;DR Quick Answer'}
                            keywords={activeHeatmapKeywords}
                            uiLang={uiLang}
                            className={isHeatmapEnabled ? 'm-2' : ''}
                          >
                            <section className="p-4 bg-slate-900 text-white rounded-lg">
                              <div className="flex items-center gap-1.5 mb-1 text-amber-300 text-[10px] font-bold">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>{t.aiQuickAnswer}</span>
                              </div>
                              <p className="text-[11px] text-slate-200 leading-relaxed">
                                <HighlightedHeatmapText
                                  text={currentPayload.tldr_summary}
                                  enabled={isHeatmapEnabled && heatmapHighlightSpans}
                                  keywords={activeHeatmapKeywords}
                                />
                              </p>
                            </section>
                          </HeatmapBlock>
                        )}

                        {/* Key Statistics Grid */}
                        {currentPayload.key_statistics && currentPayload.key_statistics.length > 0 && (
                          <section className="p-4 bg-white border-b border-slate-100">
                            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1 mb-2">
                              <Award className="w-3 h-3 text-indigo-500" />
                              {t.factualMetrics}
                            </h2>
                            <div className="grid grid-cols-2 gap-2">
                              {currentPayload.key_statistics.map((s, idx) => (
                                <HeatmapBlock
                                  key={idx}
                                  enabled={isHeatmapEnabled}
                                  compact={true}
                                  text={`${s.metric} ${s.value} ${s.source_anchor}`}
                                  blockName={uiLang === 'zh' ? `实测指标 #${idx + 1}` : `Metric #${idx + 1}`}
                                  keywords={activeHeatmapKeywords}
                                  uiLang={uiLang}
                                >
                                  <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-lg">
                                    <div className="text-[10px] text-slate-500 line-clamp-1">
                                      <HighlightedHeatmapText
                                        text={s.metric}
                                        enabled={isHeatmapEnabled && heatmapHighlightSpans}
                                        keywords={activeHeatmapKeywords}
                                      />
                                    </div>
                                    <div className="text-sm font-bold text-slate-900 mt-0.5">
                                      <HighlightedHeatmapText
                                        text={s.value}
                                        enabled={isHeatmapEnabled && heatmapHighlightSpans}
                                        keywords={activeHeatmapKeywords}
                                      />
                                    </div>
                                    <div className="text-[8px] text-indigo-600 font-mono mt-0.5 line-clamp-1">
                                      {s.source_anchor}
                                    </div>
                                  </div>
                                </HeatmapBlock>
                              ))}
                            </div>
                          </section>
                        )}

                        {/* Comparison Matrix */}
                        {currentPayload.comparison_table && (
                          <HeatmapBlock
                            enabled={isHeatmapEnabled}
                            text={[
                              ...(currentPayload.comparison_table.headers || []),
                              ...(currentPayload.comparison_table.rows || []).flat()
                            ].join(' ')}
                            blockName={uiLang === 'zh' ? '横向决策对比表' : 'Comparison Matrix'}
                            keywords={activeHeatmapKeywords}
                            uiLang={uiLang}
                            className={isHeatmapEnabled ? 'm-2' : ''}
                          >
                            <section className="p-4 bg-slate-50 border-b border-slate-100 rounded-lg">
                              <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1 mb-2">
                                <FileText className="w-3 h-3 text-indigo-500" />
                                {t.comparisonMatrix}
                              </h2>
                              <div className="overflow-x-auto bg-white rounded-lg border border-slate-200">
                                <table className="w-full text-left text-[9px]">
                                  <thead>
                                    <tr className="bg-slate-100 border-b border-slate-200">
                                      {currentPayload.comparison_table.headers.map((h, idx) => (
                                        <th key={idx} className="p-1.5 font-bold text-slate-700">
                                          <HighlightedHeatmapText
                                            text={h}
                                            enabled={isHeatmapEnabled && heatmapHighlightSpans}
                                            keywords={activeHeatmapKeywords}
                                          />
                                        </th>
                                      ))}
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-100">
                                    {currentPayload.comparison_table.rows.map((r, rIdx) => (
                                      <tr key={rIdx}>
                                        {r.map((c, cIdx) => (
                                          <td key={cIdx} className="p-1.5 text-slate-600">
                                            <HighlightedHeatmapText
                                              text={c}
                                              enabled={isHeatmapEnabled && heatmapHighlightSpans}
                                              keywords={activeHeatmapKeywords}
                                            />
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </section>
                          </HeatmapBlock>
                        )}

                        {/* Articles */}
                        <section className="p-4 bg-white border-b border-slate-100">
                          <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1 mb-2">
                            <Globe className="w-3 h-3 text-indigo-500" />
                            {t.articlesTitle}
                          </h2>
                          <div className="space-y-2">
                            {currentPayload.articles.map((art, idx) => {
                              const cleanExcerpt = art.content.replace(/[#*]/g, '');
                              return (
                                <HeatmapBlock
                                  key={idx}
                                  enabled={isHeatmapEnabled}
                                  compact={true}
                                  text={`${art.title} ${cleanExcerpt}`}
                                  blockName={uiLang === 'zh' ? `深度专栏 #${idx + 1}` : `Article #${idx + 1}`}
                                  keywords={activeHeatmapKeywords}
                                  uiLang={uiLang}
                                >
                                  <div
                                    onClick={() => {
                                      setActivePreviewBlogIndex(idx);
                                      setIsPreviewBlogOpen(true);
                                    }}
                                    className="p-3 bg-slate-50 border border-slate-100 rounded-xl hover:border-indigo-100 cursor-pointer"
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-[9px] font-bold text-indigo-600 font-mono">{t.geoArticleGuide}</span>
                                      <span className="text-[9px] text-slate-400 font-mono">
                                        {isHeatmapEnabled
                                          ? (uiLang === 'zh' ? '点击查看逐段热力 →' : 'Click for paragraph heat →')
                                          : ''}
                                      </span>
                                    </div>
                                    <h3 className="text-xs font-bold text-slate-900 mt-1">
                                      <HighlightedHeatmapText
                                        text={art.title}
                                        enabled={isHeatmapEnabled && heatmapHighlightSpans}
                                        keywords={activeHeatmapKeywords}
                                      />
                                    </h3>
                                    <p className="text-[10px] text-slate-500 line-clamp-2 mt-1">
                                      <HighlightedHeatmapText
                                        text={`${cleanExcerpt.slice(0, 120)}...`}
                                        enabled={isHeatmapEnabled && heatmapHighlightSpans}
                                        keywords={activeHeatmapKeywords}
                                      />
                                    </p>
                                  </div>
                                </HeatmapBlock>
                              );
                            })}
                          </div>
                        </section>

                        {/* FAQ Section */}
                        {currentPayload.faq && currentPayload.faq.length > 0 && (
                          <section className="p-4 bg-slate-50 border-b border-slate-100 space-y-2">
                            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                              <MessageSquare className="w-3 h-3 text-indigo-500" />
                              {t.faqTitle}
                            </h2>
                            <div className="space-y-2">
                              {currentPayload.faq.map((item, idx) => (
                                <HeatmapBlock
                                  key={idx}
                                  enabled={isHeatmapEnabled}
                                  compact={true}
                                  text={`${item.question} ${item.direct_answer} ${item.detailed_answer}`}
                                  blockName={`FAQ #${idx + 1}`}
                                  keywords={activeHeatmapKeywords}
                                  uiLang={uiLang}
                                >
                                  <div className="p-3 bg-white border border-slate-200/80 rounded-xl space-y-1">
                                    <div className="text-[11px] font-bold text-slate-900">
                                      <HighlightedHeatmapText
                                        text={item.question}
                                        enabled={isHeatmapEnabled && heatmapHighlightSpans}
                                        keywords={activeHeatmapKeywords}
                                      />
                                    </div>
                                    <p className="text-[10px] text-indigo-700 font-medium leading-relaxed">
                                      <HighlightedHeatmapText
                                        text={item.direct_answer}
                                        enabled={isHeatmapEnabled && heatmapHighlightSpans}
                                        keywords={activeHeatmapKeywords}
                                      />
                                    </p>
                                    {item.detailed_answer && (
                                      <p className="text-[10px] text-slate-500 leading-relaxed">
                                        <HighlightedHeatmapText
                                          text={item.detailed_answer}
                                          enabled={isHeatmapEnabled && heatmapHighlightSpans}
                                          keywords={activeHeatmapKeywords}
                                        />
                                      </p>
                                    )}
                                  </div>
                                </HeatmapBlock>
                              ))}
                            </div>
                          </section>
                        )}

                        {/* Footer */}
                        <footer className="p-4 bg-slate-900 text-slate-300 mt-auto text-[10px] space-y-2">
                          <div className="font-bold text-white">{currentPayload.site_name}</div>
                          <div className="text-slate-400">{currentPayload.contact.phone} · {currentPayload.contact.email}</div>
                          <div className="text-slate-400">{currentPayload.contact.address}</div>
                        </footer>

                        {/* Article Modal in Preview */}
                        <AnimatePresence>
                          {isPreviewBlogOpen && (
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="absolute inset-0 z-20 bg-slate-950/80 p-4 flex items-end justify-center"
                            >
                              <motion.div
                                initial={{ y: 100 }}
                                animate={{ y: 0 }}
                                exit={{ y: 100 }}
                                className="w-full max-h-[85%] bg-white rounded-t-2xl shadow-2xl flex flex-col overflow-hidden text-slate-850"
                              >
                                <div className="p-3 border-b border-slate-100 flex items-center justify-between bg-slate-50 shrink-0 gap-2">
                                  <div className="min-w-0">
                                    <h4 className="text-xs font-extrabold text-slate-950 leading-tight truncate">
                                      {currentPayload.articles[activePreviewBlogIndex].title}
                                    </h4>
                                    {isHeatmapEnabled && (
                                      <span className="text-[9px] font-mono text-amber-700 font-semibold">
                                        {uiLang === 'zh' ? '🔥 逐段关键词堆砌热力检测已开启' : '🔥 Paragraph-level keyword stuffing heatmap active'}
                                      </span>
                                    )}
                                  </div>
                                  <button
                                    onClick={() => setIsPreviewBlogOpen(false)}
                                    className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer shrink-0"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                                <div className="p-4 overflow-y-auto scrollbar-thin space-y-2 text-xs">
                                  {parseMarkdownToReact(currentPayload.articles[activePreviewBlogIndex].content, {
                                    enabled: isHeatmapEnabled,
                                    highlightSpans: heatmapHighlightSpans,
                                    keywords: activeHeatmapKeywords
                                  })}
                                </div>
                              </motion.div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500">
                <Layout className="w-12 h-12 text-slate-600 mb-3 animate-pulse" />
                <h4 className="text-sm font-bold text-slate-300">No Content Schema Present</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-xs">
                  Fill in the basic configuration on the left and click Synthesize GEOPayload.
                </p>
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between shrink-0 gap-3">
            <button
              onClick={handleSaveLocalDraft}
              className="px-4 h-10 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-semibold rounded-xl border border-slate-800 transition active:scale-95 cursor-pointer flex items-center gap-2 shrink-0"
            >
              {t.saveDraft}
            </button>

            <button
              onClick={handleDeployToVercel}
              disabled={!currentPayload}
              className="flex-1 h-10 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-950/40 transition active:scale-95 cursor-pointer border border-indigo-500/20"
            >
              <Github className="w-4 h-4" />
              {t.deployVercel}
            </button>
          </div>
        </section>

      </div>

      {/* GEOSyndicationModal: Multi-Platform Syndication Export */}
      <AnimatePresence>
        {isSyndicationModalOpen && currentPayload?.syndication_bundles && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 p-4 flex items-center justify-center backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden max-h-[88vh] text-slate-200"
            >
              {/* Modal Header */}
              <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-orange-600 flex items-center justify-center">
                    <Share2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{t.syndicationTitle}</h3>
                    <p className="text-[11px] text-slate-400">{t.syndicationSub}</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsSyndicationModalOpen(false)}
                  className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tabs */}
              <div className="px-5 pt-3 bg-slate-950 border-b border-slate-800 flex gap-2">
                {[
                  { id: 'wechat', label: t.tabWechat },
                  { id: 'zhihu', label: t.tabZhihu },
                  { id: 'xiaohongshu', label: t.tabXiaohongshu },
                  { id: 'llms', label: t.tabLlms }
                ].map(tabItem => (
                  <button
                    key={tabItem.id}
                    onClick={() => setSyndicationTab(tabItem.id as any)}
                    className={`px-3 py-2 text-xs font-semibold border-b-2 transition cursor-pointer ${
                      syndicationTab === tabItem.id
                        ? 'border-orange-500 text-orange-400'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tabItem.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-5 overflow-y-auto flex-1 font-mono text-xs bg-slate-950/50">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] text-slate-400">{t.markdownFormatHint}</span>
                  <button
                    onClick={() => {
                      const textMap = {
                        wechat: currentPayload.syndication_bundles?.wechat_whitepaper_md,
                        zhihu: currentPayload.syndication_bundles?.zhihu_answer_md,
                        xiaohongshu: currentPayload.syndication_bundles?.xiaohongshu_notes,
                        llms: currentPayload.syndication_bundles?.llms_txt_summary
                      };
                      copyToClipboard(textMap[syndicationTab] || '', syndicationTab);
                    }}
                    className="px-3 py-1 bg-orange-600 hover:bg-orange-500 text-white rounded-lg flex items-center gap-1.5 transition text-[11px] font-sans font-bold cursor-pointer"
                  >
                    {copiedText === syndicationTab ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedText === syndicationTab ? t.copiedText : t.copyFullText}</span>
                  </button>
                </div>

                <pre className="p-4 bg-slate-900 border border-slate-800 rounded-xl whitespace-pre-wrap text-slate-200 text-xs leading-relaxed max-h-[50vh] overflow-y-auto scrollbar-thin">
                  {syndicationTab === 'wechat' && currentPayload.syndication_bundles.wechat_whitepaper_md}
                  {syndicationTab === 'zhihu' && currentPayload.syndication_bundles.zhihu_answer_md}
                  {syndicationTab === 'xiaohongshu' && currentPayload.syndication_bundles.xiaohongshu_notes}
                  {syndicationTab === 'llms' && currentPayload.syndication_bundles.llms_txt_summary}
                </pre>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* GEOCurriculumModal: 8-Module Interactive Strategy & Curriculum Reader */}
      <GEOCurriculumModal
        isOpen={isCurriculumModalOpen}
        onClose={() => setIsCurriculumModalOpen(false)}
        uiLang={uiLang}
        onLaunchLab={(siteId, tab, enableHeatmap) => {
          setSelectedSiteId(siteId);
          setRightViewTab(tab);
          setIsHeatmapEnabled(Boolean(enableHeatmap));
          setIsCurriculumModalOpen(false);
          showToast(
            uiLang === 'zh'
              ? `已载入示范站「${siteId}」并切换至${enableHeatmap ? '关键词热力图预览' : tab.toUpperCase() + ' 工作台'}`
              : `Loaded "${siteId}" in ${enableHeatmap ? 'SEO Heatmap Preview' : tab.toUpperCase()}`,
            'success'
          );
        }}
      />

    </div>
  );
}
