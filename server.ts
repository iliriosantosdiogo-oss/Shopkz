import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Body parser
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ extended: true, limit: "25mb" }));

// Initialize Gemini SDK lazily if key exists
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("⚠️ Advertência: GEMINI_API_KEY não configurada na Secrets. Algumas ações da IA rodarão em modo simulação offline de alta fidelidade.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY_FOR_LOCAL_SIM_MODE",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. API: Generate specific product image using AI or curated templates
app.post("/api/generate-product-image", async (req, res) => {
  const { name, category } = req.body;
  if (!name) {
    return res.status(400).json({ error: "O nome do produto é obrigatório." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  let queryKeyword = name.toLowerCase();

  if (apiKey) {
    try {
      const ai = getGeminiClient();
      const prompt = `Based on the product name "${name}" and category "${category || ''}", return a single, extremely specific, high-quality, professional English keyword or short term that can be searched on Unsplash to find a perfect, commercial, beautiful product shot. Do NOT return an explanation, only the keyword string. Example input: "T-shirt Samakaka Luxury", output: "luxury colorful print t-shirt". Example input: "Perfume Importado Masculino", output: "luxury men perfume bottle close up".`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt
      });
      const returnedText = response.text?.trim().replace(/"/g, "") || name;
      queryKeyword = encodeURIComponent(returnedText);
    } catch (e) {
      console.error("Error asking Gemini for image keyword:", e);
    }
  }

  const searchLower = name.toLowerCase();
  let finalUrl = "";

  if (searchLower.includes("samakaka") || searchLower.includes("capulana") || searchLower.includes("afro") || searchLower.includes("luxury")) {
    const urls = [
      "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?auto=format&fit=crop&w=500&q=80"
    ];
    finalUrl = urls[Math.floor(Math.random() * urls.length)];
  } else if (searchLower.includes("t-shirt") || searchLower.includes("camisola") || searchLower.includes("camiseta") || searchLower.includes("roupa") || searchLower.includes("blazer") || searchLower.includes("vestido")) {
    const urls = [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80"
    ];
    finalUrl = urls[Math.floor(Math.random() * urls.length)];
  } else if (searchLower.includes("perfume") || searchLower.includes("fragrância") || searchLower.includes("colónia") || searchLower.includes("essência")) {
    const urls = [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=500&q=80"
    ];
    finalUrl = urls[Math.floor(Math.random() * urls.length)];
  } else if (searchLower.includes("fone") || searchLower.includes("headphone") || searchLower.includes("ouvir") || searchLower.includes("tecn") || searchLower.includes("gadget") || searchLower.includes("coluna") || searchLower.includes("som") || searchLower.includes("bluetooth") || searchLower.includes("auscultadores")) {
    const urls = [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?auto=format&fit=crop&w=500&q=80"
    ];
    finalUrl = urls[Math.floor(Math.random() * urls.length)];
  } else if (searchLower.includes("comida") || searchLower.includes("doce") || searchLower.includes("hambúrguer") || searchLower.includes("pizza") || searchLower.includes("snack") || searchLower.includes("cocada")) {
    const urls = [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=500&q=80"
    ];
    finalUrl = urls[Math.floor(Math.random() * urls.length)];
  } else if (searchLower.includes("creme") || searchLower.includes("batom") || searchLower.includes("maquilhagem") || searchLower.includes("beleza") || searchLower.includes("cosmet") || searchLower.includes("sérum") || searchLower.includes("aloe")) {
    const urls = [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&w=500&q=80"
    ];
    finalUrl = urls[Math.floor(Math.random() * urls.length)];
  } else {
    finalUrl = `https://images.unsplash.com/featured/500x500/?product,${queryKeyword || 'luxury'}`;
  }

  res.json({
    success: true,
    imageUrl: finalUrl
  });
});

// 1.5. API: Generate beautiful store banner using AI or curated templates
app.post("/api/generate-banner-image", async (req, res) => {
  const { storeName, storeDescription } = req.body;
  if (!storeName) {
    return res.status(400).json({ error: "O nome da loja é obrigatório." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  let queryKeyword = "luxury modern boutique interior";

  if (apiKey) {
    try {
      const ai = getGeminiClient();
      const prompt = `Based on the Store name "${storeName}" and description "${storeDescription || ''}", return a single, professional short English keyword or query term that can be searched on Unsplash to find a perfect, high-resolution header/banner background image (e.g. elegant boutique interior, sleek device setup, luxury shop front, minimalist abstract textures, gourmet food display). Do NOT return any explanation, only the exact search query string. Example: "luxury fashion boutique display".`;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt
      });
      queryKeyword = response.text?.trim().replace(/"/g, "") || "boutique";
    } catch (e) {
      console.error("Error asking Gemini for banner keyword:", e);
    }
  } else {
    const descLower = (storeDescription || "").toLowerCase() + " " + storeName.toLowerCase();
    if (descLower.includes("perfum") || descLower.includes("fragr")) {
      queryKeyword = "luxury perfume background design";
    } else if (descLower.includes("t-shirt") || descLower.includes("roupa") || descLower.includes("moda") || descLower.includes("streetwear") || descLower.includes("samakaka") || descLower.includes("vulner")) {
      queryKeyword = "minimalist fashion apparel rack storefront";
    } else if (descLower.includes("eletr") || descLower.includes("gadg") || descLower.includes("cyber")) {
      queryKeyword = "cyberpunk hardware neon synthwave setup";
    } else if (descLower.includes("comid") || descLower.includes("doc") || descLower.includes("hamb") || descLower.includes("piza") || descLower.includes("gourmet")) {
      queryKeyword = "wooden table gourmet food presentation overhead";
    } else if (descLower.includes("cosmet") || descLower.includes("beleza") || descLower.includes("crem") || descLower.includes("pele")) {
      queryKeyword = "minimalist skincare bottle cosmetics background";
    }
  }

  let finalUrl = `https://images.unsplash.com/featured/1200x600/?${encodeURIComponent(queryKeyword)}`;

  res.json({
    success: true,
    bannerUrl: finalUrl
  });
});

// 2. API: Auto-generate virtual store with Gemini AI
app.post("/api/generate-store", async (req, res) => {
  const { name, type, whatsappNumber, productsInput, products, colors, bannerUrl } = req.body;
  
  if (!name || !type) {
    return res.status(400).json({ error: "O nome e tipo de negócio são obrigatórios." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    // If API key is missing, mock dynamic but high-quality Portuguese store generation
    console.log("Using dynamic mock store generation since GEMINI_API_KEY is not configured.");
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const primary = colors?.primary || "#EAB308";
    const secondary = colors?.secondary || "#1E1B4B";
    
    const parsedProducts = products && Array.isArray(products) && products.length > 0
      ? products.map((p: any, i: number) => {
          const item = p.name.trim();
          const basePrice = 20000 + i * 15000;
          return {
            id: `p-${Date.now()}-${i}`,
            name: item,
            description: `${item} Premium. Perfeito para realçar a elegância no dia a dia. Encomenda rápida, entregamos em toda Luanda.`,
            price: basePrice,
            category: p.category || "Principal",
            imageUrl: p.imageUrl || (i % 2 === 0 
              ? "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80"
              : "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80"),
            isPromo: i === 0,
            promoPrice: i === 0 ? Math.floor(basePrice * 0.8) : undefined,
          };
        })
      : productsInput
      ? productsInput.split(",").map((p: string, i: number) => {
          const item = p.trim();
          const basePrice = 18000 + i * 12500;
          return {
            id: `p-${Date.now()}-${i}`,
            name: item,
            description: `${item} Premium. Perfeito para realçar a elegância no dia a dia. Encomenda rápida, entregamos em toda Luanda.`,
            price: basePrice,
            category: "Principal",
            imageUrl: i % 2 === 0 
              ? "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80"
              : "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80",
            isPromo: i === 0,
            promoPrice: i === 0 ? Math.floor(basePrice * 0.8) : undefined,
          };
        })
      : [
          {
            id: `p-${Date.now()}-0`,
            name: "Produto Exemplo Shop KZ",
            description: "Descrição de exemplo gerada automaticamente.",
            price: 25000,
            category: "Bestseller",
            imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
            isPromo: false,
          }
        ];

    return res.json({
      success: true,
      mode: "local-simulated",
      store: {
        id: `store-${Date.now()}`,
        slug,
        name,
        description: `Bem-vindo à ${name}. Somos especialistas em fornecer o melhor em ${type} directamente para si de forma cómoda e profissional. Encomendas via WhatsApp no número de Angola.`,
        tagline: `Estilo, profissionalismo e os melhores preços em ${type}!`,
        whatsappNumber: whatsappNumber || "+244923000000",
        logoUrl: "🛍️",
        bannerUrl: bannerUrl || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
        theme: {
          primaryColor: primary,
          secondaryColor: secondary,
          backgroundColor: "#0C0A09",
          textColor: "#FAFAF9",
          fontFamily: "font-sans",
          themeType: type,
          glassmorphism: true,
        },
        products: parsedProducts,
        isPremium: false,
      }
    });
  }

  try {
    const ai = getGeminiClient();
    
    const inputProductsList = products && Array.isArray(products) && products.length > 0
      ? JSON.stringify(products.map(p => ({ name: p.name, imageUrl: p.imageUrl || null, category: p.category || null })))
      : productsInput || "T-shirt Premium, Casaco Clássico, Boné Estilizado";

    const prompt = `Act as an AI E-commerce Agency in Luanda, Angola. 
You are setting up a professional digital store for a customer in Angola.
Based on these inputs:
- Store Name: "${name}"
- Business Line: "${type}"
- WhatsApp: "${whatsappNumber}"
- Suggested products list to generate: "${inputProductsList}"
- Color preference: "${colors ? JSON.stringify(colors) : 'luxurious-gold-and-black'}"

Generate a polished online store in Portuguese (from Angola context - e.g. mentioning delivery in Luanda, Talatona, Maianga, Benfica, or inland transport, prices in Kwanza currency).
We MUST output a JSON object obeying the provided schema. Adjust the generated store products to have extremely clean names, tailored luxury/professional descriptions, realistic prices in Kwanzas (formatted as integers like 12000, 45000, 250000 - e.g. a high-end streetwear hoodie is around 25000 to 45000 Kz, an imported perfume is around 50000 to 120000 Kz).
CRITICAL RULE on products: If 'Suggested products list to generate' contains a structured JSON array of products with 'imageUrl', you MUST use these exact products in your output array. Keep their exact names, and if a product already has a non-empty, non-null 'imageUrl' (such as beginning with 'https' or 'data:image'), you MUST preserve that exact 'imageUrl' string without alteration. If the 'imageUrl' is empty or null, generate a stunning, high-quality Unsplash image url matching the product name using one of our preset options.

The response object must match this schema structure:
{
  "name": "string",
  "description": "string describing the store",
  "tagline": "short catchy tagline representing the brand",
  "logoUrl": "a single elegant/creative emoji representing the logo",
  "theme": {
    "primaryColor": "hex string",
    "secondaryColor": "hex string",
    "backgroundColor": "hex string (suggest something classy dark e.g. #0B0F19)",
    "textColor": "hex string (e.g. #F9FAFB)",
    "fontFamily": "font-sans"
  },
  "products": [
    {
      "name": "detailed name",
      "description": "gorgeous description highlighting Afro-centric modern value or high-quality imported craftsmanship",
      "price": integer_price_in_kwanza,
      "category": "category name",
      "imageUrl": "valid unspash image url for that exact type of product",
      "isPromo": boolean,
      "promoPrice": optional_integer_price
    }
  ]
}`;

    // Select standard high-quality contextual Unsplash image categories for the model reference
    const systemPrompt = `You are an elite Afro-futuristic design AI. 
Ensure that all generated image URLs are real, beautiful, highly descriptive product shots from Unsplash. 
Use these preset high-fidelity product images depending on product types:
- Clothing/Streetwear:
  * https://images.unsplash.com/photo-1591047139829-d91aecb6caea (leather jacket)
  * https://images.unsplash.com/photo-1556911220-e15b29be8c8f (warm hoodie)
  * https://images.unsplash.com/photo-1521572267360-ee0c2909d518 (clean t-shirt)
  * https://images.unsplash.com/photo-1541099649105-f69ad21f3246 (denim trousers)
- Perfumes:
  * https://images.unsplash.com/photo-1541643600914-78b084683601 (amber luxury bottle)
  * https://images.unsplash.com/photo-1594035910387-fea47794261f (black perfume spray)
  * https://images.unsplash.com/photo-1523293182086-7651a899d37f (fragrant glass bottle)
- Electronics/Gadgets:
  * https://images.unsplash.com/photo-1505740420928-5e560c06d30e (luxury black headphones)
  * https://images.unsplash.com/photo-1523275335684-37898b6baf30 (minimalist white watch)
  * https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb (wireless sleek earbuds)
- Cosméticos:
  * https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9 (makeup accessories)
  * https://images.unsplash.com/photo-1596462502278-27bfdc403348 (organic skin cosmetics)
  * https://images.unsplash.com/photo-1608248597481-496100c80836 (rose essential oil)
- Comida/Doces:
  * https://images.unsplash.com/photo-1565299624946-b28f40a0ae38 (fresh baked pizza)
  * https://images.unsplash.com/photo-1563729784474-d77dbb933a9e (delicious brand cupcakes)
- Afro Luxury/Traditional Accessories:
  * https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8 (vibrant paint design)
  * https://images.unsplash.com/photo-1514327605112-b887c0e61c0a (classy noir fedora)
  * https://images.unsplash.com/photo-1584030373081-f37b7bb4fa8e (elegant scarf drape)

All outputs must strictly adhere to valid JSON with responseMimeType: "application/json".`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["name", "description", "tagline", "logoUrl", "theme", "products"],
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            tagline: { type: Type.STRING },
            logoUrl: { type: Type.STRING, description: "Single emoji only e.g. 🎒 or 💎" },
            theme: {
              type: Type.OBJECT,
              required: ["primaryColor", "secondaryColor", "backgroundColor", "textColor", "fontFamily"],
              properties: {
                primaryColor: { type: Type.STRING },
                secondaryColor: { type: Type.STRING },
                backgroundColor: { type: Type.STRING },
                textColor: { type: Type.STRING },
                fontFamily: { type: Type.STRING }
              }
            },
            products: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["name", "description", "price", "category", "imageUrl", "isPromo"],
                properties: {
                  name: { type: Type.STRING },
                  description: { type: Type.STRING },
                  price: { type: Type.INTEGER },
                  category: { type: Type.STRING },
                  imageUrl: { type: Type.STRING },
                  isPromo: { type: Type.BOOLEAN },
                  promoPrice: { type: Type.INTEGER }
                }
              }
            }
          }
        }
      }
    });

    const outputText = response.text || "{}";
    const generatedData = JSON.parse(outputText);
    
    // Supplement client details for complete Store schema
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const completeStoreJson = {
      id: `store-${Date.now()}`,
      slug,
      ...generatedData,
      whatsappNumber: whatsappNumber || "+244923000000",
      bannerUrl: bannerUrl || generatedData.bannerUrl || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
      isPremium: false,
      createdAt: new Date().toISOString(),
      ownerId: "active-owner"
    };

    res.json({
      success: true,
      mode: "ai-generated",
      store: completeStoreJson
    });

  } catch (error: any) {
    console.error("Error generating store with Gemini:", error);
    res.status(500).json({ 
      error: "Falha ao gerar loja com Inteligência Artificial.", 
      message: error.message 
    });
  }
});

// 2. API: Optimize product detailing using Gemini AI
app.post("/api/ai-improve", async (req, res) => {
  const { productName, productDescription, currentPrice, category } = req.body;

  if (!productName) {
    return res.status(400).json({ error: "O nome do produto é obrigatório." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    // Return high quality simulated improvement
    const suggestedPrice = currentPrice ? Math.round(currentPrice * 0.9) : 18500;
    return res.json({
      success: true,
      mode: "local-simulated",
      improved: {
        description: `Promoção Exclusiva de Angola: ${productName} de nível Premium. Remasterizado digitalmente pela IA da Shop KZ para garantir caimento excelente, acabamento de alta costura e durabilidade invejável. Stock ultra-limitado disponível em Luanda com suporte pós-venda garantido via WhatsApp.`,
        suggestedPrice,
        slogan: `Adquira mais sofisticação com o novo ${productName}! ✨`,
        promotionTitle: `Desconto Imperdível Bandas: -10% de Poupança!`,
      }
    });
  }

  try {
    const ai = getGeminiClient();

    const prompt = `You are an elite retail marketing expert in Angola. Optimize this product:
- Nome original: "${productName}"
- Descricao original: "${productDescription || '(Nenhuma)'}"
- Preço actual em Kwanzas: "${currentPrice ? currentPrice + ' Kz' : '(Indecidido)'}"
- Categoria: "${category || 'Geral'}"

Task:
Improve the product presentation to feel incredible, prestigious, high-converting and emotional for small business buyers in Angola.
Generate:
1. An improved descriptions in beautiful, professional Portuguese (mention trust, prompt delivery in Angola, premium materials).
2. A suggested promotional price in Kwanza or adjusted pricing to maximize sales.
3. A flashy sales slogan / story hook.
4. An exciting promotional campaign title.

Respond with valid JSON following this schema:
{
  "description": "string (improved, full of emotional polish and clear technical facts)",
  "suggestedPrice": integer_number_in_kwanza,
  "slogan": "catchy short slogan with a couple emojis",
  "promotionTitle": "flashy promotion text"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["description", "suggestedPrice", "slogan", "promotionTitle"],
          properties: {
            description: { type: Type.STRING },
            suggestedPrice: { type: Type.INTEGER },
            slogan: { type: Type.STRING },
            promotionTitle: { type: Type.STRING }
          }
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json({
      success: true,
      mode: "ai-generated",
      improved: parsedData
    });

  } catch (error: any) {
    console.error("Error optimizing product with Gemini:", error);
    res.status(500).json({ 
      error: "Impossível otimizar com Inteligência Artificial neste instante.",
      message: error.message 
    });
  }
});

// Configure Vite integration for dev and static serving for production
async function startApp() {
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
    console.log(`🚀 Shop KZ server running and ready on port ${PORT}`);
  });
}

startApp().catch((err) => {
  console.error("Failed to start Shop KZ server:", err);
});
