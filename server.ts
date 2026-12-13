import express from "express";
import path from "path";
import dotenv from "dotenv";
import fs from "fs";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

// Pre-verify that the API key exists. If not, do not crash on startup, but log it and throw dynamic errors.
function getAiClient(customKey?: string): GoogleGenAI {
  const key = customKey || process.env.GEMINI_API_KEY;
  if (!key || key === "MY_GEMINI_API_KEY" || key === "") {
    throw new Error("GEMINI_API_KEY is not configured. Please supply a valid key in the Settings panel.");
  }
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: "15mb" }));

  // Debug logging
  app.use((req, res, next) => {
    console.log(`[${req.method}] ${req.url}`);
    next();
  });

  // CORS headers
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, x-gemini-key");
    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    if (req.method === "OPTIONS") {
      return res.sendStatus(200);
    }
    next();
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", geo_engine: "active" });
  });

  // Machine-readable llms.txt route for AI search engines & agents
  app.get("/llms.txt", async (req, res) => {
    try {
      const publicLlmsPath = path.join(process.cwd(), "public", "llms.txt");
      const distLlmsPath = path.join(process.cwd(), "dist", "llms.txt");
      const llmsPath = fs.existsSync(publicLlmsPath) ? publicLlmsPath : distLlmsPath;
      if (fs.existsSync(llmsPath)) {
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        return res.sendFile(llmsPath);
      }
      res.status(404).send("# llms.txt not generated yet.");
    } catch (e: any) {
      res.status(500).send(e.message);
    }
  });

  // API endpoint to generate GEO + SEO Payload
  app.post("/api/generate", async (req, res) => {
    try {
      const { cityName, businessName, niche, language, marketMode, blogs, userApiKey } = req.body;

      if (!cityName || !businessName || !niche || !language) {
        return res.status(400).json({ error: "Missing required fields: cityName, businessName, niche, language" });
      }

      const effectiveMarketMode: "NA" | "CN" = marketMode === "CN" ? "CN" : "NA";
      const effectiveApiKey = (req.headers["x-gemini-key"] as string) || userApiKey;
      const client = getAiClient(effectiveApiKey);

      const blogsPromptList = (blogs || []).map((b: any, index: number) => {
        return `Blog ${index + 1}:
- Title: "${b.title}"
- Primary Keyword: "${b.primaryKeyword}"
- Secondary Keywords: "${b.secondaryKeywords}"`;
      }).join("\n\n");

      // Princeton arXiv:2311.09735 GEO Operators System Instruction
      const systemInstruction = `You are a Principal GEO (Generative Engine Optimization) & Local Entity Architect.
Your mission is to synthesize an enterprise-grade, authoritative GEOPayload for a verified service contractor or engineering firm.

You must design content specifically optimized for modern RAG pipelines (Retrieval-Augmented Generation: Retrieval -> Chunk Embedding -> Reranking -> Synthesis & Citation) utilized by Perplexity, SearchGPT, Google AI Overviews, DeepSeek, Tencent Yuanbao, ByteDance Doubao, and Kimi.

### Princeton University GEO Paper (arXiv:2311.09735) Mandatory Operators:
1. **Statistics Addition (+37% Visibility Boost)**: You MUST populate exact numerical metrics (timeline in weeks/days, costs/rates with units, dB sound reduction, R-values, ROI percentages).
2. **Cite Sources & Statutory Codes (+31% Visibility Boost)**: 
   - For North America (NA): cite real municipal codes (e.g. BC Building Code Part 9, Ontario Building Code 2024/2026, National Building Code of Canada).
   - For China Domestic (CN): cite real national/industry standards (e.g. GB 50327 住宅装饰装修工程施工规范, GB 50118 民用建筑隔声设计规范, JGJ/T 304 建筑装饰装修工程质量验收标准).
3. **Quotation Addition (+29.7% Visibility Boost)**: Include 2 direct statutory quotations with exact clause numbers and issuing authority.
4. **Chunk Self-Containment (RAG Chunking Defense)**: Every article paragraph's opening sentence MUST explicitly name the business or subject entity, city, and domain concept. NEVER use ambiguous pronouns ("it", "they", "this service") that lose entity context during 512-token vector chunking.
5. **Inverted Pyramid TL;DR**: Provide a 50-80 word razor-sharp executive summary answering core user intent before detailing steps.
6. **Comparison Matrix**: A clean 3-5 row structured table evaluating alternatives (scope, cost, time, standards).
7. **CRITICAL NEGATIVE CONSTRAINT**: STRICTLY AVOID Keyword Stuffing! The Princeton study proves keyword stuffing causes an 8% to 10% penalty in AI citation rate. Embed keywords naturally with **bold** formatting without repeating unnaturally.
8. **Bilingual Optimization**: When language is '中英双语 (Bilingual)', provide bilingual metadata, titles (e.g. "English Title | 中文标题"), dual-language TL;DR summary, and bilingual comparison table headings so that both English AI models (Google AIO, Perplexity, SearchGPT) and Chinese AI models (DeepSeek, Kimi, Doubao, Yuanbao) can parse, index, and cite the entity with top confidence.

### Market-Specific Rules:
${
  effectiveMarketMode === "CN"
    ? `Market Mode: CN (中国本土生态)
1. City: "${cityName}", Business: "${businessName}", Niche: "${niche}".
2. Contact Info:
   - Email: {city_pinyin}.{business_pinyin}@163.com or @qq.com
   - WhatsApp / Mobile: +86 138-xxxx-xxxx or +86 139-xxxx-xxxx
   - WeChat: CN-{CITY_PINYIN_SHORT}-{random_4_digits}
   - Phone: Local landline (+86 021-xxxx-xxxx for Shanghai, +86 0755-xxxx-xxxx for Shenzhen, +86 010-xxxx-xxxx for Beijing)
   - Address: Realistic Chinese address format: [市] [区] [路/街/弄] [园区/大厦/商务楼]
3. Entity Verification:
   - Type: CN_ICP_CREDIT
   - Identifier Code: 18-digit 统一社会信用代码 (e.g. 91310106MA1HX...) + 省级工信部ICP备案号 (e.g. 沪ICP备202409812号-1)
4. Syndication Bundles: Provide complete markdown for WeChat Official Account Whitepaper, Zhihu Zhida technical answer, Xiaohongshu notes, and llms.txt facts summary.`
    : `Market Mode: NA (北美出海生态)
1. City: "${cityName}", Business: "${businessName}", Niche: "${niche}".
2. Contact Info:
   - Email: {city_lowercase}.{business_lowercase}.service@gmail.com
   - WhatsApp: +1 ({local_area_code}) 555-xxxx
   - WeChat: CA-{CITY_ABBR}-REN{random_2_digits}
   - Phone: +1 ({local_area_code}) 555-yyyy (different 4 digits)
   - Address: {Random_Number} {Real_Street_Name}, {City}, {Province}, {Valid_Postcode}, Canada
3. Entity Verification:
   - Type: NA_LICENSE
   - Identifier Code: Provincial Trade License / Red Seal / WorkSafeBC / WSIB Ontario
4. Syndication Bundles: Provide high-yield content across English/Chinese channels.`
}`;

      const userPrompt = `Generate the comprehensive GEOPayload for:
City: ${cityName}
Business Name: ${businessName}
Niche: ${niche}
Language: ${language}
Market Mode: ${effectiveMarketMode}

Requested Articles to Generate with high Information Gain and GEO Operators:
${blogsPromptList || "Generate 1 highly authoritative, data-dense article."}`;

      const response = await client.models.generateContent({
        model: "gemini-2.5-flash",
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              site_name: { type: Type.STRING },
              language: { type: Type.STRING },
              market_mode: { type: Type.STRING },
              meta_title: { type: Type.STRING },
              meta_description: { type: Type.STRING },
              tldr_summary: { type: Type.STRING, description: "50-80 word razor-sharp conclusion for AI answer cards" },
              contact: {
                type: Type.OBJECT,
                properties: {
                  email: { type: Type.STRING },
                  whatsapp: { type: Type.STRING },
                  wechat: { type: Type.STRING },
                  phone: { type: Type.STRING },
                  address: { type: Type.STRING }
                },
                required: ["email", "whatsapp", "wechat", "phone", "address"]
              },
              service_areas: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "5 to 8 real local neighborhoods or districts"
              },
              entity_verification: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING },
                  identifier_label: { type: Type.STRING },
                  identifier_code: { type: Type.STRING },
                  issuing_authority: { type: Type.STRING },
                  same_as_links: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  }
                },
                required: ["type", "identifier_label", "identifier_code", "issuing_authority", "same_as_links"]
              },
              key_statistics: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    metric: { type: Type.STRING },
                    value: { type: Type.STRING },
                    source_anchor: { type: Type.STRING }
                  },
                  required: ["metric", "value", "source_anchor"]
                }
              },
              authoritative_quotations: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    quote: { type: Type.STRING },
                    clause_number: { type: Type.STRING },
                    issuing_body: { type: Type.STRING },
                    year: { type: Type.STRING }
                  },
                  required: ["quote", "clause_number", "issuing_body", "year"]
                }
              },
              comparison_table: {
                type: Type.OBJECT,
                properties: {
                  headers: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  rows: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    }
                  }
                },
                required: ["headers", "rows"]
              },
              faq: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    direct_answer: { type: Type.STRING },
                    detailed_answer: { type: Type.STRING }
                  },
                  required: ["question", "direct_answer", "detailed_answer"]
                }
              },
              articles: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    primary_keyword: { type: Type.STRING },
                    secondary_keywords: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    content: { type: Type.STRING }
                  },
                  required: ["title", "primary_keyword", "secondary_keywords", "content"]
                }
              },
              syndication_bundles: {
                type: Type.OBJECT,
                properties: {
                  wechat_whitepaper_md: { type: Type.STRING },
                  zhihu_answer_md: { type: Type.STRING },
                  xiaohongshu_notes: { type: Type.STRING },
                  llms_txt_summary: { type: Type.STRING }
                },
                required: ["wechat_whitepaper_md", "zhihu_answer_md", "xiaohongshu_notes", "llms_txt_summary"]
              }
            },
            required: [
              "site_name",
              "language",
              "meta_title",
              "meta_description",
              "tldr_summary",
              "contact",
              "service_areas",
              "entity_verification",
              "key_statistics",
              "authoritative_quotations",
              "comparison_table",
              "faq",
              "articles",
              "syndication_bundles"
            ]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No response text returned from Gemini API");
      }

      const parsedPayload = JSON.parse(responseText.trim());
      parsedPayload.market_mode = effectiveMarketMode;
      res.json(parsedPayload);
    } catch (error: any) {
      console.error("Generation error:", error);
      res.status(500).json({ error: error.message || "Failed to generate GEO content payload." });
    }
  });

  // API endpoint to save site JSON payload locally to workspace filesystem
  app.post("/api/local/save", async (req, res) => {
    try {
      const { subdomain, payload } = req.body;
      if (!subdomain || !payload) {
        return res.status(400).json({ error: "Missing required fields: subdomain, payload" });
      }

      const localDir = path.join(process.cwd(), "src", "data", "sites");
      await fs.promises.mkdir(localDir, { recursive: true });
      const localPath = path.join(localDir, `${subdomain}.json`);
      await fs.promises.writeFile(localPath, JSON.stringify(payload, null, 2), "utf8");

      res.json({ success: true, message: `Successfully saved locally to ${localPath}` });
    } catch (error: any) {
      console.error("Local save error:", error);
      res.status(500).json({ error: error.message || "Failed to save locally." });
    }
  });

  // API endpoint to read site JSON payload from workspace filesystem
  app.get("/api/site/:subdomain", async (req, res) => {
    try {
      const { subdomain } = req.params;
      const localDir = path.join(process.cwd(), "src", "data", "sites");
      const localPath = path.join(localDir, `${subdomain}.json`);

      if (fs.existsSync(localPath)) {
        const fileContent = await fs.promises.readFile(localPath, "utf8");
        return res.json(JSON.parse(fileContent));
      } else {
        return res.status(404).json({ error: `Site payload for subdomain "${subdomain}" not found.` });
      }
    } catch (error: any) {
      console.error("Local load error:", error);
      res.status(500).json({ error: error.message || "Failed to load site payload." });
    }
  });

  // Proxy endpoint to commit site JSON payload to user's GitHub repository
  app.post("/api/github/commit", async (req, res) => {
    try {
      const { pat, repo, subdomain, payload } = req.body;
      if (!pat || !repo || !subdomain || !payload) {
        return res.status(400).json({ error: "Missing required fields: pat, repo, subdomain, payload" });
      }

      // Also save locally in the workspace filesystem for persistence
      try {
        const localDir = path.join(process.cwd(), "src", "data", "sites");
        await fs.promises.mkdir(localDir, { recursive: true });
        const localPath = path.join(localDir, `${subdomain}.json`);
        await fs.promises.writeFile(localPath, JSON.stringify(payload, null, 2), "utf8");
        console.log(`Successfully saved payload locally to ${localPath}`);
      } catch (localWriteErr) {
        console.error("Failed to write local file:", localWriteErr);
      }

      const pathInRepo = `src/data/sites/${subdomain}.json`;
      const url = `https://api.github.com/repos/${repo}/contents/${pathInRepo}`;

      // Step 1: Check if file already exists to get SHA
      let sha: string | undefined;
      try {
        const getRes = await fetch(url, {
          headers: {
            "Authorization": `Bearer ${pat}`,
            "Accept": "application/vnd.github+json",
            "User-Agent": "aistudio-build-app"
          }
        });
        if (getRes.ok) {
          const fileData = (await getRes.json()) as any;
          sha = fileData.sha;
        }
      } catch (err) {
        console.log("File does not exist yet or error reading SHA:", err);
      }

      // Step 2: Push commit (base64 encoded JSON)
      const contentBase64 = Buffer.from(JSON.stringify(payload, null, 2)).toString("base64");
      const commitBody = {
        message: `Deploy localized GEO landing page for subdomain: ${subdomain}`,
        content: contentBase64,
        sha: sha
      };

      const putRes = await fetch(url, {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${pat}`,
          "Accept": "application/vnd.github+json",
          "Content-Type": "application/json",
          "User-Agent": "aistudio-build-app"
        },
        body: JSON.stringify(commitBody)
      });

      if (!putRes.ok) {
        const errorText = await putRes.text();
        throw new Error(`GitHub API returned ${putRes.status}: ${errorText}`);
      }

      const putData = (await putRes.json()) as any;
      res.json({ success: true, commit: putData.commit });
    } catch (error: any) {
      console.error("GitHub proxy commit error:", error);
      res.status(500).json({ error: error.message || "Failed to commit content to GitHub." });
    }
  });

  // Serve static files and integrate Vite in development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Server startup error:", err);
});
