
import { GoogleGenAI, Type } from "@google/genai";
import { AuditResult } from "../types";

export class GeminiMarketingService {
  constructor() {}

  async generateAdVisual(sceneDescription: string, aspectRatio: "1:1" | "3:4" | "4:3" | "9:16" | "16:9" = "1:1"): Promise<string | null> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const finalPrompt = `A LITERAL, UNALTERED, PROFESSIONAL PHOTOGRAPH for commercial marketing. 
    SCENE: ${sceneDescription}.
    
    VISUAL FIDELITY RULES:
    1. EXTREME REALISM: Sharp focus, professional lighting, zero artifacts.
    2. INDUSTRY ACCURACY: If it's a warehouse, use pallets and racks. If it's a clinic, use medical grade tools.
    3. NO TEXT/LABELS: Do not generate any written language or logos.
    4. PERSPECTIVE: Professional wide-angle or medium shot.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: finalPrompt }] },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio
        }
      }
    });

    const candidate = response.candidates?.[0];
    if (candidate?.content?.parts) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    return null;
  }

  async runFullAudit(url: string, businessContext: string): Promise<AuditResult> {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Perform an UNCOMPROMISING, END-TO-END Digital Marketing Audit for the domain: ${url}. 
      Contextual Industry: ${businessContext}.
      
      SPECIAL FOCUS: POST VOLUME ANALYSIS (GOOGLE, FB, IG, LINKEDIN)
      1. PROPER POST FREQUENCY: Use Google Search to find the EXACT industry-standard monthly post frequency for the ${businessContext || 'detected'} industry across Google Business Profile, Facebook, Instagram, and LinkedIn.
      2. REALITY SCAN: Estimate the current monthly post count for this domain across ALL 4 platforms: Google (Business Profile Updates), Facebook, Instagram, and LinkedIn.
      3. PPC SYNERGY: Calculate how many 'Proper' posts are required to sustain a healthy Quality Score and Trust Signal for PPC retargeting.
      
      CRITICAL INSTRUCTIONS:
      - COMPETITOR BENCHMARKING: Use Google Search to find 3 actual competitors. Identify their specific strategy gaps compared to ${url}.
      - SEO DEPTH: Evaluate mobile-readiness, estimated load speeds, and technical crawlability.
      - AEO (AI ENGINE OPTIMIZATION): Analyze the site's capability to be the "Primary Source" for AI Search.
      
      Generate a precise, valid JSON object following the schema provided.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            url: { type: Type.STRING },
            detected_industry: { type: Type.STRING },
            scores: {
              type: Type.OBJECT,
              properties: {
                seo: { type: Type.NUMBER },
                aeo: { type: Type.NUMBER },
                ppc: { type: Type.NUMBER },
                performance: { type: Type.NUMBER },
              },
              required: ["seo", "aeo", "ppc", "performance"]
            },
            ppc_account_audit: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  platform: { type: Type.STRING },
                  estimated_ads_active: { type: Type.STRING },
                  ad_frequency: { type: Type.STRING },
                  recent_post_count: { type: Type.STRING },
                  recommended_frequency: { type: Type.STRING },
                  lagging_reasons: { type: Type.ARRAY, items: { type: Type.STRING } },
                  performance_summary: { type: Type.STRING },
                },
                required: ["platform", "estimated_ads_active", "ad_frequency", "recent_post_count", "recommended_frequency", "lagging_reasons", "performance_summary"]
              }
            },
            competitor_benchmarking: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  url: { type: Type.STRING },
                  estimated_traffic_rank: { type: Type.STRING },
                  strategy_gap: { type: Type.STRING }
                },
                required: ["name", "url", "estimated_traffic_rank", "strategy_gap"]
              }
            },
            seo_details: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                h1_count: { type: Type.NUMBER },
                keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
                technical_issues: { type: Type.ARRAY, items: { type: Type.STRING } },
                mobile_optimized: { type: Type.BOOLEAN },
                loading_speed_score: { type: Type.NUMBER },
                backlink_authority: { type: Type.STRING }
              },
              required: ["title", "description", "h1_count", "keywords", "technical_issues", "mobile_optimized", "loading_speed_score", "backlink_authority"]
            },
            aeo_details: {
              type: Type.OBJECT,
              properties: {
                schema_ready: { type: Type.BOOLEAN },
                semantic_structure_score: { type: Type.NUMBER },
                ai_answer_potential: { type: Type.STRING },
                optimizations: { type: Type.ARRAY, items: { type: Type.STRING } },
                knowledge_graph_presence: { type: Type.BOOLEAN }
              },
              required: ["schema_ready", "semantic_structure_score", "ai_answer_potential", "optimizations", "knowledge_graph_presence"]
            },
            ppc_details: {
              type: Type.OBJECT,
              properties: {
                estimated_ad_cost_efficiency: { type: Type.NUMBER },
                landing_page_relevance: { type: Type.NUMBER },
                competitor_insights: { type: Type.STRING },
                platforms: {
                  type: Type.OBJECT,
                  properties: {
                    google: { 
                      type: Type.OBJECT, 
                      properties: { headline: { type: Type.STRING }, description: { type: Type.STRING }, cta: { type: Type.STRING }, visualPrompt: { type: Type.STRING } },
                      required: ["headline", "description", "cta", "visualPrompt"]
                    },
                    facebook: { 
                      type: Type.OBJECT, 
                      properties: { headline: { type: Type.STRING }, primaryText: { type: Type.STRING }, description: { type: Type.STRING }, cta: { type: Type.STRING }, visualPrompt: { type: Type.STRING } },
                      required: ["headline", "primaryText", "description", "cta", "visualPrompt"]
                    },
                    instagram: { 
                      type: Type.OBJECT, 
                      properties: { headline: { type: Type.STRING }, description: { type: Type.STRING }, cta: { type: Type.STRING }, hashtags: { type: Type.ARRAY, items: { type: Type.STRING } }, visualPrompt: { type: Type.STRING } },
                      required: ["headline", "description", "cta", "hashtags", "visualPrompt"]
                    },
                    linkedin: { 
                      type: Type.OBJECT, 
                      properties: { headline: { type: Type.STRING }, description: { type: Type.STRING }, cta: { type: Type.STRING }, visualPrompt: { type: Type.STRING } },
                      required: ["headline", "description", "cta", "visualPrompt"]
                    }
                  },
                  required: ["google", "facebook", "instagram", "linkedin"]
                }
              },
              required: ["estimated_ad_cost_efficiency", "landing_page_relevance", "competitor_insights", "platforms"]
            },
            action_plan: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  priority: { type: Type.STRING },
                  task: { type: Type.STRING },
                  impact: { type: Type.STRING },
                },
                required: ["priority", "task", "impact"]
              }
            }
          },
          required: ["url", "detected_industry", "scores", "ppc_account_audit", "competitor_benchmarking", "seo_details", "aeo_details", "ppc_details", "action_plan"]
        }
      }
    });

    const resultText = response.text || "{}";
    const result = JSON.parse(resultText) as AuditResult;

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (groundingChunks) {
      const urls: { title: string; uri: string }[] = [];
      for (const chunk of groundingChunks) {
        if (chunk.web) {
          urls.push({
            title: chunk.web.title || "Source",
            uri: chunk.web.uri || ""
          });
        }
      }
      result.grounding_urls = urls;
    }

    return result;
  }
}
