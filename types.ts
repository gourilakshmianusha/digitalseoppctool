
export interface AdCreative {
  headline: string;
  description: string;
  primaryText?: string;
  cta: string;
  hashtags?: string[];
  visualPrompt: string;
  imageUrl?: string;
}

export interface PlatformAudit {
  platform: string;
  estimated_ads_active: string;
  ad_frequency: string;
  recent_post_count: string;
  recommended_frequency: string;
  lagging_reasons: string[];
  performance_summary: string;
}

export interface CompetitorInsight {
  name: string;
  url: string;
  estimated_traffic_rank: string;
  strategy_gap: string;
}

export interface AuditResult {
  url: string;
  detected_industry: string;
  scores: {
    seo: number;
    aeo: number;
    ppc: number;
    performance: number;
  };
  ppc_account_audit: PlatformAudit[];
  competitor_benchmarking: CompetitorInsight[];
  seo_details: {
    title: string;
    description: string;
    h1_count: number;
    keywords: string[];
    technical_issues: string[];
    mobile_optimized: boolean;
    loading_speed_score: number;
    backlink_authority: string;
  };
  aeo_details: {
    schema_ready: boolean;
    semantic_structure_score: number;
    ai_answer_potential: string;
    optimizations: string[];
    knowledge_graph_presence: boolean;
  };
  ppc_details: {
    estimated_ad_cost_efficiency: number;
    landing_page_relevance: number;
    competitor_insights: string;
    platforms: {
      google: AdCreative;
      facebook: AdCreative;
      instagram: AdCreative;
      linkedin: AdCreative;
    };
  };
  action_plan: {
    priority: 'High' | 'Medium' | 'Low';
    task: string;
    impact: string;
  }[];
  grounding_urls?: { title: string; uri: string }[];
}

export type AuditStatus = 'idle' | 'analyzing' | 'completed' | 'error';
