import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import fs from "fs";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Pre-verify that the API key exists. If not, do not crash on startup, but log it and throw dynamic errors.
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Lazy initialization function with support for user-supplied API key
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
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Debug logging
  app.use((req, res, next) => {
    console.log(`[${req.method}] ${req.url}`);
    next();
  });

  // API routes FIRST
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, x-gemini-key");
    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // API endpoint to generate SEO Payload
  app.post("/api/generate", async (req, res) => {
    try {
      const { cityName, businessName, niche, language, blogs, userApiKey } = req.body;

      if (!cityName || !businessName || !niche || !language) {
        return res.status(400).json({ error: "Missing required fields: cityName, businessName, niche, language" });
      }

      // Check for user-supplied API Key in header or body
      const effectiveApiKey = (req.headers["x-gemini-key"] as string) || userApiKey;
      const client = getAiClient(effectiveApiKey);

      const blogsPromptList = (blogs || []).map((b: any, index: number) => {
        return `Blog ${index + 1}:
- Title: "${b.title}"
- Primary Keyword: "${b.primaryKeyword}"
- Secondary Keywords: "${b.secondaryKeywords}"`;
      }).join("\n\n");

      const systemInstruction = `You are an elite SEO Strategist, Local Lead Generation Architect, and Multilingual Content Engineer.
Your task is to generate localized business metadata and highly-optimized, natural SEO articles for a renovation or service business in Canada.

Generate a JSON object conforming exactly to the response schema.

### Strict Synthesis Rules for Contact Info:
Based on the city "${cityName}" and business "${businessName}", synthesize realistic, localized but dummy contact details matching these exact rules:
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
Provide a realistic list of 5-8 actual neighborhoods or surrounding suburbs in "${cityName}".

### SEO Article Writing Rules:
For each blog requested below, write a high-quality article between 300 and 500 words.
- Naturally embed the specified Primary Keyword (at least 2-3 times) and ALL Secondary Keywords (at least 1-2 times each) into the body.
- You MUST highlight the embedded keywords using markdown bold formatting **keyword**.
- The tone must be professional, localized, trustworthy, and informative.
- Formatted as clean Markdown inside the content string (use ### headings, bullet points, etc. No HTML elements).
- Write in the requested language: "${language}".
  - If "中英双语 (Bilingual)" is requested, provide clear bilingual paragraphs (e.g. English paragraph, followed by its Chinese translation paragraph) inside the same article.
  - If "Traditional Chinese" is requested, write the article and titles fully in Traditional Chinese.
  - If "Simplified Chinese" is requested, write the article and titles fully in Simplified Chinese.
  - If "English" is requested, write fully in English.`;

      const userPrompt = `Generate localized SEO payload for:
City: ${cityName}
Business Name: ${businessName}
Niche: ${niche}
Language: ${language}

Requested Blog Articles to Generate:
${blogsPromptList || "Generate 1 highly optimized article relevant to this business niche and city."}`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              site_name: { type: Type.STRING },
              language: { type: Type.STRING },
              meta_title: { type: Type.STRING, description: "60-70 characters long, highly optimized for click-through rate" },
              meta_description: { type: Type.STRING, description: "150-160 characters long, compelling meta description summary" },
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
                description: "List of 5 to 8 real local neighborhoods or suburbs in this city"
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
                    content: { type: Type.STRING, description: "Markdown formatted text, 300-500 words, with keywords highlighted in bold **" }
                  },
                  required: ["title", "primary_keyword", "secondary_keywords", "content"]
                }
              }
            },
            required: ["site_name", "language", "meta_title", "meta_description", "contact", "service_areas", "articles"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("No response text returned from Gemini API");
      }

      const parsedPayload = JSON.parse(responseText.trim());
      res.json(parsedPayload);
    } catch (error: any) {
      console.error("Generation error:", error);
      res.status(500).json({ error: error.message || "Failed to generate SEO content payload." });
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
        // Fallback: check if we have any default presets/data for preloaded sites
        // e.g. vancouver-basement, toronto-insulation, calgary-decks
        const fallbackPath = path.join(process.cwd(), "src", "data", "sites", `${subdomain}.json`);
        if (fs.existsSync(fallbackPath)) {
          const fileContent = await fs.promises.readFile(fallbackPath, "utf8");
          return res.json(JSON.parse(fileContent));
        }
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

      // Also save locally in the workspace filesystem for persistence & local export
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
          const fileData = await getRes.json() as any;
          sha = fileData.sha;
        }
      } catch (err) {
        console.log("File does not exist yet or error reading SHA:", err);
      }

      // Step 2: Push commit (base64 encoded JSON)
      const contentBase64 = Buffer.from(JSON.stringify(payload, null, 2)).toString("base64");
      const commitBody = {
        message: `Deploy localized landing page for subdomain: ${subdomain}`,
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

      const putData = await putRes.json() as any;
      res.json({ success: true, commit: putData.commit });
    } catch (error: any) {
      console.error("GitHub proxy commit error:", error);
      res.status(500).json({ error: error.message || "Failed to commit content to GitHub." });
    }
  });

  // Serve static files and integrate Vite in development
  if (process.env.NODE_ENV !== "production") {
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Server startup error:", err);
});
