import React, { useState, useEffect, useRef } from 'react';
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
  CheckCircle,
  Clock,
  Send,
  Loader2,
  X,
  FileJson,
  Layers
} from 'lucide-react';
import { SEOPayload, BlogInput } from './types';

interface SiteItem {
  id: string;
  subdomain: string;
  site_name: string;
  cityName: string;
  businessName: string;
  niche: string;
  language: 'English' | 'Traditional Chinese' | 'Simplified Chinese' | '中英双语 (Bilingual)';
  status: 'Draft' | 'Generating' | 'Ready to Sync' | 'Live on Vercel';
  lastUpdated: string;
  blogs: BlogInput[];
  payload: SEOPayload | null;
}

// Default pre-loaded sites to make the dashboard instantly high-fidelity
const DEFAULT_SITES: SiteItem[] = [
  {
    id: 'vancouver-basement',
    subdomain: 'vancouver-basement',
    site_name: 'Vancouver Basement Legal Suite Pros',
    cityName: 'Vancouver',
    businessName: 'Apex Vancouver Renovations',
    niche: 'Basement Renovation',
    language: '中英双语 (Bilingual)',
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
    payload: {
      site_name: 'Vancouver Basement Legal Suite Pros',
      language: '中英双语 (Bilingual)',
      meta_title: 'Top Legal Basement Suite Renovators in Vancouver | Custom Conversions',
      meta_description: 'Expert basement suite legal conversions in Vancouver. High ROI rental designs, full permit handling, and premium bilingual service. Get your free quote!',
      contact: {
        email: 'vancouver.basement.service@gmail.com',
        whatsapp: '+1 (604) 555-8912',
        wechat: 'CA-VAN-REN88',
        phone: '+1 (604) 555-3344',
        address: '1428 West Broadway, Vancouver, BC, V6H 1H2, Canada'
      },
      service_areas: ['Kitsilano', 'West End', 'Mount Pleasant', 'Grandview-Woodland', 'Kerrisdale', 'Richmond', 'Burnaby', 'Coquitlam'],
      articles: [
        {
          title: 'Vancouver Basement Suite Legal Requirements & Permits',
          primary_keyword: 'basement suite Vancouver',
          secondary_keywords: ['renovation permit', 'suite code compliance', 'secondary suite layout'],
          content: "### Legal secondary suites in Vancouver\nBuilding a legal **basement suite Vancouver** is one of the smartest ways to generate steady rental income while adding substantial value to your property. However, navigating the city's strict building bylaws can be daunting. Before starting construction, securing an official **renovation permit** from the city is an absolute requirement.\n\n### Code Compliance & Safety\nOur experienced team guarantees full **suite code compliance**, including crucial specifications such as ceiling height minimums (typically 6.5 feet), proper drywall fire-separation barriers, and independent heating systems. When drawing your **secondary suite layout**, we optimize natural light penetration and egress window dimensions to ensure your new tenant feels safe and comfortable."
        },
        {
          title: 'How a Secondary Suite Boosts Your Vancouver Home Value',
          primary_keyword: 'basement renovation investment',
          secondary_keywords: ['rental income', 'home valuation GTA', 'tenant ready'],
          content: "### High-Yield Property Improvements\nInvesting in a high-quality **basement renovation investment** offers one of the highest returns of any home improvement project in British Columbia. By converting underutilized storage space into a beautiful, **tenant ready** self-contained dwelling, homeowners can secure immediate, consistent **rental income** to offset rising mortgage rates.\n\n### Premium Finishes & Returns\nModern tenants are willing to pay a premium for high-end flooring, custom cabinetry, and reliable appliances. When you complete your basement conversion, your overall **home valuation GTA** (and Greater Vancouver) index shoots up, protecting your equity and positioning your home as a prime asset in Canada's competitive real estate market."
        }
      ]
    }
  },
  {
    id: 'toronto-insulation',
    subdomain: 'toronto-insulation',
    site_name: 'Toronto Attic & Home Insulation',
    cityName: 'Toronto',
    businessName: 'GTA Thermal Shields',
    niche: 'Attic Insulation & Home Comfort',
    language: 'English',
    status: 'Ready to Sync',
    lastUpdated: '2026-07-20 01:10',
    blogs: [
      {
        title: 'Preparing Your Toronto Home for Winter: Attic Insulation Guide',
        primaryKeyword: 'attic insulation Toronto',
        secondaryKeywords: 'energy rebate, heat loss GTA, R-value standard, cold draft prevention'
      }
    ],
    payload: {
      site_name: 'GTA Thermal Shields',
      language: 'English',
      meta_title: 'Toronto Attic Insulation Services | Save Up to 30% on Heating',
      meta_description: 'Professional attic insulation & home comfort services in Toronto & GTA. High R-Value blown-in fiberglass, energy rebates, and drafts prevention.',
      contact: {
        email: 'toronto.insulation.service@gmail.com',
        whatsapp: '+1 (416) 555-7281',
        wechat: 'CA-TOR-REN09',
        phone: '+1 (416) 555-9012',
        address: '340 Yonge Street, Toronto, ON, M5B 1R8, Canada'
      },
      service_areas: ['North York', 'Scarborough', 'Etobicoke', 'Downtown Toronto', 'Mississauga', 'Markham', 'Vaughan', 'Richmond Hill'],
      articles: [
        {
          title: 'Preparing Your Toronto Home for Winter: Attic Insulation Guide',
          primary_keyword: 'attic insulation Toronto',
          secondary_keywords: ['energy rebate', 'heat loss GTA', 'R-value standard', 'cold draft prevention'],
          content: "### Beat the Toronto Freeze\nAs winter approaches, upgrading your **attic insulation Toronto** is the single most effective way to lower utility bills and improve home comfort. Up to 30% of warm air escapes through an under-insulated roof, causing massive **heat loss GTA** and high energy costs. Our professional blow-in services focus on **cold draft prevention** to seal all micro-gaps.\n\n### Government Rebates & R-Values\nWe install high-performance fiberglass that meets the rigorous **R-value standard** (R-60) required for northern climates. Homeowners are often eligible for an official government **energy rebate** of up to $2,500, which heavily subsidizes the initial installation costs and delivers returns from day one."
        }
      ]
    }
  },
  {
    id: 'calgary-decks',
    subdomain: 'calgary-decks',
    site_name: 'Calgary Deck & Patio Builders',
    cityName: 'Calgary',
    businessName: 'YYC TimberCraft',
    niche: 'Custom Outdoor Living & Decks',
    language: 'Traditional Chinese',
    status: 'Draft',
    lastUpdated: '2026-07-20 00:45',
    blogs: [
      {
        title: 'Calgary Climate-Resistant Composite Decking Guide',
        primaryKeyword: 'Calgary deck construction',
        secondaryKeywords: 'composite decking YYC, winter snow load, pressure treated wood, low maintenance outdoor'
      }
    ],
    payload: {
      site_name: 'YYC TimberCraft Decks',
      language: 'Traditional Chinese',
      meta_title: '卡加利專業戶外露台建造 | 耐寒複合木高質量施工',
      meta_description: '卡加利專屬戶外露台與庭院建造。抗極寒複合木、專業防腐木結構。我們提供免費估價，打造完美戶外生活空間。',
      contact: {
        email: 'calgary.decks.service@gmail.com',
        whatsapp: '+1 (403) 555-4811',
        wechat: 'CA-CAL-REN12',
        phone: '+1 (403) 555-1982',
        address: '815 8th Avenue SW, Calgary, AB, T2P 1H7, Canada'
      },
      service_areas: ['Beltline', 'Kensington', 'Bridgeland', 'Marda Loop', 'Altadore', 'Bowness', 'Tuscany', 'Signal Hill'],
      articles: [
        {
          title: 'Calgary Climate-Resistant Composite Decking Guide',
          primary_keyword: 'Calgary deck construction',
          secondary_keywords: ['composite decking YYC', 'winter snow load', 'pressure treated wood', 'low maintenance outdoor'],
          content: "### 應對卡加利嚴冬的露台建造\n在進行 **Calgary deck construction** 時，材料的抗候性是首要考量。卡加利的氣候溫差極大，冬季常有厚重積雪。傳統木材容易因潮濕和極寒而開裂，因此越來越多業主選擇高質量的 **composite decking YYC**（複合木材料）。\n\n### 複合木與防腐木的抉擇\n雖然 **pressure treated wood**（防腐木）具有極高的性價比，但需要每年保養維護。相比之下，優質的複合木不僅能完美抵禦 **winter snow load**，還具備防褪色、防霉和免刷漆等優點，是打造 **low maintenance outdoor**（低維護戶外生活空間）的最佳投資方案。"
        }
      ]
    }
  }
];

export default function App() {
  // Public multi-tenant site rendering states
  const [isPublicSite, setIsPublicSite] = useState<boolean>(false);
  const [publicSubdomain, setPublicSubdomain] = useState<string>('');
  const [publicPayload, setPublicPayload] = useState<SEOPayload | null>(null);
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
        // 1. Try Vite client-side dynamic import first (works 100% serverless in Vercel production!)
        try {
          const siteModules = (import.meta as any).glob('/src/data/sites/*.json');
          const targetKey = `/src/data/sites/${sub}.json`;
          if (siteModules[targetKey]) {
            const mod = await siteModules[targetKey]();
            const payload = (mod as any).default || mod;
            if (payload && payload.site_name) {
              setPublicPayload(payload as SEOPayload);
              setPublicLoading(false);
              return;
            }
          }
        } catch (globErr) {
          console.warn("Vite glob dynamic import failed, trying next methods:", globErr);
        }

        // 2. Try Local/Express API fetch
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
          console.warn("Express API load failed, trying next methods:", apiErr);
        }

        // 3. Try GitHub Raw Content fallback (for newly deployed pages before Vercel build completes)
        const savedRepo = localStorage.getItem('settings_github_repo') || '';
        if (savedRepo) {
          try {
            const githubRawUrl = `https://raw.githubusercontent.com/${savedRepo}/main/src/data/sites/${sub}.json`;
            const res = await fetch(githubRawUrl);
            if (res.ok) {
              const data = await res.json();
              if (data && data.site_name) {
                setPublicPayload(data);
                setPublicLoading(false);
                return;
              }
            }
          } catch (ghErr) {
            console.warn("GitHub Raw load failed:", ghErr);
          }
        }

        // 4. Fallback to localStorage (for instant local browser previewing of local drafts)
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

        // 5. Fallback to pre-loaded defaults
        const matchingDefault = DEFAULT_SITES.find(s => s.subdomain === sub);
        if (matchingDefault && matchingDefault.payload) {
          setPublicPayload(matchingDefault.payload);
          setPublicLoading(false);
          return;
        }

        setPublicError(`Could not load site payload for subdomain "${sub}". Make sure you have generated the content schema and deployed it.`);
        setPublicLoading(false);
      };

      loadSitePayload();
    }
  }, []);

  // Sites list state
  const [sites, setSites] = useState<SiteItem[]>([]);
  const [selectedSiteId, setSelectedSiteId] = useState<string>('vancouver-basement');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Active form config values
  const [formSiteName, setFormSiteName] = useState<string>('');
  const [formSubdomain, setFormSubdomain] = useState<string>('');
  const [formCityName, setFormCityName] = useState<string>('Vancouver');
  const [formBusinessName, setFormBusinessName] = useState<string>('');
  const [formNiche, setFormNiche] = useState<string>('');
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

  // Split View Right Column Tabs & Toggles
  const [rightViewTab, setRightViewTab] = useState<'preview' | 'json'>('preview');
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  
  // JSON Editor raw text input
  const [jsonRawText, setJsonRawText] = useState<string>('');
  const [jsonValidationError, setJsonValidationError] = useState<string | null>(null);

  // Interactive Live Preview active states
  const [activePreviewBlogIndex, setActivePreviewBlogIndex] = useState<number>(0);
  const [isPreviewBlogOpen, setIsPreviewBlogOpen] = useState<boolean>(false);

  // General Toast State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  // Copy helper check states
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const loadingMilestones = [
    'Analyzing regional search intent & local volume...',
    'Synthesizing localized email & telecom channels (WhatsApp & WeChat integrations)...',
    'Generating semantic neighborhood matrices (mapping real coverage zones)...',
    'Authoring comprehensive, bolded Markdown articles conforming to absolute keyword density limits...'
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

  // Initial load
  useEffect(() => {
    // 1. Load Settings
    const key = localStorage.getItem('settings_gemini_key') || '';
    const pat = localStorage.getItem('settings_github_pat') || '';
    const repo = localStorage.getItem('settings_github_repo') || '';
    const dom = localStorage.getItem('settings_root_domain') || 'vercel.app';
    setGeminiKey(key);
    setGithubPat(pat);
    setGithubRepo(repo);
    setRootDomain(dom);

    // 2. Load Sites
    const savedSites = localStorage.getItem('seo_sites');
    if (savedSites) {
      try {
        const parsed = JSON.parse(savedSites) as SiteItem[];
        setSites(parsed);
        if (parsed.length > 0) {
          setSelectedSiteId(parsed[0].id);
        }
      } catch (e) {
        console.error('Failed to parse saved sites', e);
        setSites(DEFAULT_SITES);
        localStorage.setItem('seo_sites', JSON.stringify(DEFAULT_SITES));
      }
    } else {
      setSites(DEFAULT_SITES);
      localStorage.setItem('seo_sites', JSON.stringify(DEFAULT_SITES));
    }
  }, []);

  // Sync active site details to form inputs when selection changes
  useEffect(() => {
    const activeSite = sites.find(s => s.id === selectedSiteId);
    if (activeSite) {
      setFormSiteName(activeSite.site_name);
      setFormSubdomain(activeSite.subdomain);
      setFormCityName(activeSite.cityName);
      setFormBusinessName(activeSite.businessName);
      setFormNiche(activeSite.niche);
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

  // Toast trigger helper
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  // Copy to clipboard helper
  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    showToast('Copied to clipboard!', 'success');
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Helper to get robust live Vercel campaign URL bypassing wildcard DNS issues
  const getVercelLiveUrl = (sub: string) => {
    const dom = rootDomain ? rootDomain.trim() : 'vercel.app';
    if (dom.includes('vercel.app')) {
      // Direct root domain with query params, e.g. seo-project-ten.vercel.app/?site=vancouver-basement
      return `https://${dom}/?site=${sub}`;
    }
    // Custom domain, e.g. vancouver-basement.my-seo-network.com
    return `https://${sub}.${dom}`;
  };

  // Save Settings handler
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
        if (response.status === 404) {
          setGithubStatus({
            status: 'error',
            message: `Error 404: Repository not found. Ensure repository name is exactly matching (e.g., "username/repository") and your token has the "repo" scope (Classic PAT) or "Contents: Read/Write" permission (Fine-Grained PAT).`
          });
        } else if (response.status === 401) {
          setGithubStatus({
            status: 'error',
            message: `Error 401: Unauthorized. The token is invalid or expired.`
          });
        } else {
          const errText = await response.text();
          setGithubStatus({
            status: 'error',
            message: `Error ${response.status}: ${errText || 'Connection failed'}`
          });
        }
      }
    } catch (err: any) {
      setGithubStatus({
        status: 'error',
        message: `Network error: ${err.message || 'Could not connect to GitHub'}`
      });
    }
  };

  // Create New Site
  const handleCreateNewSite = () => {
    const id = `site_${Date.now()}`;
    const newSite: SiteItem = {
      id,
      subdomain: 'new-subdomain',
      site_name: 'New Localized Renovations',
      cityName: 'Vancouver',
      businessName: 'Apex Renovations',
      niche: 'Basement Conversion',
      language: '中英双语 (Bilingual)',
      status: 'Draft',
      lastUpdated: new Date().toISOString().slice(0, 16).replace('T', ' '),
      blogs: [
        {
          title: 'Premium Renovations & Code Standards',
          primaryKeyword: 'renovations Vancouver',
          secondaryKeywords: 'renovation codes, building design, local general contractor'
        }
      ],
      payload: null
    };

    const updated = [newSite, ...sites];
    setSites(updated);
    localStorage.setItem('seo_sites', JSON.stringify(updated));
    setSelectedSiteId(id);
    showToast('New site draft initialized!', 'info');
  };

  // Delete Site
  const handleDeleteSite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this site? This action cannot be undone.')) {
      const filtered = sites.filter(s => s.id !== id);
      setSites(filtered);
      localStorage.setItem('seo_sites', JSON.stringify(filtered));
      if (selectedSiteId === id && filtered.length > 0) {
        setSelectedSiteId(filtered[0].id);
      }
      showToast('Site deleted from manager.', 'info');
    }
  };

  // Update specific site parameters in list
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

  // Form blog changes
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

  // Save current local draft (manual save)
  const handleSaveLocalDraft = async () => {
    updateSiteDetails({
      site_name: formSiteName,
      subdomain: formSubdomain,
      cityName: formCityName,
      businessName: formBusinessName,
      niche: formNiche,
      language: formLanguage,
      blogs: formBlogs,
      status: 'Draft'
    });

    // Save the payload locally to workspace filesystem if present
    const activeSite = sites.find(s => s.id === selectedSiteId);
    if (activeSite && activeSite.payload) {
      try {
        await fetch(`${window.location.origin}/api/local/save`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subdomain: formSubdomain, payload: activeSite.payload })
        });
        console.log("Saved current payload to local workspace filesystem.");
      } catch (e) {
        console.warn('Local save failed:', e);
      }
    }
    showToast('Site draft changes saved locally!', 'success');
  };

  // Call Gemini to generate content
  const handleGenerateSEOContent = async () => {
    setLoading(true);
    setError(null);

    // Dynamic field validation
    if (!formSiteName || !formSubdomain || !formCityName || !formBusinessName || !formNiche) {
      setError('Please fill in all Basic Site Config parameters.');
      setLoading(false);
      return;
    }

    if (formBlogs.some(b => !b.title.trim() || !b.primaryKeyword.trim())) {
      setError('All blogs must contain a Title and a Primary Keyword.');
      setLoading(false);
      return;
    }

    try {
      let generatedPayload: SEOPayload | null = null;
      let success = false;

      // 1. Try Backend Proxy First
      try {
        const response = await fetch(`${window.location.origin}/api/generate`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-gemini-key': geminiKey // Pass user custom key if set
          },
          body: JSON.stringify({
            cityName: formCityName,
            businessName: formBusinessName,
            niche: formNiche,
            language: formLanguage,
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
            generatedPayload = await response.json() as SEOPayload;
            success = true;
          }
        }
      } catch (proxyErr) {
        console.warn("Backend proxy content generation failed or unavailable, checking client-side direct fallback:", proxyErr);
      }

      // 2. If proxy didn't succeed, do a direct browser-to-Gemini REST API call if apiKey is set
      if (!success) {
        if (!geminiKey) {
          throw new Error('Backend proxy is unavailable (static hosting), and no GEMINI_API_KEY is configured in Settings for client-side fallback.');
        }

        console.log("Using browser direct client-side Gemini API integration...");
        
        const blogsPromptList = formBlogs.map((b, index) => {
          return `Blog ${index + 1}:
- Title: "${b.title}"
- Primary Keyword: "${b.primaryKeyword}"
- Secondary Keywords: "${b.secondaryKeywords}"`;
        }).join("\n\n");

        const systemInstruction = `You are an elite SEO Strategist, Local Lead Generation Architect, and Multilingual Content Engineer.
Your task is to generate localized business metadata and highly-optimized, natural SEO articles for a renovation or service business in Canada.

Generate a JSON object conforming exactly to the response schema.

### Strict Synthesis Rules for Contact Info:
Based on the city "${formCityName}" and business "${formBusinessName}", synthesize realistic, localized but dummy contact details matching these exact rules:
1. Email: must follow "{city_lowercase}.{business_lowercase_no_spaces}.service@gmail.com". E.g. vancouver.apexrenos.service@gmail.com
2. WhatsApp: Must follow "+1 ({local_area_code}) 555-xxxx" where xxxx is a random 4-digit number.
   - For Vancouver, local area code is 604 or 778.
   - For Toronto, 416 or 647.
   - For Calgary, 403.
   - Format: +1 (604) 555-1234
3. WeChat (微信): Must follow "CA-{CITY_ABBR}-REN{random_2_digits}". E.g., CA-VAN-REN88 for Vancouver, CA-TOR-REN09 for Toronto, CA-CAL-REN12 for Calgary.
4. Local Phone: Must follow "+1 ({local_area_code}) 555-yyyy" where yyyy is a DIFFERENT 4-digit number from WhatsApp's xxxx.
5. Local Address: must follow "{Random_Street_Number} {Real_Street_Name}, {City}, {Province}, {Random_Postcode_Matching_Province}, Canada"
   - Match correct province (BC for Vancouver, ON for Toronto, AB for Calgary).
   - Match correct postcode prefix (V for BC, M for ON, T for AB). E.g. V6B 1A1, M5V 1J2, T2P 2M1.

### Service Areas Rule:
Provide a realistic list of 5-8 actual neighborhoods or surrounding suburbs in "${formCityName}".

### SEO Article Writing Rules:
For each blog requested below, write a high-quality article between 300 and 500 words.
- Naturally embed the specified Primary Keyword (at least 2-3 times) and ALL Secondary Keywords (at least 1-2 times each) into the body.
- You MUST highlight the embedded keywords using markdown bold formatting **keyword**.
- The tone must be professional, localized, trustworthy, and informative.
- Formatted as clean Markdown inside the content string (use ### headings, bullet points, etc. No HTML elements).
- Write in the requested language: "${formLanguage}".
  - If "中英双语 (Bilingual)" is requested, provide clear bilingual paragraphs (e.g. English paragraph, followed by its Chinese translation paragraph) inside the same article.
  - If "Traditional Chinese" is requested, write the article and titles fully in Traditional Chinese.
  - If "Simplified Chinese" is requested, write the article and titles fully in Simplified Chinese.
  - If "English" is requested, write fully in English.`;

        const userPrompt = `Generate localized SEO payload for:
City: ${formCityName}
Business Name: ${formBusinessName}
Niche: ${formNiche}
Language: ${formLanguage}

Requested Blog Articles to Generate:
${blogsPromptList || "Generate 1 highly optimized article relevant to this business niche and city."}`;

        // Call the standard Gemini REST API
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`;
        
        const geminiBody = {
          contents: [
            {
              parts: [
                {
                  text: userPrompt
                }
              ]
            }
          ],
          systemInstruction: {
            parts: [
              {
                text: systemInstruction
              }
            ]
          },
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: {
                site_name: { type: "STRING" },
                language: { type: "STRING" },
                meta_title: { type: "STRING", description: "60-70 characters long, highly optimized for click-through rate" },
                meta_description: { type: "STRING", description: "150-160 characters long, compelling meta description summary" },
                contact: {
                  type: "OBJECT",
                  properties: {
                    email: { type: "STRING" },
                    whatsapp: { type: "STRING" },
                    wechat: { type: "STRING" },
                    phone: { type: "STRING" },
                    address: { type: "STRING" }
                  },
                  required: ["email", "whatsapp", "wechat", "phone", "address"]
                },
                service_areas: {
                  type: "ARRAY",
                  items: { type: "STRING" },
                  description: "List of 5 to 8 real local neighborhoods or suburbs in this city"
                },
                articles: {
                  type: "ARRAY",
                  items: {
                    type: "OBJECT",
                    properties: {
                      title: { type: "STRING" },
                      primary_keyword: { type: "STRING" },
                      secondary_keywords: {
                        type: "ARRAY",
                        items: { type: "STRING" }
                      },
                      content: { type: "STRING", description: "Markdown formatted text, 300-500 words, with keywords highlighted in bold **" }
                    },
                    required: ["title", "primary_keyword", "secondary_keywords", "content"]
                  }
                }
              },
              required: ["site_name", "language", "meta_title", "meta_description", "contact", "service_areas", "articles"]
            }
          }
        };

        const res = await fetch(geminiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(geminiBody)
        });

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Direct Gemini API error: ${res.status} - ${errorText}`);
        }

        const resData = await res.json();
        const text = resData?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) {
          throw new Error("No content text received from direct Gemini API response.");
        }

        generatedPayload = JSON.parse(text.trim()) as SEOPayload;
        success = true;
      }

      if (!generatedPayload) {
        throw new Error('Failed to parse generated payload.');
      }
      
      // Update local lists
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

      // Automatically write to local workspace filesystem
      try {
        await fetch(`${window.location.origin}/api/local/save`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subdomain: formSubdomain, payload: generatedPayload })
        });
        console.log("Successfully auto-saved payload to local workspace filesystem.");
      } catch (localSaveErr) {
        console.warn('Local workspace save failed:', localSaveErr);
      }

      showToast('SEO Payload successfully generated via Gemini!', 'success');
      setRightViewTab('preview');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred during API content generation.');
    } finally {
      setLoading(false);
    }
  };

  // Real-time Raw JSON editing sync handler
  const handleJsonTextChange = async (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const rawVal = e.target.value;
    setJsonRawText(rawVal);

    try {
      const parsed = JSON.parse(rawVal) as SEOPayload;
      setJsonValidationError(null);
      // Validated. Dynamically update without setting site status to draft
      updateSiteDetails({ payload: parsed });

      // Automatically write valid JSON to local workspace filesystem
      try {
        await fetch(`${window.location.origin}/api/local/save`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subdomain: formSubdomain, payload: parsed })
        });
      } catch (localSaveErr) {
        console.warn('Local workspace save failed:', localSaveErr);
      }
    } catch (err: any) {
      setJsonValidationError(err.message || 'Invalid JSON syntax');
    }
  };

  // Deploy / Sync directly to Github repository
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

    showToast('Starting secure commit flow...', 'info');

    try {
      let success = false;
      let resultData: any = null;

      // Try backend proxy first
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
          const contentType = response.headers.get("content-type");
          if (contentType && contentType.includes("application/json")) {
            resultData = await response.json();
            if (resultData && resultData.success) {
              success = true;
            }
          }
        }
      } catch (proxyErr) {
        console.warn("Backend proxy commit failed or unavailable, falling back to client-side direct commit:", proxyErr);
      }

      // If backend proxy didn't succeed, fall back to direct browser-to-GitHub API call
      if (!success) {
        console.log("Using browser direct client-side GitHub integration...");
        const pathInRepo = `src/data/sites/${activeSite.subdomain}.json`;
        const url = `https://api.github.com/repos/${githubRepo}/contents/${pathInRepo}`;

        // Step 1: Check if file already exists to get SHA
        let sha: string | undefined;
        try {
          const getRes = await fetch(url, {
            headers: {
              "Authorization": `Bearer ${githubPat}`,
              "Accept": "application/vnd.github+json"
            }
          });
          if (getRes.ok) {
            const fileData = await getRes.json() as any;
            sha = fileData.sha;
          }
        } catch (err) {
          console.log("File does not exist yet or error reading SHA client-side:", err);
        }

        // Step 2: Push commit (base64 encoded JSON)
        const utf8Bytes = new TextEncoder().encode(JSON.stringify(activeSite.payload, null, 2));
        let binString = "";
        for (let i = 0; i < utf8Bytes.length; i++) {
          binString += String.fromCharCode(utf8Bytes[i]);
        }
        const contentBase64 = window.btoa(binString);

        const commitBody = {
          message: `Deploy localized landing page for subdomain: ${activeSite.subdomain}`,
          content: contentBase64,
          sha: sha
        };

        const putRes = await fetch(url, {
          method: "PUT",
          headers: {
            "Authorization": `Bearer ${githubPat}`,
            "Accept": "application/vnd.github+json",
            "Content-Type": "application/json"
          },
          body: JSON.stringify(commitBody)
        });

        if (!putRes.ok) {
          const errorText = await putRes.text();
          throw new Error(`Direct GitHub API error: ${putRes.status} - ${errorText}`);
        }

        resultData = await putRes.json();
        success = true;
      }

      if (success) {
        updateSiteDetails({ status: 'Live on Vercel' });
        showToast('Repository updated successfully! Vercel redeployment triggered.', 'success');
      } else {
        throw new Error('Could not complete GitHub deployment via proxy or client-side direct fallback.');
      }
    } catch (err: any) {
      console.error(err);
      showToast(`Deployment error: ${err.message}`, 'error');
    }
  };

  // Simple, elegant Markdown formatting regex parser for the Live Preview
  const parseMarkdownToReact = (md: string) => {
    if (!md) return null;
    const lines = md.split('\n');
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('###')) {
        return <h3 key={idx} className="text-base font-bold text-slate-800 mt-4 mb-2">{trimmed.replace(/^###\s*/, '')}</h3>;
      }
      if (trimmed.startsWith('##')) {
        return <h2 key={idx} className="text-lg font-bold text-slate-800 mt-5 mb-2 border-b pb-1">{trimmed.replace(/^##\s*/, '')}</h2>;
      }
      if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
        return <li key={idx} className="ml-4 list-disc text-slate-600 my-1">{trimmed.replace(/^[-*]\s*/, '')}</li>;
      }
      if (trimmed === '') {
        return <div key={idx} className="h-2" />;
      }

      // Handle bold **keyword** highlighting
      const parts = line.split('**');
      return (
        <p key={idx} className="text-slate-600 text-sm leading-relaxed my-2">
          {parts.map((part, pIdx) => {
            if (pIdx % 2 === 1) {
              return (
                <strong key={pIdx} className="text-indigo-600 font-semibold bg-indigo-50 px-1 py-0.5 rounded border border-indigo-100/30">
                  {part}
                </strong>
              );
            }
            return part;
          })}
        </p>
      );
    });
  };

  // Auto-calculated fields for dummy matching
  const getSelectedSitePayload = () => {
    const activeSite = sites.find(s => s.id === selectedSiteId);
    return activeSite ? activeSite.payload : null;
  };

  const currentPayload = getSelectedSitePayload();

  // Filter sites list on query
  const filteredSites = sites.filter(s => 
    s.site_name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.subdomain.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.cityName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isPublicSite) {
    if (publicLoading) {
      return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-slate-100">
          <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center animate-spin mb-4 shadow-lg shadow-indigo-950/40">
            <RefreshCw className="w-6 h-6 text-indigo-100" />
          </div>
          <p className="text-sm font-semibold tracking-wide text-slate-300 animate-pulse">
            Loading Live Local Tenant Campaign...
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
                Go to SEO Admin Dashboard
              </a>
            </div>
          </div>
        </div>
      );
    }

    // Beautiful Public SEO Landing Page
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans relative antialiased selection:bg-indigo-600 selection:text-white">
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
            <span className="px-3 py-1 bg-indigo-50 border border-indigo-100 text-xs font-semibold rounded-full text-indigo-600 hidden sm:inline-block">
              {publicPayload.language}
            </span>
            <button
              onClick={() => setIsPublicLeadModalOpen(true)}
              className="h-9 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-sm transition active:scale-95 cursor-pointer"
            >
              Get Free Estimate
            </button>
          </div>
        </header>

        {/* Hero Banner Section */}
        <section className="px-6 py-16 sm:py-24 bg-gradient-to-b from-indigo-50/70 via-indigo-50/20 to-white text-center relative overflow-hidden">
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            <span className="px-3 py-1 bg-indigo-100/60 text-[11px] font-bold uppercase text-indigo-600 rounded-full tracking-wider shadow-sm border border-indigo-200/30">
              🛡️ Verified Local Canadian Contractor
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-6 leading-tight tracking-tight max-w-2xl">
              {publicPayload.meta_title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed max-w-xl mx-auto">
              {publicPayload.meta_description}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => setIsPublicLeadModalOpen(true)}
                className="w-full sm:w-auto h-11 px-6 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-indigo-200 transition active:scale-95 cursor-pointer"
              >
                Instant Online Quote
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

        {/* Coverage Areas Panel */}
        <section className="py-12 bg-white border-y border-slate-100 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-4">
              <MapPin className="w-4 h-4 text-indigo-500" />
              Service Areas & Neighbourhood Coverage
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

        {/* Informational Blogs / Articles Section */}
        <section className="py-16 px-6 max-w-4xl mx-auto flex-1">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-6">
            <Globe className="w-4 h-4 text-indigo-500" />
            Expert Guidance & Local Resources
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
                    SEO Article Guide
                  </span>
                  <span className="text-xs text-slate-400 group-hover:text-indigo-600 transition flex items-center gap-1">
                    Read Post <ExternalLink className="w-3 h-3" />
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

        {/* Footer with Synthesized Contact Info */}
        <footer className="bg-slate-900 text-slate-300 py-16 px-6 border-t border-slate-800">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Localized Service Directory</span>
                <h3 className="text-lg font-bold text-white mt-1">{publicPayload.site_name}</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Leading localized renovation and service provider across major municipal neighborhoods in Canada. Licensed, insured, and safety-compliant.
              </p>
              <div className="text-[10px] text-slate-500">
                © 2026 {publicPayload.site_name}. All rights reserved.
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Local Headquarters</h4>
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
                  <span>WhatsApp: {publicPayload.contact.whatsapp}</span>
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

        {/* Modal 1: Article Reader */}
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
                    <span className="text-[10px] font-mono font-bold text-indigo-600 uppercase tracking-widest">SEO Resource Audit Guide</span>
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
                  {/* Highlighted Keywords info bar */}
                  <div className="p-4 bg-indigo-50/50 border border-indigo-100/30 rounded-xl">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-600 block mb-1">
                      Target Search Keywords
                    </span>
                    <p className="text-xs text-slate-600 leading-normal">
                      Primary keyword: <strong className="text-indigo-600">"{publicPayload.articles[publicActiveBlogIdx].primary_keyword}"</strong>. Secondary terms: <strong className="text-slate-700">{publicPayload.articles[publicActiveBlogIdx].secondary_keywords.join(', ')}</strong> are highlighted dynamically in our copy below.
                    </p>
                  </div>

                  {/* Body copy parsed */}
                  <div className="space-y-3">
                    {parseMarkdownToReact(publicPayload.articles[publicActiveBlogIdx].content)}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal 2: Get Free Estimate / Quote Lead Capture Form */}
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
                    <span className="text-[10px] font-mono font-bold text-indigo-600 uppercase tracking-widest">Get a Quote</span>
                    <h4 className="text-base font-extrabold text-slate-950 leading-tight">
                      Request a Free Consultation
                    </h4>
                  </div>
                  <button
                    onClick={() => {
                      setIsPublicLeadModalOpen(false);
                      setLeadSubmitted(false);
                      setLeadName('');
                      setLeadEmail('');
                      setLeadPhone('');
                      setLeadMessage('');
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
                      <h4 className="text-base font-bold text-slate-900">Consultation Requested!</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Thank you for your interest! A local estimator from our team will contact you shortly at your provided phone number or email address to finalize details.
                      </p>
                      <button
                        onClick={() => {
                          setIsPublicLeadModalOpen(false);
                          setLeadSubmitted(false);
                          setLeadName('');
                          setLeadEmail('');
                          setLeadPhone('');
                          setLeadMessage('');
                        }}
                        className="mt-4 h-9 px-5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl cursor-pointer"
                      >
                        Close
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
                        }, 1200);
                      }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={leadName}
                          onChange={(e) => setLeadName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full h-10 px-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">Email Address</label>
                          <input
                            type="email"
                            required
                            value={leadEmail}
                            onChange={(e) => setLeadEmail(e.target.value)}
                            placeholder="john@example.com"
                            className="w-full h-10 px-3 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-600 mb-1">Phone Number</label>
                          <input
                            type="tel"
                            required
                            value={leadPhone}
                            onChange={(e) => setLeadPhone(e.target.value)}
                            placeholder="+1 (604) 555-0192"
                            className="w-full h-10 px-3 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-indigo-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Message / Project Description</label>
                        <textarea
                          required
                          value={leadMessage}
                          onChange={(e) => setLeadMessage(e.target.value)}
                          placeholder="Describe your project size, budget, and neighborhood..."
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
                            Submitting Request...
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            Send Request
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
      <header className="h-16 border-b border-slate-800 bg-slate-950 px-6 flex items-center justify-between shrink-0 sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-900/30 border border-indigo-500/25">
            <Layers className="w-5 h-5 text-indigo-100" />
          </div>
          <div>
            <h1 className="font-bold text-base tracking-tight text-white flex items-center gap-2">
              SEO Multi-Tenant Site Manager
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 bg-slate-800 rounded-md text-slate-400 border border-slate-700 font-normal">v2.1</span>
            </h1>
            <p className="text-xs text-slate-400 hidden sm:block">AI-Powered Canadian Local Landers Generator</p>
          </div>
        </div>

        {/* Sync Indicator */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="hidden md:flex items-center gap-2 text-slate-400">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span>Server Time: 2026-07-20 01:27</span>
          </div>
          <div className="h-4 w-px bg-slate-800 hidden md:block"></div>
          <div className="flex items-center gap-2 px-2.5 py-1 bg-slate-800 border border-slate-700 rounded-lg text-emerald-400">
            <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase tracking-wider font-semibold">Workspace Live</span>
          </div>
        </div>
      </header>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* SECTION 1: Sidebar Site List Manager */}
        <aside className="w-full lg:w-80 border-r border-slate-800 bg-slate-950 flex flex-col shrink-0">
          
          {/* Action Header */}
          <div className="p-4 border-b border-slate-800 flex flex-col gap-3">
            <button
              onClick={handleCreateNewSite}
              className="w-full h-10 bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-950/40 transition-all border border-indigo-500/20 active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add New Site Draft
            </button>

            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search subdomains or cities..."
                className="w-full h-9 pl-9 pr-3 bg-slate-900 border border-slate-800 rounded-lg text-xs placeholder:text-slate-500 text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          </div>

          {/* List items */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin">
            <div className="px-2 py-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-widest flex items-center justify-between">
              <span>Canadian Tenants ({filteredSites.length})</span>
              <span className="text-slate-600 font-mono">50-500 target range</span>
            </div>

            {filteredSites.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-600">
                No matching landing pages found.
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
                      <span className={`text-xs font-bold transition-colors ${isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                        {site.site_name}
                      </span>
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
                      
                      {/* Interactive Badge Statuses */}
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
                          Live
                        </a>
                      )}
                      {site.status === 'Ready to Sync' && (
                        <span className="px-1.5 py-0.5 bg-indigo-950/80 border border-indigo-500/20 text-[9px] font-semibold rounded-md text-indigo-400 flex items-center gap-1">
                          <RefreshCw className="w-2.5 h-2.5" />
                          Ready
                        </span>
                      )}
                      {site.status === 'Draft' && (
                        <span className="px-1.5 py-0.5 bg-slate-800 border border-slate-700 text-[9px] font-semibold rounded-md text-slate-400 flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5 text-slate-500" />
                          Draft
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Bottom Settings Config Widget */}
          <div className="p-4 border-t border-slate-800 bg-slate-950">
            <details className="group">
              <summary className="list-none flex items-center justify-between cursor-pointer text-xs font-semibold text-slate-400 hover:text-white select-none">
                <span className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-indigo-400" />
                  Credentials & Settings
                </span>
                <span className="transition-transform group-open:rotate-180">▼</span>
              </summary>
              
              <div className="mt-4 space-y-3 pt-2 border-t border-slate-800/80">
                {/* GEMINI API KEY */}
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center justify-between">
                    <span>Gemini API Key</span>
                    <button
                      type="button"
                      onClick={() => setShowKeys(!showKeys)}
                      className="text-slate-500 hover:text-slate-300 transition"
                    >
                      {showKeys ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    </button>
                  </label>
                  <input
                    type={showKeys ? 'text' : 'password'}
                    value={geminiKey}
                    onChange={(e) => setGeminiKey(e.target.value)}
                    placeholder="Auto or enter GEMINI_API_KEY"
                    className="w-full h-8 px-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>

                {/* GITHUB PAT */}
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    GitHub Token (PAT)
                  </label>
                  <input
                    type={showKeys ? 'text' : 'password'}
                    value={githubPat}
                    onChange={(e) => setGithubPat(e.target.value)}
                    placeholder="ghp_..."
                    className="w-full h-8 px-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>

                {/* GITHUB REPO */}
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    GitHub Target Repo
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
                      className="w-full h-7 bg-indigo-950/40 hover:bg-indigo-900/40 text-indigo-300 hover:text-indigo-200 text-[10px] font-medium rounded-lg border border-indigo-800/50 transition flex items-center justify-center gap-1"
                    >
                      {githubStatus.status === 'testing' ? (
                        <>
                          <Loader2 className="w-3 h-3 animate-spin" />
                          Testing Connection...
                        </>
                      ) : (
                        'Test GitHub Connection'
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

                {/* ROOT DOMAIN */}
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Vercel Root Domain
                  </label>
                  <input
                    type="text"
                    value={rootDomain}
                    onChange={(e) => setRootDomain(e.target.value)}
                    placeholder="my-seo-network.com"
                    className="w-full h-8 px-2.5 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-300 focus:outline-none focus:border-indigo-500 transition-all"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleSaveSettings}
                  className="w-full h-8 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold rounded-lg border border-slate-700 transition"
                >
                  Save Configuration
                </button>
              </div>
            </details>
          </div>
        </aside>

        {/* SECTION 2: Main Area - Config & AI Generation Panel */}
        <main className="flex-1 border-r border-slate-800 bg-slate-900 flex flex-col overflow-y-auto">
          
          {/* Header context */}
          <div className="p-4 md:p-6 bg-slate-900/40 border-b border-slate-800 shrink-0">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-400">Campaign Editor</span>
                <h2 className="text-xl font-bold text-white mt-1">Configure Target Tenant</h2>
              </div>

              {/* Top Preset buttons row */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400 mr-1 hidden sm:inline">Pre-fill Location:</span>
                {['Vancouver', 'Toronto', 'Calgary'].map((city) => (
                  <button
                    key={city}
                    onClick={() => {
                      setFormCityName(city);
                      if (city === 'Vancouver') {
                        setFormSiteName('Vancouver Basement Legal Suite Pros');
                        setFormSubdomain('vancouver-basement');
                        setFormBusinessName('Apex Vancouver Renovations');
                        setFormNiche('Basement Renovation');
                      } else if (city === 'Toronto') {
                        setFormSiteName('Toronto Thermal Attic Shields');
                        setFormSubdomain('toronto-insulation');
                        setFormBusinessName('GTA Thermal Shields');
                        setFormNiche('Attic Insulation & Home Comfort');
                      } else if (city === 'Calgary') {
                        setFormSiteName('Calgary Deck & Patio Construction');
                        setFormSubdomain('calgary-decks');
                        setFormBusinessName('YYC TimberCraft');
                        setFormNiche('Custom Outdoor Living & Decks');
                      }
                    }}
                    className={`px-3 py-1 text-xs font-medium rounded-lg border transition ${
                      formCityName === city
                        ? 'bg-indigo-600/25 border-indigo-500 text-indigo-300'
                        : 'bg-slate-800 border-slate-700 hover:border-slate-600 text-slate-300'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 md:p-6 space-y-6">
            {/* Tab 1: Basic Site Config */}
            <section className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80 space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Building2 className="w-4 h-4 text-indigo-400" />
                Step 1: Basic Site Configuration
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Site Name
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
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Target Subdomain
                  </label>
                  <div className="flex rounded-xl overflow-hidden border border-slate-800 focus-within:border-indigo-500 transition-colors">
                    <input
                      type="text"
                      value={formSubdomain}
                      onChange={(e) => {
                        const val = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '');
                        setFormSubdomain(val);
                        updateSiteDetails({ subdomain: val });
                      }}
                      placeholder="vancouver-basement"
                      className="flex-1 h-10 px-3 bg-slate-900 text-sm text-slate-200 focus:outline-none"
                    />
                    <span className="h-10 px-3 bg-slate-800 text-slate-400 text-xs flex items-center border-l border-slate-800">
                      .{rootDomain || 'local'}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Primary City Name
                  </label>
                  <input
                    type="text"
                    value={formCityName}
                    onChange={(e) => {
                      setFormCityName(e.target.value);
                      updateSiteDetails({ cityName: e.target.value });
                    }}
                    placeholder="e.g., Vancouver"
                    className="w-full h-10 px-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Business / Agency Legal Name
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
                    Main Business Niche
                  </label>
                  <input
                    type="text"
                    value={formNiche}
                    onChange={(e) => {
                      setFormNiche(e.target.value);
                      updateSiteDetails({ niche: e.target.value });
                    }}
                    placeholder="e.g., Basement Renovation"
                    className="w-full h-10 px-3 bg-slate-900 border border-slate-800 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Target Localization Language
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

            {/* Tab 2: Blog Topics & Keywords */}
            <section className="bg-slate-950 p-5 rounded-2xl border border-slate-800/80 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Globe className="w-4 h-4 text-indigo-400" />
                  Step 2: Blog Topics & Targeted Keywords
                </h3>
                <span className="text-[10px] text-indigo-400 font-mono">3 to 8 recommended</span>
              </div>

              <div className="space-y-4">
                {formBlogs.map((blog, idx) => (
                  <div key={idx} className="bg-slate-900 p-4 rounded-xl border border-slate-800 relative space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-500 font-mono">TOPIC #{idx + 1}</span>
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
                          Article Title
                        </label>
                        <input
                          type="text"
                          value={blog.title}
                          onChange={(e) => handleBlogChange(idx, 'title', e.target.value)}
                          placeholder="Legal Permits..."
                          className="w-full h-8 px-2.5 bg-slate-950 border border-slate-850 rounded-lg text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-slate-400 mb-1">
                          Primary Keyword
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
                          Secondary Keywords (comma separated)
                        </label>
                        <input
                          type="text"
                          value={blog.secondaryKeywords}
                          onChange={(e) => handleBlogChange(idx, 'secondaryKeywords', e.target.value)}
                          placeholder="permit, suite rules, layout"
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
                  Add Additional Article Topic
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
                    Ready to generate content schema via Gemini 1.5 Flash.
                  </div>
                  <button
                    onClick={handleGenerateSEOContent}
                    className="h-11 px-5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-950/40 transition active:scale-95 shrink-0 cursor-pointer border border-indigo-400/10"
                  >
                    <Sparkles className="w-4 h-4" />
                    ⚡ Generate SEO Content with Gemini
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* SECTION 3: Right Side - Split View (JSON Editor & Live Visual Preview) */}
        <section className="w-full lg:w-[640px] border-l border-slate-800 bg-slate-950 flex flex-col shrink-0 overflow-hidden">
          
          {/* Section Toolbar */}
          <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between shrink-0 gap-3">
            <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-850">
              <button
                onClick={() => setRightViewTab('preview')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition ${
                  rightViewTab === 'preview'
                    ? 'bg-slate-800 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Layout className="w-3.5 h-3.5" />
                Live Preview
              </button>
              <button
                onClick={() => setRightViewTab('json')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition ${
                  rightViewTab === 'json'
                    ? 'bg-slate-800 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                Raw JSON Schema
              </button>
            </div>

            {/* Direct Open Link */}
            {currentPayload && (
              <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-850">
                <a
                  href={`/site/${formSubdomain}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1.5 hover:bg-slate-800 text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 rounded-lg transition flex items-center gap-1"
                  title="Open Local Interactive View in New Tab"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Preview Local</span>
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
                    <span className="hidden sm:inline font-bold">View Live</span>
                  </a>
                )}
              </div>
            )}

            {/* Desktop vs Mobile Toggle */}
            {rightViewTab === 'preview' && (
              <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-850">
                <button
                  onClick={() => setDeviceMode('desktop')}
                  className={`p-1.5 rounded-lg transition ${
                    deviceMode === 'desktop' ? 'bg-slate-850 text-indigo-400 shadow' : 'text-slate-500 hover:text-slate-300'
                  }`}
                  title="Desktop View"
                >
                  <Monitor className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeviceMode('mobile')}
                  className={`p-1.5 rounded-lg transition ${
                    deviceMode === 'mobile' ? 'bg-slate-850 text-indigo-400 shadow' : 'text-slate-500 hover:text-slate-300'
                  }`}
                  title="Mobile View"
                >
                  <Smartphone className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* View Panels Content */}
          <div className="flex-1 overflow-hidden relative flex flex-col bg-slate-900">
            {currentPayload ? (
              <>
                {/* 1. Raw JSON editor block */}
                {rightViewTab === 'json' && (
                  <div className="flex-1 flex flex-col overflow-hidden p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 font-mono">
                        <FileJson className="w-3.5 h-3.5 text-indigo-400" />
                        Interactive Content Schema
                      </span>
                      {jsonValidationError ? (
                        <span className="text-[10px] text-rose-400 bg-rose-950/50 px-2 py-0.5 rounded border border-rose-500/20 font-mono">
                          Invalid Format
                        </span>
                      ) : (
                        <span className="text-[10px] text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">
                          JSON Valid & Synced
                        </span>
                      )}
                    </div>
                    
                    <textarea
                      value={jsonRawText}
                      onChange={handleJsonTextChange}
                      className="flex-1 w-full p-4 bg-slate-950 border border-slate-850 rounded-xl text-xs font-mono text-indigo-200 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 resize-none overflow-y-auto scrollbar-thin"
                    />
                    
                    {jsonValidationError && (
                      <div className="mt-2 p-2.5 bg-rose-950/30 border border-rose-500/10 rounded-lg text-[10px] font-mono text-rose-400">
                        {jsonValidationError}
                      </div>
                    )}
                  </div>
                )}

                {/* 2. Interactive live template visualization */}
                {rightViewTab === 'preview' && (
                  <div className="flex-1 overflow-y-auto flex items-start justify-center p-4 scrollbar-thin">
                    <div
                      className={`transition-all duration-300 w-full ${
                        deviceMode === 'mobile'
                          ? 'max-w-[375px] aspect-[9/19] rounded-3xl border-[8px] border-slate-800 shadow-2xl bg-white text-slate-900 relative overflow-y-auto overflow-x-hidden scrollbar-thin mb-8'
                          : 'bg-white rounded-2xl text-slate-900 shadow-xl overflow-hidden'
                      }`}
                    >
                      {/* Mobile Header indicator */}
                      {deviceMode === 'mobile' && (
                        <div className="h-6 w-full bg-slate-800 flex items-center justify-center gap-1.5 shrink-0 select-none">
                          <div className="h-3 w-16 bg-slate-900 rounded-full" />
                        </div>
                      )}

                      {/* --- BEGIN DESIGN TEMPLATE RENDERING --- */}
                      <div className="bg-slate-50 min-h-full flex flex-col font-sans select-none text-slate-850">
                        
                        {/* Landing Page Header */}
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
                            {currentPayload.language}
                          </span>
                        </header>

                        {/* Hero Section */}
                        <section className="px-5 py-8 bg-gradient-to-b from-indigo-50/70 to-white border-b border-slate-100 text-center">
                          <span className="px-2.5 py-1 bg-indigo-100/50 text-[10px] font-bold uppercase text-indigo-600 rounded-full tracking-wider">
                            Verified Contractor
                          </span>
                          <h1 className="text-xl font-extrabold text-slate-900 mt-3 leading-snug tracking-tight">
                            {currentPayload.meta_title}
                          </h1>
                          <p className="text-xs text-slate-600 mt-2 leading-relaxed max-w-md mx-auto">
                            {currentPayload.meta_description}
                          </p>

                          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-2.5">
                            <button className="w-full sm:w-auto h-9 px-4 bg-indigo-600 text-white font-semibold text-xs rounded-lg shadow-sm hover:bg-indigo-500 transition cursor-default">
                              Get Free Estimate
                            </button>
                            <button className="w-full sm:w-auto h-9 px-4 bg-white border border-slate-200 text-slate-700 font-semibold text-xs rounded-lg hover:bg-slate-50 transition cursor-default flex items-center justify-center gap-1.5">
                              <Phone className="w-3.5 h-3.5 text-slate-500" />
                              {currentPayload.contact.phone}
                            </button>
                          </div>
                        </section>

                        {/* Local Service Areas Section */}
                        <section className="p-5 bg-white border-b border-slate-100">
                          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                            Local Neighborhood Coverage
                          </h2>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {currentPayload.service_areas.map((area, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-slate-50 border border-slate-100 text-[10px] font-semibold text-slate-600 rounded-md hover:bg-indigo-50 hover:border-indigo-100 hover:text-indigo-600 transition"
                              >
                                {area}
                              </span>
                            ))}
                          </div>
                        </section>

                        {/* SEO Blog Articles Section */}
                        <section className="p-5 bg-white border-b border-slate-100">
                          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-3">
                            <Globe className="w-3.5 h-3.5 text-indigo-500" />
                            Expert Advice & Local Resources
                          </h2>
                          
                          <div className="space-y-3">
                            {currentPayload.articles.map((art, idx) => (
                              <div
                                key={idx}
                                onClick={() => {
                                  setActivePreviewBlogIndex(idx);
                                  setIsPreviewBlogOpen(true);
                                }}
                                className="p-3 bg-slate-50 border border-slate-100 rounded-xl hover:border-indigo-100 hover:bg-indigo-50/10 transition cursor-pointer flex flex-col gap-1.5"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider font-mono">Article Resource</span>
                                  <span className="text-[9px] text-slate-400 flex items-center gap-1">
                                    Read Article <ExternalLink className="w-2.5 h-2.5" />
                                  </span>
                                </div>
                                <h3 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition">
                                  {art.title}
                                </h3>
                                <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                                  {art.content.replace(/[#*]/g, '').slice(0, 120)}...
                                </p>
                              </div>
                            ))}
                          </div>
                        </section>

                        {/* Localized Contact details Footer */}
                        <footer className="p-5 bg-slate-900 text-slate-300 flex flex-col gap-4 mt-auto">
                          <div>
                            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Localized Service Directory</span>
                            <h3 className="text-xs font-bold text-white mt-0.5">{currentPayload.site_name}</h3>
                          </div>

                          <div className="space-y-2 text-[11px] text-slate-400">
                            <div className="flex items-center gap-2">
                              <Mail className="w-3.5 h-3.5 text-slate-500" />
                              <span>{currentPayload.contact.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="w-3.5 h-3.5 text-slate-500" />
                              <span>{currentPayload.contact.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MessageSquare className="w-3.5 h-3.5 text-slate-500" />
                              <span>WhatsApp: {currentPayload.contact.whatsapp}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MessageSquare className="w-3.5 h-3.5 text-slate-500" />
                              <span>WeChat (微信): {currentPayload.contact.wechat}</span>
                            </div>
                            <div className="flex items-start gap-2">
                              <MapPin className="w-3.5 h-3.5 text-slate-500 mt-0.5 shrink-0" />
                              <span>{currentPayload.contact.address}</span>
                            </div>
                          </div>

                          <div className="border-t border-slate-800 pt-3 flex items-center justify-between text-[10px] text-slate-500">
                            <span>© 2026 {currentPayload.site_name}</span>
                            <span>Powered by LocalArchitect</span>
                          </div>
                        </footer>

                        {/* Inline Blog Reader Modal */}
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
                                <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50 shrink-0">
                                  <div>
                                    <span className="text-[9px] font-mono font-bold text-indigo-600 uppercase tracking-widest">SEO Optimized Reader</span>
                                    <h4 className="text-xs font-extrabold text-slate-950 leading-tight">
                                      {currentPayload.articles[activePreviewBlogIndex].title}
                                    </h4>
                                  </div>
                                  <button
                                    onClick={() => setIsPreviewBlogOpen(false)}
                                    className="p-1 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-700 transition cursor-pointer"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>

                                <div className="p-4 overflow-y-auto scrollbar-thin">
                                  {/* Keyword Checklist Info Panel */}
                                  <div className="mb-4 p-3 bg-indigo-50/50 border border-indigo-100/30 rounded-xl">
                                    <span className="text-[9px] uppercase tracking-wider font-bold text-indigo-600 block mb-1.5">
                                      Search Engine Audit Check
                                    </span>
                                    <div className="space-y-1">
                                      <div className="flex items-center gap-1.5 text-[10px] text-slate-600">
                                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                                        <span>Primary Keyword: <strong>"{currentPayload.articles[activePreviewBlogIndex].primary_keyword}"</strong></span>
                                      </div>
                                      <div className="flex items-center gap-1.5 text-[10px] text-slate-600">
                                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                                        <span>Secondary Keywords: <strong>{currentPayload.articles[activePreviewBlogIndex].secondary_keywords.join(', ')}</strong></span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Rendered content */}
                                  <div className="space-y-2">
                                    {parseMarkdownToReact(currentPayload.articles[activePreviewBlogIndex].content)}
                                  </div>
                                </div>
                              </motion.div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                      </div>
                      {/* --- END DESIGN TEMPLATE RENDERING --- */}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500">
                <Layout className="w-12 h-12 text-slate-600 mb-3 animate-pulse" />
                <h4 className="text-sm font-bold text-slate-300">No Content Schema Present</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-xs">
                  Fill in the basic configuration on the left and click Generate Content to construct and preview the campaign.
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
              Save Local Draft
            </button>

            {/* Deploy Trigger Button */}
            <button
              onClick={handleDeployToVercel}
              disabled={!currentPayload}
              className="flex-1 h-10 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-950/40 transition active:scale-95 cursor-pointer border border-indigo-500/20"
            >
              <Github className="w-4 h-4" />
              Deploy to Vercel (Commit to Github)
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
