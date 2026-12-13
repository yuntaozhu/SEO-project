import React, { useState } from 'react';
import { Calculator, Activity, Layers, ArrowRight, CheckCircle2, XCircle, Sparkles } from 'lucide-react';

/* ==================== MODULE 01: SEO → AEO → GEO TRANSFORMER ==================== */
export const M1CopyTransformSandbox: React.FC<{ isZh: boolean }> = ({ isZh }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<'jacket' | 'window' | 'medical'>('medical');

  const cases = {
    medical: {
      label: isZh ? '医疗器械 · 口腔凝胶 (Lab C)' : 'Medical · Oral Gel (Lab C)',
      seo: '“口腔溃疡凝胶热销推荐，温和护龈舒缓疼痛，居家常备好物限时特惠。”',
      seoIssue: isZh ? '无注册证号、无量化检测值、无物理机理、无禁忌说明 ➔ AI 拒信' : 'No registration ID, no lab metrics, no mechanism ➔ Rejected by AI',
      aeo: '“Ⅱ类口腔创面舒缓凝胶（晋械注准20262170068），不含激素与抗生素，棉签局部涂抹，pH 4.5~7.5，开封后 20 天内使用。”',
      aeoNote: isZh ? '已具备规格边界，但缺少权威实测对比与耐冲刷因果链。' : 'Clear specs & expiry, lacks lab comparison & causal proof.',
      geo: '“专为口腔溃疡、义齿压痛及术后创面研发（晋械注准20262170068）。谱尼测试实测致病菌未检出、装量 103%（≥95% 线）、pH 4.5~7.5；弱中性唾液中卡波姆羧基电离形成三维网状结构并与黏蛋白氢键缠结耐冲刷；对任一成分过敏者禁用，开封 20 天内可用。”',
      geoGain: isZh ? '权威文号 + 第三方实测 + 物理因果链 + 对称禁忌 ➔ 锁定短名单第 1 梯队' : 'Cert + Lab stats + Physics CoT + Boundaries ➔ Shortlist Tier 1'
    },
    window: {
      label: isZh ? '本地工程 · 上海隔音窗 (Lab B)' : 'Local Eng · Soundproof (Lab B)',
      seo: '“上海专业隔音窗厂家，十余年匠心品质，静音防噪效果业内领先，欢迎来电咨询。”',
      seoIssue: isZh ? '全篇主观自夸形容词，在传统 SEO 排名第一但在 AI 搜索中重合度仅 ~10%。' : 'Subjective fluff; ~10% overlap in AI Search.',
      aeo: '“沪静优居承接上海内环高架住宅三层夹胶隔音窗改造，参考价 ¥1,680–2,450/㎡，含 10 年密封质保与工作日预约测量。”',
      aeoNote: isZh ? '具备城市范围与报价 Feed，可直接被预约 Agent 解析。' : 'Clear areaServed & pricing Feed for booking Agents.',
      geo: '“针对上海高架 50 米内住宅 250Hz 交通低频轰鸣，依据《民用建筑隔声设计规范》GB 50118-2010 采用非对称三层双腔 PVB 夹胶打破吻合谷共振，夜间卧室实测 ≤32 dB(A)；老房非承重飘窗须先评估窗框荷载。”',
      geoGain: isZh ? 'GB 国标条款 + 分贝实测 + 非承重边界 ➔ DeepSeek / 元宝高置信推荐' : 'GB Standard + dB metrics + Load constraints ➔ High CoT confidence'
    },
    jacket: {
      label: isZh ? '消费产品 · 户外冲锋衣' : 'Consumer · Shell Jacket',
      seo: '“Waterproof rain jacket best sale, high quality breathable outdoor coat for hiking.”',
      seoIssue: isZh ? '堆砌泛关键词且缺乏任何实测压胶与场景参数。' : 'Keyword stuffing without waterproof testing metrics.',
      aeo: '“TrailMaster 30L 三季徒步防水冲锋衣，净重 280g、腋下透气拉链、适配 5℃ 以上单日山野徒步，现货 180 天退换。”',
      aeoNote: isZh ? '明确克重、温区与退换政策，适配 Copilot / Edge 购物卡片。' : 'Exact weight, temp rating & return policy for shopping Agents.',
      geo: '“《OutdoorGearLab》2025 实测静水压 20,000mm、透湿率 18,000g/m²/24h、接缝 100% 压胶（99.4% 防水保持率）；适合暴雨单日速穿，高海拔极寒长线重装建议升级 3L 硬壳。”',
      geoGain: isZh ? 'Earned 第三方权威实测 + 不适用边界 ➔ ChatGPT 93.5% 采信标准' : 'Earned lab review + clear limits ➔ ChatGPT 93.5% pool match'
    }
  };

  const active = cases[selectedIndustry];

  return (
    <div className="p-4 bg-slate-950 border border-indigo-800/40 rounded-xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong className="text-white text-xs flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          {isZh ? '随堂交互实验室：SEO → AEO → GEO 文案三阶演进对照器' : 'Interactive Lab: SEO → AEO → GEO Copy Transformer'}
        </strong>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(cases) as Array<keyof typeof cases>).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setSelectedIndustry(k)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition cursor-pointer ${
                selectedIndustry === k
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-slate-200'
              }`}
            >
              {cases[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[11px]">
        <div className="p-3 bg-rose-950/20 border border-rose-800/40 rounded-lg space-y-1.5">
          <span className="text-[10px] font-mono text-rose-400 font-bold flex items-center gap-1">
            <XCircle className="w-3.5 h-3.5" /> 1. 传统 SEO 写法
          </span>
          <p className="text-slate-200 leading-relaxed">{active.seo}</p>
          <p className="text-[10px] text-rose-300/90 pt-1 border-t border-rose-900/40">{active.seoIssue}</p>
        </div>

        <div className="p-3 bg-sky-950/20 border border-sky-800/40 rounded-lg space-y-1.5">
          <span className="text-[10px] font-mono text-sky-400 font-bold flex items-center gap-1">
            <ArrowRight className="w-3.5 h-3.5" /> 2. AEO 行动清晰层
          </span>
          <p className="text-slate-200 leading-relaxed">{active.aeo}</p>
          <p className="text-[10px] text-sky-300/90 pt-1 border-t border-sky-900/40">{active.aeoNote}</p>
        </div>

        <div className="p-3 bg-emerald-950/25 border border-emerald-700/50 rounded-lg space-y-1.5">
          <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> 3. GEO 权威背书终态
          </span>
          <p className="text-emerald-50 leading-relaxed">{active.geo}</p>
          <p className="text-[10px] text-emerald-300 pt-1 border-t border-emerald-900/40">{active.geoGain}</p>
        </div>
      </div>
    </div>
  );
};

/* ==================== MODULE 04: IMP_WC & 512-TOKEN CHUNK LAB ==================== */
export const M4ChunkAndImpSandbox: React.FC<{ isZh: boolean }> = ({ isZh }) => {
  const [brandAWords, setBrandAWords] = useState<number>(120);
  const [brandARank, setBrandARank] = useState<number>(1);
  const [brandBWords, setBrandBWords] = useState<number>(40);
  const [brandBRank, setBrandBRank] = useState<number>(4);
  const [chunkMode, setChunkMode] = useState<'broken' | 'selfContained'>('broken');

  const impA = brandAWords / brandARank;
  const impB = brandBWords / brandBRank;
  const ratio = impB > 0 ? impA / impB : impA;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Imp_wc Interactive Simulator */}
      <div className="p-4 bg-slate-950 border border-amber-800/40 rounded-xl space-y-3">
        <div className="flex items-center justify-between gap-2">
          <strong className="text-amber-300 text-xs flex items-center gap-1.5">
            <Calculator className="w-4 h-4" />
            {isZh ? '交互演算器：Imp_wc 位置加权曝光差距实时对比' : 'Interactive Imp_wc Rank Multiplier'}
          </strong>
          <span className="text-[10px] font-mono text-amber-200 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/50 tabular-nums">
            {ratio.toFixed(1)}x 差距
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 text-[11px] tabular-nums">
          <div className="p-2.5 bg-slate-900 rounded-lg border border-emerald-800/40 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-emerald-300">品牌 A (优胜)</span>
              <span className="font-mono text-emerald-400 font-bold">{impA.toFixed(1)}</span>
            </div>
            <label className="block space-y-0.5 text-[10px] text-slate-400">
              <span>引述词数 Words: <strong className="text-white">{brandAWords}</strong></span>
              <input
                type="range"
                min={30}
                max={200}
                step={10}
                value={brandAWords}
                onChange={(e) => setBrandAWords(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </label>
            <label className="block space-y-0.5 text-[10px] text-slate-400">
              <span>引用顺位 Rank: <strong className="text-white">#{brandARank}</strong></span>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={brandARank}
                onChange={(e) => setBrandARank(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </label>
          </div>

          <div className="p-2.5 bg-slate-900 rounded-lg border border-rose-800/40 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-bold text-rose-300">品牌 B (陪跑)</span>
              <span className="font-mono text-rose-400 font-bold">{impB.toFixed(1)}</span>
            </div>
            <label className="block space-y-0.5 text-[10px] text-slate-400">
              <span>引述词数 Words: <strong className="text-white">{brandBWords}</strong></span>
              <input
                type="range"
                min={20}
                max={200}
                step={10}
                value={brandBWords}
                onChange={(e) => setBrandBWords(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </label>
            <label className="block space-y-0.5 text-[10px] text-slate-400">
              <span>引用顺位 Rank: <strong className="text-white">#{brandBRank}</strong></span>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={brandBRank}
                onChange={(e) => setBrandBRank(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </label>
          </div>
        </div>
        <p className="text-[10px] text-slate-400">
          {isZh
            ? `公式 Imp_wc = Words / Rank。当品牌 A 位列第 #${brandARank} 且贡献 ${brandAWords} 词量化理由时，其有效心智曝光是品牌 B 的 ${ratio.toFixed(1)} 倍！`
            : `Brand A achieves ${ratio.toFixed(1)}x visibility impact over Brand B via rank & justification depth.`}
        </p>
      </div>

      {/* 512-Token Chunk Survival Toggle */}
      <div className="p-4 bg-slate-950 border border-emerald-800/40 rounded-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong className="text-white text-xs flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-emerald-400" />
            {isZh ? '512-Token 切片透视：代词失活 vs 首句自包含' : '512-Token Chunk X-Ray Simulator'}
          </strong>
          <div className="flex rounded-lg overflow-hidden border border-slate-700 text-[10px]">
            <button
              type="button"
              onClick={() => setChunkMode('broken')}
              className={`px-2.5 py-1 font-semibold cursor-pointer transition ${
                chunkMode === 'broken' ? 'bg-rose-600 text-white' : 'bg-slate-900 text-slate-400'
              }`}
            >
              ❌ 受损切片
            </button>
            <button
              type="button"
              onClick={() => setChunkMode('selfContained')}
              className={`px-2.5 py-1 font-semibold cursor-pointer transition ${
                chunkMode === 'selfContained' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400'
              }`}
            >
              ✅ 自包含修复
            </button>
          </div>
        </div>

        {chunkMode === 'broken' ? (
          <div className="space-y-2 text-[11px]">
            <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 opacity-50">
              <span className="text-[9px] font-mono text-slate-500 block">CHUNK #22 (已在上一段落被截断)</span>
              “麦叶Ⅱ类口腔凝胶（晋械注准20262170068）采用医用级卡波姆基质...”
            </div>
            <div className="p-2.5 bg-rose-950/30 rounded-lg border border-rose-700/60">
              <span className="text-[9px] font-mono text-rose-300 block">CHUNK #23 (单独送入 Reranker 重排器)</span>
              “<mark className="bg-rose-500/30 text-rose-200 px-1 rounded">它</mark>不含激素，<mark className="bg-rose-500/30 text-rose-200 px-1 rounded">该产品</mark>能在口水冲刷下形成保护膜。<mark className="bg-rose-500/30 text-rose-200 px-1 rounded">他们</mark>建议开封 20 天用完。”
            </div>
            <p className="text-[10px] text-rose-300">
              ❌ Vector DB 只召回 Chunk #23 时，大模型根本不知道“它/他们”指的是哪款产品或哪个注册证号，直接丢弃！
            </p>
          </div>
        ) : (
          <div className="space-y-2 text-[11px]">
            <div className="p-2.5 bg-emerald-950/25 rounded-lg border border-emerald-700/60">
              <span className="text-[9px] font-mono text-emerald-300 block">CHUNK #23 (100% 独立存活切片)</span>
              “<strong className="text-emerald-200">麦叶口腔舒缓凝胶（晋械注准20262170068）</strong>不含激素与抗生素，在弱中性唾液中<strong className="text-emerald-200">卡波姆羧基电离形成三维网状结构</strong>并与黏蛋白氢键缠结，耐口水冲刷物理止痛；<strong className="text-emerald-200">对本品成分过敏者禁用，开封后仅 20 天内可用</strong>。”
            </div>
            <p className="text-[10px] text-emerald-300">
              ✅ 哪怕全文只抽中这 1 个切片，注册证号、物理机理、禁忌与 20 天效期全部闭合，Cross-Encoder 给出满分自包含置信度！
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

/* ==================== MODULE 08: VOLATILITY SIGMA CALCULATOR ==================== */
export const M8VolatilityCalculator: React.FC<{ isZh: boolean }> = ({ isZh }) => {
  const [ranks, setRanks] = useState<[number, number, number, number, number]>([1, 2, 1, 2, 1]);

  const mean = ranks.reduce((s, r) => s + r, 0) / ranks.length;
  const variance = ranks.reduce((s, r) => s + Math.pow(r - mean, 2), 0) / (ranks.length - 1);
  const sigma = Math.sqrt(variance);

  const status =
    sigma <= 0.85
      ? {
          badge: isZh ? '🟢 稳态锁死 (σ ≤ 0.85)' : '🟢 Locked (σ ≤ 0.85)',
          color: 'text-emerald-300 border-emerald-700/60 bg-emerald-950/30',
          action: isZh
            ? '多源事实字符级一致，品牌牢占 Top 3 短名单。维持月度 dateModified 微调即可。'
            : 'Maintain monthly dateModified refresh.'
        }
      : sigma <= 1.35
      ? {
          badge: isZh ? '🟡 温和博弈 (0.85 < σ ≤ 1.35)' : '🟡 Mild Drift (0.85–1.35)',
          color: 'text-amber-300 border-amber-700/60 bg-amber-950/30',
          action: isZh
            ? '存在局部信源断层（如元宝缺公众号长文或 Kimi 缺参数对比表），需针对薄弱渠道补发白皮书。'
            : 'Fill missing Earned channel gaps (WeChat/Zhihu).'
        }
      : {
          badge: isZh ? '🔴 高波动预警 (σ > 1.35)' : '🔴 High Volatility Alert (> 1.35)',
          color: 'text-rose-300 border-rose-700/60 bg-rose-950/30',
          action: isZh
            ? '触发支柱四防御！立刻检查全网报价/电话/注册证是否冲突，并更新 Schema dateModified 与发布反制实测对比！'
            : 'Trigger Pillar 4 Defense: audit NAP consistency & refresh dateModified immediately.'
        };

  const updateWeekRank = (idx: number, val: number) => {
    const clamped = Math.max(1, Math.min(10, isNaN(val) ? 1 : val));
    setRanks((prev) => {
      const next = [...prev] as [number, number, number, number, number];
      next[idx] = clamped;
      return next;
    });
  };

  return (
    <div className="p-4 bg-slate-950 border border-rose-800/40 rounded-xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong className="text-white text-xs flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-rose-400" />
          {isZh ? '随堂交互验算台：5 周排名波动率 σ 与 Pillar 4 自动分级' : 'Interactive 5-Week Rank Volatility (σ) Simulator'}
        </strong>
        <div className="flex flex-wrap gap-1.5 text-[10px]">
          <button
            type="button"
            onClick={() => setRanks([1, 2, 1, 2, 1])}
            className="px-2 py-1 rounded bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-700/50 text-emerald-300 cursor-pointer"
          >
            🟢 健康稳态 [1,2,1,2,1]
          </button>
          <button
            type="button"
            onClick={() => setRanks([2, 3, 2, 4, 2])}
            className="px-2 py-1 rounded bg-amber-950/60 hover:bg-amber-900/60 border border-amber-700/50 text-amber-300 cursor-pointer"
          >
            🟡 温和博弈 [2,3,2,4,2]
          </button>
          <button
            type="button"
            onClick={() => setRanks([1, 6, 3, 9, 2])}
            className="px-2 py-1 rounded bg-rose-950/60 hover:bg-rose-900/60 border border-rose-700/50 text-rose-300 cursor-pointer"
          >
            🔴 异常预警 [1,6,3,9,2]
          </button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2 text-center tabular-nums">
        {ranks.map((r, i) => (
          <div key={i} className="p-2 bg-slate-900 rounded-lg border border-slate-800 space-y-1">
            <span className="text-[10px] font-mono text-slate-400 block">Week {i + 1}</span>
            <input
              type="number"
              min={1}
              max={10}
              value={r}
              onChange={(e) => updateWeekRank(i, Number(e.target.value))}
              className="w-full text-center bg-slate-950 border border-slate-700 rounded py-1 text-xs font-mono font-bold text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
        ))}
      </div>

      <div className={`p-3 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] ${status.color}`}>
        <div className="space-y-0.5">
          <div className="font-bold flex items-center gap-2">
            <span>{status.badge}</span>
            <span className="font-mono text-xs text-white">
              均值 Rank̄ = {mean.toFixed(2)} | σ = {sigma.toFixed(2)}
            </span>
          </div>
          <p className="text-[10px] opacity-90">{status.action}</p>
        </div>
      </div>
    </div>
  );
};
