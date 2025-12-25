
import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Search, 
  Zap, 
  Loader2,
  Download,
  Facebook,
  Instagram,
  Linkedin,
  Monitor,
  Share2,
  Sparkles,
  Activity,
  Globe,
  TrendingDown,
  Target,
  Camera,
  AlertCircle,
  BarChart3,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Users,
  Trophy,
  ArrowRight,
  ChevronRight,
  Smartphone,
  Gauge,
  TrendingUp,
  AlertTriangle,
  Info,
  LogIn,
  UserPlus,
  Mail,
  Lock,
  LogOut,
  ShieldAlert
} from 'lucide-react';
import { GeminiMarketingService } from './services/geminiService';
import { AuditResult, AuditStatus } from './types';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis,
  ResponsiveContainer
} from 'recharts';

// --- Auth Components ---

const LoginPage = ({ onLogin, onSwitch }: { onLogin: () => void, onSwitch: () => void }) => (
  <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
       <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-[120px]"></div>
       <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[120px]"></div>
    </div>
    
    <div className="w-full max-w-md bg-white/5 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 shadow-2xl animate-in fade-in zoom-in duration-500 relative z-10">
      <div className="flex flex-col items-center mb-10">
        <div className="bg-indigo-600 p-4 rounded-2xl shadow-xl shadow-indigo-600/20 mb-4">
          <Zap size={32} className="text-white" />
        </div>
        <h1 className="text-3xl font-black text-white tracking-tighter uppercase">Audit Pro</h1>
        <p className="text-slate-400 font-medium mt-1">Welcome back, Strategist.</p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Mail className="absolute left-4 top-4 text-slate-500" size={18} />
          <input 
            type="email" 
            placeholder="Work Email" 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          />
        </div>
        <div className="relative">
          <Lock className="absolute left-4 top-4 text-slate-500" size={18} />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          />
        </div>
      </div>

      <button 
        onClick={onLogin}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase tracking-widest text-xs py-5 rounded-2xl mt-8 transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 group"
      >
        Access Dashboard
        <LogIn size={16} className="group-hover:translate-x-1 transition-transform" />
      </button>

      <p className="text-center text-slate-500 text-sm mt-8 font-medium">
        Don't have an account? {' '}
        <button onClick={onSwitch} className="text-indigo-400 hover:text-indigo-300 font-bold underline decoration-indigo-400/30">Sign up free</button>
      </p>
    </div>
  </div>
);

const RegisterPage = ({ onRegister, onSwitch }: { onRegister: (industry: string) => void, onSwitch: () => void }) => {
  const [industry, setIndustry] = useState('');
  
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
         <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-emerald-600 rounded-full blur-[120px]"></div>
         <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-lg bg-white/5 backdrop-blur-xl p-10 rounded-[2.5rem] border border-white/10 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-500 relative z-10">
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="bg-emerald-500 p-4 rounded-2xl shadow-xl shadow-emerald-500/20 mb-4">
            <UserPlus size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase">Join Audit Pro</h1>
          <p className="text-slate-400 font-medium mt-1">Scale your domain visibility with AI precision.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="First Name" className="bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
          <input type="text" placeholder="Last Name" className="bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
          <div className="md:col-span-2">
            <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" />
          </div>
          <div className="md:col-span-2">
            <select 
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 outline-none transition-all appearance-none"
            >
              <option value="" className="bg-slate-900">Select Industry</option>
              <option value="E-commerce" className="bg-slate-900">E-commerce</option>
              <option value="SaaS" className="bg-slate-900">SaaS</option>
              <option value="Legal Services" className="bg-slate-900">Legal Services</option>
              <option value="Health & Wellness" className="bg-slate-900">Health & Wellness</option>
              <option value="Real Estate" className="bg-slate-900">Real Estate</option>
            </select>
          </div>
        </div>

        <button 
          onClick={() => onRegister(industry)}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black uppercase tracking-widest text-xs py-5 rounded-2xl mt-8 transition-all shadow-lg shadow-emerald-600/20"
        >
          Create Pro Account
        </button>

        <p className="text-center text-slate-500 text-sm mt-8 font-medium">
          Already have an account? {' '}
          <button onClick={onSwitch} className="text-emerald-400 hover:text-emerald-300 font-bold underline decoration-emerald-400/30">Login here</button>
        </p>
      </div>
    </div>
  );
};

// --- Main App Components ---

const Sidebar = ({ activeTab, setActiveTab, onLogout }: { activeTab: string, setActiveTab: (t: string) => void, onLogout: () => void }) => {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'seo', icon: Search, label: 'SEO Audit' },
    { id: 'aeo', icon: Zap, label: 'AEO (AI) Audit' },
    { id: 'ppc', icon: Target, label: 'PPC Hub' },
  ];

  return (
    <div className="w-64 bg-slate-900 h-screen fixed left-0 top-0 text-white p-6 hidden md:flex flex-col border-r border-slate-800 z-50">
      <div className="flex items-center gap-2 mb-10 shrink-0">
        <div className="bg-indigo-500 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
          <Zap size={24} className="text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">Audit Pro</h1>
      </div>
      
      <nav className="space-y-2 flex-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === item.id 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="pt-6 border-t border-slate-800">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all group"
        >
          <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Logout Session</span>
        </button>
      </div>
    </div>
  );
};

const ScoreCard = ({ title, score, color, icon: Icon }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm transition-all hover:shadow-md">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color.bg}`}>
        <Icon className={color.text} size={24} />
      </div>
      <span className={`text-2xl font-bold ${color.text}`}>{score}%</span>
    </div>
    <h3 className="text-slate-500 font-medium mb-1">{title}</h3>
    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
      <div 
        className={`${color.bar} h-full transition-all duration-1000`} 
        style={{ width: `${score}%` }}
      />
    </div>
  </div>
);

const PlatformPoster = ({ 
  platform, 
  creative, 
  onGenerate, 
  isLoading 
}: { 
  platform: 'google' | 'facebook' | 'instagram' | 'linkedin', 
  creative: any, 
  onGenerate: () => void | Promise<void>, 
  isLoading: boolean | any
}) => {
  const Icon = platform === 'google' ? Monitor : platform === 'facebook' ? Facebook : platform === 'linkedin' ? Linkedin : Instagram;
  const colorClass = platform === 'google' ? 'text-blue-600' : platform === 'facebook' ? 'text-blue-700' : platform === 'linkedin' ? 'text-blue-800' : 'text-pink-600';

  return (
    <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col h-full">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-2">
          <Icon size={18} className={colorClass} />
          <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{platform} Creative</span>
        </div>
        {creative?.imageUrl && (
          <button className="text-[10px] font-bold text-indigo-600 flex items-center gap-1">
            <Download size={12} /> PRO ASSET
          </button>
        )}
      </div>
      
      <div className="relative aspect-square bg-slate-900 flex items-center justify-center overflow-hidden">
        {creative?.imageUrl ? (
          <img src={creative.imageUrl} alt="Ad Visual" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
        ) : (
          <div className="flex flex-col items-center gap-3 p-6 text-center">
            {isLoading ? (
              <Loader2 className="animate-spin text-indigo-400" size={32} />
            ) : (
              <button onClick={() => onGenerate()} className="text-white/40 hover:text-white transition-colors flex flex-col items-center gap-2">
                <Camera size={24} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Ground Visual</span>
              </button>
            )}
          </div>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col gap-2">
        <p className="text-sm font-bold text-slate-800 leading-tight">{creative.headline}</p>
        <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{creative.description}</p>
        <div className="mt-auto pt-4 flex items-center justify-between">
           <span className="text-[10px] font-black text-indigo-600 uppercase tracking-tighter bg-indigo-50 px-2 py-1 rounded">{creative.cta}</span>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [status, setStatus] = useState<AuditStatus>('idle');
  const [url, setUrl] = useState('');
  const [context, setContext] = useState('');
  const [result, setResult] = useState<AuditResult | null>(null);
  const [loadingGenerates, setLoadingGenerates] = useState<Record<string, boolean>>({});
  const [analysisStep, setAnalysisStep] = useState(0);

  const marketingService = useMemo(() => new GeminiMarketingService(), []);

  const steps = [
    "Grounding search queries...",
    "Crawling domain metadata...",
    "Scanning Competitors on LinkedIn/FB...",
    "Auditing Knowledge Graph Presence...",
    "Synthesizing Strategic Action Plan..."
  ];

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleRegister = (industry: string) => {
    setContext(industry);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthView('login');
    setResult(null);
    setStatus('idle');
    setUrl('');
  };

  const handleAudit = async () => {
    if (!url) return;
    setStatus('analyzing');
    setAnalysisStep(0);
    
    const stepInterval = setInterval(() => {
      setAnalysisStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 4000);

    try {
      const data = await marketingService.runFullAudit(url, context);
      setResult(data);
      setStatus('completed');
    } catch (error: any) {
      console.error(error);
      setStatus('error');
    } finally {
      clearInterval(stepInterval);
    }
  };

  const handleGenerateImage = async (platform: keyof AuditResult['ppc_details']['platforms']) => {
    if (!result) return;
    setLoadingGenerates(prev => ({ ...prev, [platform]: true }));
    try {
      const imageUrl = await marketingService.generateAdVisual(result.ppc_details.platforms[platform].visualPrompt);
      if (imageUrl) {
        setResult(prev => {
          if (!prev) return prev;
          return {
            ...prev,
            ppc_details: {
              ...prev.ppc_details,
              platforms: {
                ...prev.ppc_details.platforms,
                [platform]: { ...prev.ppc_details.platforms[platform], imageUrl }
              }
            }
          };
        });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingGenerates(prev => ({ ...prev, [platform]: false }));
    }
  };

  const radarData = useMemo(() => {
    if (!result) return [];
    return [
      { subject: 'SEO', A: result.scores.seo, fullMark: 100 },
      { subject: 'AEO', A: result.scores.aeo, fullMark: 100 },
      { subject: 'PPC', A: result.scores.ppc, fullMark: 100 },
      { subject: 'Perf', A: result.scores.performance, fullMark: 100 },
    ];
  }, [result]);

  if (!isAuthenticated) {
    return authView === 'login' 
      ? <LoginPage onLogin={handleLogin} onSwitch={() => setAuthView('register')} /> 
      : <RegisterPage onRegister={handleRegister} onSwitch={() => setAuthView('login')} />;
  }

  const renderContent = () => {
    if (status === 'analyzing') {
      return (
        <div className="flex flex-col items-center justify-center py-40">
          <div className="relative mb-12">
            <div className="absolute inset-0 bg-indigo-600/10 blur-[80px] rounded-full animate-pulse"></div>
            <div className="relative w-24 h-24 border-[6px] border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
          <h3 className="text-3xl font-black text-slate-900 tracking-tight text-center uppercase">Analyzing DNA</h3>
          <div className="mt-8 space-y-4 w-full max-sm:w-80">
            {steps.map((s, i) => (
              <div key={i} className={`flex items-center gap-3 transition-all duration-700 ${i <= analysisStep ? 'opacity-100 translate-x-0' : 'opacity-20 -translate-x-4'}`}>
                <div className={`w-2 h-2 rounded-full ${i < analysisStep ? 'bg-emerald-500' : i === analysisStep ? 'bg-indigo-600 animate-ping' : 'bg-slate-300'}`}></div>
                <span className={`text-xs font-black uppercase tracking-widest ${i === analysisStep ? 'text-slate-800' : 'text-slate-400'}`}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (status === 'error') {
      return (
        <div className="flex flex-col items-center justify-center py-24 text-center bg-red-50 rounded-[2rem] border border-red-100">
          <AlertCircle size={48} className="text-red-500 mb-4" />
          <h3 className="text-xl font-bold text-red-800 mb-2">Audit Failed</h3>
          <p className="text-red-600/70 max-w-md mx-auto mb-6">We couldn't reach the domain or scan the social profiles. Please verify the URL and try again.</p>
          <button onClick={handleAudit} className="bg-red-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-red-700 transition-all">Retry Audit</button>
        </div>
      );
    }

    if (!result) {
      return (
        <div className="max-w-4xl mx-auto py-20 text-center animate-in fade-in duration-700">
          <div className="inline-block p-4 bg-indigo-100 rounded-[2rem] mb-10 shadow-inner">
            <Globe size={64} className="text-indigo-600" />
          </div>
          <h3 className="text-4xl font-black text-slate-900 tracking-tighter uppercase mb-6 leading-none">The Proper Marketing Audit</h3>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 font-medium">Identify strategy gaps, benchmark against competitors, and generate reality-grounded creative assets.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200">
              <h4 className="font-black text-slate-800 mb-2 uppercase tracking-widest text-xs">AI Ready</h4>
              <p className="text-sm text-slate-500 text-center">Measure your "Cite-Ability" for modern AI answer engines like Gemini.</p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200">
              <h4 className="font-black text-slate-800 mb-2 uppercase tracking-widest text-xs">Social Depth</h4>
              <p className="text-sm text-slate-500 text-center">Real-time volume analysis across FB, IG, and LinkedIn profiles.</p>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200">
              <h4 className="font-black text-slate-800 mb-2 uppercase tracking-widest text-xs">Visual Proof</h4>
              <p className="text-sm text-slate-500 text-center">Industry-accurate ad visuals generated from your domain context.</p>
            </div>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'seo':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center justify-between">
               <h3 className="text-2xl font-black text-slate-900 uppercase">Search Engine Optimization</h3>
               <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-xl font-bold text-sm">Health: {result.scores.seo}%</div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 space-y-8">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200">
                    <h4 className="font-black text-slate-800 mb-6 flex items-center gap-2">
                       <Monitor className="text-indigo-600" /> On-Page Metrics
                    </h4>
                    <div className="grid grid-cols-2 gap-6">
                       <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                          <div className="flex items-center gap-2 mb-2">
                             <Gauge className="text-indigo-400" size={18} />
                             <span className="text-[10px] font-black text-slate-400 uppercase">Load Speed Score</span>
                          </div>
                          <p className="text-3xl font-black text-slate-800">{result.seo_details.loading_speed_score}/100</p>
                       </div>
                       <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
                          <div className="flex items-center gap-2 mb-2">
                             <Smartphone className="text-indigo-400" size={18} />
                             <span className="text-[10px] font-black text-slate-400 uppercase">Mobile Ready</span>
                          </div>
                          <p className="text-3xl font-black text-slate-800">{result.seo_details.mobile_optimized ? 'PASSED' : 'FAILED'}</p>
                       </div>
                    </div>
                    <div className="mt-8 space-y-4">
                       <p className="text-xs font-black text-slate-800 uppercase">Technical Issues Found</p>
                       {result.seo_details.technical_issues.map((issue, idx) => (
                         <div key={idx} className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-xl text-red-700 text-sm font-medium">
                            <AlertCircle size={16} /> {issue}
                         </div>
                       ))}
                    </div>
                  </div>
               </div>
               <div className="space-y-8">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200">
                    <h4 className="font-black text-slate-800 mb-6">Target Keywords</h4>
                    <div className="flex flex-wrap gap-2">
                       {result.seo_details.keywords.map(k => (
                         <span key={k} className="bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg text-xs font-bold border border-indigo-100 uppercase">
                           {k}
                         </span>
                       ))}
                    </div>
                  </div>
                  <div className="bg-indigo-950 p-8 rounded-[2.5rem] text-white">
                    <h4 className="font-black mb-4">Backlink Profile</h4>
                    <p className="text-indigo-200 text-xs mb-6 font-medium">Domain Authority estimation based on grounding chunks.</p>
                    <div className="text-3xl font-black">{result.seo_details.backlink_authority}</div>
                  </div>
               </div>
            </div>
          </div>
        );

      case 'aeo':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center justify-between">
               <h3 className="text-2xl font-black text-slate-900 uppercase">AI Answer Engine Optimization</h3>
               <div className="bg-purple-100 text-purple-700 px-4 py-2 rounded-xl font-bold text-sm">Readiness: {result.scores.aeo}%</div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200">
               <div className="flex justify-between items-center mb-8">
                  <h4 className="text-xl font-black text-slate-800 flex items-center gap-2">
                     <Zap className="text-indigo-600" /> Knowledge Synthesis
                  </h4>
                  <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${result.aeo_details.knowledge_graph_presence ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-100 text-slate-400'}`}>
                     Knowledge Graph: {result.aeo_details.knowledge_graph_presence ? 'DETECTED' : 'NONE'}
                  </div>
               </div>
               <div className="p-8 rounded-3xl bg-indigo-50 border border-indigo-100 mb-8 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                     <Sparkles size={120} />
                  </div>
                  <p className="text-sm text-indigo-900 font-black uppercase mb-3 tracking-widest">Model Probability Analysis</p>
                  <p className="text-xl text-slate-800 font-medium italic leading-relaxed">"{result.aeo_details.ai_answer_potential}"</p>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                     <p className="text-xs font-black text-slate-800 uppercase mb-4">Schema & Semantic Score</p>
                     <div className="flex items-end gap-2">
                        <span className="text-5xl font-black text-indigo-600">{result.aeo_details.semantic_structure_score}</span>
                        <span className="text-slate-400 font-black mb-1">/ 100</span>
                     </div>
                     <p className="text-xs text-slate-500 mt-2 font-medium">Schema.org implementation: {result.aeo_details.schema_ready ? 'Valid' : 'Incomplete'}</p>
                  </div>
                  <div className="space-y-3">
                     <p className="text-xs font-black text-slate-800 uppercase mb-4">Optimization Roadmap</p>
                     {result.aeo_details.optimizations.map((opt, i) => (
                        <div key={i} className="flex items-center gap-3 text-xs font-bold text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100">
                           <ChevronRight size={14} className="text-indigo-400" />
                           {opt}
                        </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        );

      case 'ppc':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center justify-between">
               <h3 className="text-2xl font-black text-slate-900 uppercase">Paid & Social Hub</h3>
               <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-xl font-bold text-sm">Efficiency: {result.scores.ppc}%</div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 space-y-8">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 overflow-hidden relative">
                    <div className="flex justify-between items-center mb-8">
                      <h4 className="text-xl font-black text-slate-800 flex items-center gap-2">
                         <TrendingUp className="text-indigo-600" /> Post Volume Audit
                      </h4>
                      <div className="flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-100">
                        <Info size={14} className="text-indigo-600" />
                        <span className="text-[10px] font-black text-indigo-600 uppercase">Industry Comparison</span>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {result.ppc_account_audit.map((audit, i) => {
                        const current = parseInt(audit.recent_post_count) || 0;
                        const recommended = parseInt(audit.recommended_frequency) || 0;
                        const gap = recommended - current;
                        const percentFilled = Math.min(100, (current / recommended) * 100);
                        
                        return (
                          <div key={i} className="group p-6 rounded-3xl bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:shadow-xl hover:border-transparent">
                             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                <div className="flex items-center gap-4">
                                   <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center border border-slate-50">
                                      {audit.platform.toLowerCase().includes('facebook') ? <Facebook size={24} className="text-blue-600" /> : 
                                       audit.platform.toLowerCase().includes('linkedin') ? <Linkedin size={24} className="text-blue-800" /> : 
                                       audit.platform.toLowerCase().includes('instagram') ? <Instagram size={24} className="text-pink-600" /> :
                                       audit.platform.toLowerCase().includes('google') ? <Globe size={24} className="text-blue-500" /> :
                                       <Monitor size={24} className="text-slate-400" />}
                                   </div>
                                   <div>
                                      <span className="font-black text-slate-900 text-lg">{audit.platform}</span>
                                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{audit.performance_summary}</p>
                                   </div>
                                </div>
                                <div className="flex items-center gap-6">
                                   <div className="text-right">
                                      <p className="text-[10px] font-black text-slate-400 uppercase">Actual Posts</p>
                                      <p className="text-xl font-black text-slate-800">{current}</p>
                                   </div>
                                   <div className="h-8 w-px bg-slate-200"></div>
                                   <div className="text-right">
                                      <p className="text-[10px] font-black text-indigo-400 uppercase">Proper Number</p>
                                      <p className="text-xl font-black text-indigo-600">{recommended}</p>
                                   </div>
                                </div>
                             </div>

                             <div className="space-y-2">
                                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-tighter">
                                   <span className="text-slate-500">Volume Saturation</span>
                                   <span className={percentFilled < 50 ? 'text-red-600' : 'text-emerald-600'}>{Math.round(percentFilled)}%</span>
                                </div>
                                <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
                                   <div 
                                      className={`h-full transition-all duration-1000 ${percentFilled < 50 ? 'bg-red-500' : 'bg-indigo-600'}`} 
                                      style={{ width: `${percentFilled}%` }}
                                   />
                                </div>
                             </div>

                             {gap > 0 && (
                                <div className="mt-6 p-4 rounded-2xl bg-red-50 border border-red-100 flex gap-4">
                                   <AlertTriangle size={18} className="text-red-500 shrink-0" />
                                   <div>
                                      <p className="text-xs font-bold text-red-800">Post Deficit Identified: {gap} Posts Missing</p>
                                      <div className="flex flex-wrap gap-2 mt-2">
                                         {audit.lagging_reasons.map((r, j) => (
                                           <span key={j} className="text-[9px] font-black bg-white/50 text-red-600 px-2 py-0.5 rounded-md border border-red-100">{r}</span>
                                         ))}
                                      </div>
                                   </div>
                                </div>
                             )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
               </div>

               <div className="space-y-8">
                  <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                     <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all"></div>
                     <h4 className="text-xl font-black mb-8 flex items-center gap-2">
                        <Users size={20} className="text-indigo-400" /> Spend Efficiency
                     </h4>
                     <div className="flex items-end gap-2 mb-8">
                        <p className="text-6xl font-black text-indigo-400">{result.ppc_details.estimated_ad_cost_efficiency}</p>
                        <p className="text-slate-500 font-black mb-2 text-xl">/ 100</p>
                     </div>
                     <p className="text-sm text-slate-300 font-medium leading-relaxed italic border-l-2 border-indigo-500 pl-4">
                        "{result.ppc_details.competitor_insights}"
                     </p>
                  </div>

                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                     <div className="flex justify-between items-center mb-6">
                        <span className="text-xs font-black text-slate-800 uppercase tracking-widest">Landing Relevance</span>
                        <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-xl">{result.ppc_details.landing_page_relevance}%</span>
                     </div>
                     <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden mb-6">
                        <div className="bg-indigo-600 h-full transition-all duration-1000" style={{ width: `${result.ppc_details.landing_page_relevance}%` }}></div>
                     </div>
                     <p className="text-[10px] text-slate-400 font-bold uppercase leading-tight">High relevance reduces CPA and improves quality score in the retargeting pool.</p>
                  </div>
               </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200">
              <h4 className="text-xl font-black text-slate-800 mb-8 flex items-center gap-2">
                 <Sparkles className="text-indigo-600" /> Optimized Creative Assets
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {(['google', 'facebook', 'instagram', 'linkedin'] as const).map(p => (
                  <PlatformPoster 
                    key={p} platform={p} 
                    creative={result.ppc_details.platforms[p]} 
                    onGenerate={() => handleGenerateImage(p)}
                    isLoading={loadingGenerates[p]}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      default: // dashboard
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <ScoreCard title="Organic Visibility" score={result.scores.seo} color={{ bg: 'bg-blue-50', text: 'text-blue-600', bar: 'bg-blue-600' }} icon={Search} />
              <ScoreCard title="AI Readiness" score={result.scores.aeo} color={{ bg: 'bg-purple-50', text: 'text-purple-600', bar: 'bg-purple-600' }} icon={Zap} />
              <ScoreCard title="Paid Efficiency" score={result.scores.ppc} color={{ bg: 'bg-emerald-50', text: 'text-emerald-600', bar: 'bg-emerald-600' }} icon={Target} />
              <ScoreCard title="Market Share" score={result.scores.performance} color={{ bg: 'bg-orange-50', text: 'text-orange-600', bar: 'bg-orange-600' }} icon={Trophy} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 space-y-8">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                    <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-2">
                      <Users className="text-indigo-600" /> Competitor Benchmarking
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                       {result.competitor_benchmarking.map((comp, idx) => (
                         <div key={idx} className="p-5 rounded-[1.5rem] bg-slate-50 border border-slate-100 flex flex-col h-full">
                            <h4 className="font-black text-slate-900 text-sm mb-1">{comp.name}</h4>
                            <p className="text-[10px] text-slate-400 mb-3 truncate">{comp.url}</p>
                            <div className="mt-auto">
                               <p className="text-[10px] font-black text-indigo-600 uppercase mb-1">Gap vs You</p>
                               <p className="text-xs text-slate-600 font-medium leading-relaxed italic">"{comp.strategy_gap}"</p>
                            </div>
                         </div>
                       ))}
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden relative group">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
                           <Monitor className="text-indigo-600" /> Multi-Channel Strategy
                        </h3>
                        <button onClick={() => setActiveTab('ppc')} className="text-xs font-bold text-indigo-600 flex items-center gap-1 hover:translate-x-1 transition-transform">
                           Go to PPC Hub <ArrowRight size={14} />
                        </button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                       {(['google', 'facebook', 'instagram', 'linkedin'] as const).map(p => (
                         <div key={p} className="aspect-square bg-slate-50 rounded-2xl flex flex-col items-center justify-center gap-2 border border-slate-100 hover:border-indigo-100 transition-colors">
                            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center">
                               {p === 'google' ? <Monitor size={20} className="text-blue-500" /> : 
                                p === 'facebook' ? <Facebook size={20} className="text-blue-700" /> : 
                                p === 'linkedin' ? <Linkedin size={20} className="text-blue-800" /> : 
                                <Instagram size={20} className="text-pink-600" />}
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{p}</span>
                         </div>
                       ))}
                    </div>
                  </div>
               </div>

               <div className="space-y-8">
                  <div className="bg-indigo-950 p-8 rounded-[2.5rem] text-white shadow-2xl">
                    <h3 className="text-lg font-black mb-6 flex items-center gap-2">
                       <CheckCircle2 className="text-indigo-400" /> Priority Actions
                    </h3>
                    <div className="space-y-4">
                       {result.action_plan.map((item, i) => (
                         <div key={i} className="flex gap-4 group">
                            <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-black text-[10px] ${
                              item.priority === 'High' ? 'bg-red-500 shadow-lg shadow-red-500/20' : 'bg-white/10'
                            }`}>
                               {i + 1}
                            </div>
                            <div>
                               <p className="font-bold text-sm text-white/90 leading-snug">{item.task}</p>
                               <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Impact: {item.impact}</p>
                            </div>
                         </div>
                       ))}
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
                       <BarChart3 className="text-indigo-600" /> Strategic Radar
                    </h3>
                    <div className="h-[280px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                          <PolarGrid stroke="#e2e8f0" />
                          <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 800 }} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} axisLine={false} tick={false} />
                          <Radar name="Site" dataKey="A" stroke="#4f46e5" fill="#4f46e5" fillOpacity={0.2} strokeWidth={3} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
               </div>
            </div>

            {result.grounding_urls && result.grounding_urls.length > 0 && (
              <div className="bg-white p-6 rounded-2xl border border-slate-200">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Globe size={14} /> Grounding Sources
                </h3>
                <div className="flex flex-wrap gap-2">
                  {result.grounding_urls.map((s, i) => (
                    <a key={i} href={s.uri} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg text-xs font-bold text-slate-600 hover:text-indigo-600 transition-colors border border-slate-100">
                       {s.title} <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      
      <main className="flex-1 md:ml-64 p-8">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Audit Pro Console</h2>
            <p className="text-slate-500 mt-1 font-medium">Domain: <span className="text-indigo-600 font-bold">{url || 'Enter URL...'}</span></p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
             <div className="relative flex-1 md:w-96 group">
                <input 
                  type="text" 
                  placeholder="Website URL (e.g. apple.com)" 
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="pl-11 pr-4 py-3.5 rounded-2xl border border-slate-200 w-full focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all font-semibold text-slate-700 bg-white"
                />
                <Globe className="absolute left-4 top-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={18} />
             </div>
             <button 
                onClick={handleAudit}
                disabled={status === 'analyzing'}
                className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-indigo-700 transition-all disabled:opacity-50 shadow-xl shadow-indigo-600/20 active:scale-95"
             >
                {status === 'analyzing' ? <Loader2 className="animate-spin" size={18} /> : <Activity size={18} />}
                {status === 'analyzing' ? 'Auditing...' : 'Global Audit'}
             </button>
          </div>
        </header>

        <div className="min-h-[60vh]">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
