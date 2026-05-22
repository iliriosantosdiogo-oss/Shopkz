import React, { useState } from 'react';
import { Store, Product, Analytics } from '../types';
import StoreFront from './StoreFront';
import PremiumBanner from './PremiumBanner';
import { 
  Sparkles, Plus, Image, BarChart3, Settings, ExternalLink, Phone, Edit, Trash2, 
  HelpCircle, Eye, RefreshCw, Layers, Tag, DollarSign, Award, ArrowLeft, Check, Compass, AlertCircle,
  UploadCloud, Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SellerDashboardProps {
  store: Store;
  onUpdateStore: (updated: Store) => void;
  onBackToSaaS: () => void;
}

export default function SellerDashboard({ store, onUpdateStore, onBackToSaaS }: SellerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'metrics' | 'products' | 'config' | 'upgrade'>('metrics');
  const [showLivePreview, setShowLivePreview] = useState(false);
  
  // Analytics state (fully mock but interactive so when users add items or click things, stats update)
  const [analytics, setAnalytics] = useState<Analytics>({
    visits: 1240,
    productsSold: 88,
    whatsappClicks: 342,
    revenue: 4250000,
    popularProducts: store.products.length > 0
      ? [{ productId: store.products[0].id, clicks: 124 }]
      : []
  });

  // Product CRUD Form state
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [pFormName, setPFormName] = useState('');
  const [pFormDesc, setPFormDesc] = useState('');
  const [pFormPrice, setPFormPrice] = useState<number>(15000);
  const [pFormCat, setPFormCat] = useState('Moda');
  const [pFormImg, setPFormImg] = useState('');
  const [pFormPromo, setPFormPromo] = useState(false);
  const [pFormPromoPrice, setPFormPromoPrice] = useState<number>(12000);

  // Loading state for modal AI image generation
  const [isGeneratingPFormImg, setIsGeneratingPFormImg] = useState(false);

  // AI Product optimization running state
  const [aiOptimizingId, setAiOptimizingId] = useState<string | null>(null);
  const [aiSuccessMsg, setAiSuccessMsg] = useState<string | null>(null);

  // Photo Scan simulation state
  const [scanningPhotoId, setScanningPhotoId] = useState<string | null>(null);
  const [scanStepIndex, setScanStepIndex] = useState(0);

  // Store profile config form state
  const [cfgName, setCfgName] = useState(store.name);
  const [cfgTagline, setCfgTagline] = useState(store.tagline || '');
  const [cfgDesc, setCfgDesc] = useState(store.description);
  const [cfgPhone, setCfgPhone] = useState(store.whatsappNumber);
  const [cfgDomain, setCfgDomain] = useState(store.customDomain || '');
  const [cfgLogo, setCfgLogo] = useState(store.logoUrl || '🛍️');
  const [cfgBanner, setCfgBanner] = useState(store.bannerUrl || '');
  const [cfgShowSaveToast, setCfgShowSaveToast] = useState(false);
  const [isGeneratingBanner, setIsGeneratingBanner] = useState(false);

  // Angola Formatting
  const formatKz = (val: number) => val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " Kz";

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setPFormName('');
    setPFormDesc('');
    setPFormPrice(15000);
    setPFormCat('Geral');
    setPFormImg('https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80');
    setPFormPromo(false);
    setPFormPromoPrice(12000);
    setShowAddProductModal(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setPFormName(p.name);
    setPFormDesc(p.description);
    setPFormPrice(p.price);
    setPFormCat(p.category);
    setPFormImg(p.imageUrl);
    setPFormPromo(p.isPromo);
    setPFormPromoPrice(p.promoPrice || Math.floor(p.price * 0.85));
    setShowAddProductModal(true);
  };

  const handleDeleteProduct = (productId: string) => {
    const remaining = store.products.filter(p => p.id !== productId);
    onUpdateStore({ ...store, products: remaining });
  };

  const handleFormUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const base64 = uploadEvent.target?.result as string;
      setPFormImg(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const base64 = uploadEvent.target?.result as string;
      setCfgBanner(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateBanner = async () => {
    if (!cfgName.trim()) return;
    setIsGeneratingBanner(true);
    try {
      const response = await fetch("/api/generate-banner-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ storeName: cfgName, storeDescription: cfgDesc })
      });
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.bannerUrl) {
          setCfgBanner(data.bannerUrl);
        }
      }
    } catch (err) {
      console.error("Error generating banner:", err);
    } finally {
      setIsGeneratingBanner(false);
    }
  };

  const handleFormGenerateImage = async () => {
    if (!pFormName.trim()) return;
    setIsGeneratingPFormImg(true);
    try {
      const response = await fetch("/api/generate-product-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: pFormName, category: pFormCat })
      });
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.imageUrl) {
          setPFormImg(data.imageUrl);
        }
      }
    } catch (err) {
      console.error("Error generating product image:", err);
    } finally {
      setIsGeneratingPFormImg(false);
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pFormName.trim()) return;

    const newProduct: Product = {
      id: editingProduct ? editingProduct.id : `p-${Date.now()}`,
      name: pFormName,
      description: pFormDesc,
      price: pFormPrice,
      category: pFormCat,
      imageUrl: pFormImg || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
      isPromo: pFormPromo,
      promoPrice: pFormPromo ? pFormPromoPrice : undefined,
    };

    let updatedProducts = [];
    if (editingProduct) {
      updatedProducts = store.products.map(p => p.id === editingProduct.id ? newProduct : p);
    } else {
      updatedProducts = [newProduct, ...store.products];
    }

    onUpdateStore({ ...store, products: updatedProducts });
    setShowAddProductModal(false);
  };

  // TRIGGER REAL SERVER-SIDE GEMINI API TO ENHANCE A PRODUCT
  const handleAIOptimizeProduct = async (product: Product) => {
    setAiOptimizingId(product.id);
    try {
      const response = await fetch("/api/ai-improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: product.name,
          productDescription: product.description,
          currentPrice: product.price,
          category: product.category
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.improved) {
          const imp = data.improved;
          
          const updatedProducts = store.products.map(p => {
            if (p.id === product.id) {
              return {
                ...p,
                description: imp.description || p.description,
                price: imp.suggestedPrice || p.price,
                isPromo: true,
                promoPrice: Math.floor((imp.suggestedPrice || p.price) * 0.85),
                aiSuggestedDescription: imp.description,
                aiSuggestedPrice: imp.suggestedPrice
              };
            }
            return p;
          });

          onUpdateStore({ ...store, products: updatedProducts });
          setAiSuccessMsg(`✨ O ${product.name} agora possui descrição persuasiva e preço ajustado de forma óptima para ${formatKz(imp.suggestedPrice)}!`);
          setTimeout(() => setAiSuccessMsg(null), 4500);
        }
      }
    } catch (e) {
      console.error("Failed to run product optimization with AI API.", e);
    }
    setAiOptimizingId(null);
  };

  // SIMULATE MULTI-STEP "AI BACKGROUND ERASER / CONTRAST OPTIMIZER" FOR LOCAL FILES
  const runSimulatedPhotoOptimizer = (product: Product) => {
    setScanningPhotoId(product.id);
    setScanStepIndex(0);

    const steps = [
      '🔍 Carregando pixels contrastantes...',
      '🧬 Aplicando rede neural para identificar contornos do produto...',
      '✂️ Removendo fundo original da foto...',
      '✨ Integrando iluminação de estúdio luxuoso...',
      '🎨 Fundindo com sobreposição de assinatura dourada Afro KZ...',
      '🛡️ Optimizado com sucesso!'
    ];

    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current < steps.length) {
        setScanStepIndex(current);
      } else {
        clearInterval(interval);
        
        // High quality aesthetic Unsplash studio templates for substitution
        const presetStudioPhotos = [
          'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80', // red shoe
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80', // white watch
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80', // headphones
          'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80', // stylish jacket
          'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80'  // perfume bottle
        ];
        
        // Use a random stunning studio shot to show the physical outcome of "removendo fundo"
        const nextImg = presetStudioPhotos[Math.floor(Math.random() * presetStudioPhotos.length)];
        
        const updatedProducts = store.products.map(p => {
          if (p.id === product.id) {
            return {
              ...p,
              imageUrl: nextImg
            };
          }
          return p;
        });

        onUpdateStore({ ...store, products: updatedProducts });
        setScanningPhotoId(null);
        setAiSuccessMsg(`📸 Fundo removido & foto com iluminação de estúdio profissional aplicada ao ${product.name}!`);
        setTimeout(() => setAiSuccessMsg(null), 4000);
      }
    }, 850);
  };

  const handleUpdateStoreConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStore({
      ...store,
      name: cfgName,
      tagline: cfgTagline,
      description: cfgDesc,
      whatsappNumber: cfgPhone,
      customDomain: cfgDomain,
      logoUrl: cfgLogo,
      bannerUrl: cfgBanner
    });
    setCfgShowSaveToast(true);
    setTimeout(() => setCfgShowSaveToast(false), 2500);
  };

  const handleSetPremiumFromSimulator = () => {
    onUpdateStore({ ...store, isPremium: true });
    setActiveTab('config');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-zinc-900 flex flex-col justify-between relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-[-250px] right-[-250px] w-[500px] h-[500px] bg-[#C5A059] opacity-[0.05] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] left-[-200px] w-[450px] h-[450px] bg-[#FFD700] opacity-[0.04] rounded-full blur-[100px] pointer-events-none" />

      {/* Toast popup */}
      <AnimatePresence>
        {cfgShowSaveToast && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-8 left-1/2 -translate-x-1/2 bg-[#C5A059] text-black text-xs font-bold px-5 py-2.5 rounded-full shadow-2xl z-50 flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" /> Configurações salvas e actualizadas na banda!
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {aiSuccessMsg && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-8 right-8 bg-white border border-[#C5A059]/50 text-xs px-5 py-4.5 rounded-2xl shadow-2xl z-55 max-w-sm flex items-start gap-3 backdrop-blur"
          >
            <Sparkles className="w-5 h-5 text-[#C5A059] flex-shrink-0 animate-bounce" />
            <div>
              <p className="font-bold text-[#C5A059] mb-0.5">Optimizador IA Executado</p>
              <p className="text-zinc-650 leading-relaxed text-[11px]">{aiSuccessMsg}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side preview full view portal */}
      <AnimatePresence>
        {showLivePreview && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#f8fafc] overflow-y-auto"
          >
            <div className="sticky top-0 z-50 bg-white px-4 py-4 border-b border-zinc-200 flex justify-between items-center backdrop-blur">
              <span className="text-xs text-[#C5A059] font-mono font-bold tracking-widest">🔍 PRÉ-VISUALIZAÇÃO PÚBLICA INTEGRADA</span>
              <button 
                onClick={() => setShowLivePreview(false)}
                className="px-5 py-2 bg-zinc-900 text-white hover:bg-zinc-850 transition font-bold rounded-full text-xs uppercase tracking-wider"
              >
                Voltar ao Painel
              </button>
            </div>
            <StoreFront store={store} onBackToSaaS={() => setShowLivePreview(false)} isPreview={true} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top dashboard header brand bar */}
      <header className="border-b border-zinc-200 bg-white sticky top-0 z-20 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToSaaS}
              className="p-1 px-3 bg-zinc-105 hover:bg-zinc-150 border border-zinc-200 rounded-full text-xs text-zinc-800 transition flex items-center gap-1 cursor-pointer font-bold uppercase tracking-wider"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2.5} /> Sair
            </button>
            <div className="w-1.5 h-6 bg-[#C5A059] rounded" />
            <div>
              <span className="text-[9px] bg-zinc-100 text-zinc-500 font-mono tracking-widest uppercase px-1.5 py-0.5 rounded border border-zinc-200 font-bold">Painel do Vendedor</span>
              <h2 className="text-sm font-bold text-zinc-900 flex items-center gap-1.5 mt-1">
                {store.name} 
                {store.isPremium ? (
                  <span className="text-[8px] bg-gradient-to-r from-[#FFD700] to-[#C5A059] text-black font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider font-bold animate-pulse">PRO</span>
                ) : (
                  <span className="text-[8px] bg-zinc-100 text-zinc-400 font-bold px-1.5 py-0.5 rounded uppercase tracking-wider font-bold">Versão Grátis</span>
                )}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowLivePreview(true)}
              className="p-2.5 px-4 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-xs text-zinc-900 hover:bg-[#C5A059]/15 transition flex items-center gap-1.5 cursor-pointer font-bold uppercase tracking-wider shadow-sm"
            >
              <Eye className="w-4 h-4 text-amber-700" /> Ver Minha Loja
            </button>
          </div>
        </div>
      </header>

      {/* Dashboard container layout */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Navigation Sidebar */}
        <div className="col-span-1 md:col-span-3 space-y-2.5">
          {[
            { id: 'metrics', label: 'Métricas de Vendas', icon: BarChart3 },
            { id: 'products', label: 'Gerir Produtos', icon: Layers, badge: store.products.length.toString() },
            { id: 'config', label: 'Configurar Perfil', icon: Settings },
            { id: 'upgrade', label: 'Estatuto PRO .AO', icon: Sparkles, gold: !store.isPremium }
          ].map((item) => {
            const IconComp = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full p-3 rounded-xl border text-left transition-all duration-200 flex items-center justify-between cursor-pointer ${
                  isActive 
                    ? 'border-[#C5A059] bg-[#C5A059]/10 text-amber-700 shadow-[0_4px_15px_rgba(197,160,89,0.08)] font-bold' 
                    : item.gold 
                    ? 'border-[#C5A059]/25 bg-amber-500/5 text-amber-800 hover:border-[#C5A059]'
                    : 'border-zinc-200 bg-white text-zinc-650 hover:border-zinc-300 hover:text-zinc-905 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-2.5 text-xs font-semibold font-sans">
                  <IconComp className={`w-4 h-4 ${isActive ? 'text-amber-700' : 'text-zinc-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] bg-zinc-100 border border-zinc-200 px-2 py-0.5 rounded-full text-zinc-700">
                    {item.badge}
                  </span>
                )}
                {item.gold && !store.isPremium && (
                  <span className="text-[8px] bg-[#FFD700] text-black font-black px-1.5 py-0.5 rounded animate-pulse uppercase">Activar</span>
                )}
              </button>
            );
          })}

          <div className="bg-zinc-50 border border-zinc-200 p-4 rounded-2xl mt-6 text-center space-y-3 shadow-sm">
            <Phone className="w-8 h-8 text-[#C5A059] mx-auto animate-pulse" />
            <h4 className="text-xs font-bold text-zinc-900 uppercase tracking-wider font-sans">Link Rápido do WhatsApp</h4>
            <p className="text-[11px] text-zinc-500 leading-relaxed">Envie o link do catálogo aos seus clientes. Eles escolhem os produtos e enviam a encomenda pronta.</p>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(`https://shopkz.ao/${store.slug}`);
                alert('O link do catálogo foi copiado para transferência rápida!');
              }}
              className="w-full py-2 bg-white hover:bg-zinc-100 font-mono text-[10px] block truncate rounded border border-zinc-200 text-[#C5A059] cursor-pointer"
            >
              shopkz.ao/{store.slug}
            </button>
          </div>
        </div>

        {/* Primary Workspace Board Content */}
        <div className="col-span-1 md:col-span-9 bg-white border border-zinc-200 rounded-2xl p-6 min-h-[480px] shadow-sm">
          
          {activeTab === 'metrics' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-zinc-150 pb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900 font-sans">Evolução do Negócio</h3>
                <span className="text-[10px] font-mono text-amber-800 uppercase bg-[#C5A059]/10 px-2 py-0.5 border border-[#C5A059]/30 rounded font-bold tracking-wider">Actualizado Hoje</span>
              </div>

              {/* Grid Cards widgets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { label: 'Receita de Venda Estimada', val: formatKz(analytics.revenue), desc: 'Conversões baseadas no valor dos cliques', theme: 'border-[#C5A059]/35 bg-[#C5A059]/5 text-amber-850' },
                  { label: 'Visitas ao Catálogo', val: `${analytics.visits} visualizações`, desc: 'Tráfego gerado nos vossos canais' },
                  { label: 'Clique De Compra No WhatsApp', val: `${analytics.whatsappClicks} intenções`, desc: 'Botões "Comprar Já" acionados' },
                ].map((stat, i) => (
                  <div key={i} className={`p-5 rounded-2xl border text-left flex flex-col justify-between ${stat.theme || 'border-zinc-250 bg-zinc-55/30'}`}>
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase font-mono tracking-wider block font-bold">{stat.label}</span>
                      <span className="text-lg sm:text-xl font-bold text-zinc-900 block mt-2">{stat.val}</span>
                    </div>
                    <span className="text-[10px] text-zinc-400 block mt-3 leading-none italic font-sans">{stat.desc}</span>
                  </div>
                ))}
              </div>

              {/* Chart simulation / Popular List */}
              <div className="border border-zinc-200 bg-zinc-50/50 rounded-2xl p-4 sm:p-5 space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-800 font-bold">Classificação de Produtos Mais Populares</h4>
                <div className="space-y-3">
                  {store.products.map((p, i) => {
                    const clicksVal = 80 - (i * 20) > 10 ? 80 - (i * 20) : 12;
                    return (
                      <div key={p.id} className="flex items-center justify-between bg-white p-3 rounded-xl border border-zinc-200">
                        <div className="flex items-center gap-3">
                          <img src={p.imageUrl} alt={p.name} className="w-10 h-10 object-cover rounded-lg bg-zinc-100 border border-zinc-200" referrerPolicy="no-referrer" />
                          <div>
                            <h5 className="text-xs font-bold text-zinc-900 font-sans">{p.name}</h5>
                            <span className="text-[10px] text-zinc-500 font-mono">Categoria: {p.category}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-right text-xs">
                            <span className="font-bold font-mono text-amber-700 block">{clicksVal} cliques</span>
                            <span className="text-[9px] text-zinc-400 font-mono font-bold">Conversão {Math.round(clicksVal / 1.2)}%</span>
                          </div>
                          
                          {/* Percent bar */}
                          <div className="w-16 bg-zinc-100 h-1.5 rounded-full overflow-hidden hidden sm:block">
                            <div className="bg-gradient-to-r from-[#FFD700] to-[#C5A059] h-full" style={{ width: `${clicksVal}%` }} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-150 pb-3 font-sans">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900">Artigos no Catálogo ({store.products.length})</h3>
                
                <button
                  type="button"
                  onClick={handleOpenAdd}
                  className="flex items-center gap-1.5 bg-gradient-to-r from-[#FFD700] to-[#C5A059] text-black text-xs font-black px-4.5 py-2.5 rounded-full transition cursor-pointer uppercase tracking-wider hover:scale-[1.02] transform"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" /> Novo Artigo
                </button>
              </div>

              {/* Product Inventory GRID */}
              <div className="space-y-3.5">
                {store.products.map((p) => {
                  const isOptimizing = aiOptimizingId === p.id;
                  const isScanning = scanningPhotoId === p.id;

                  return (
                    <div 
                      key={p.id}
                      className="p-4 rounded-xl border border-zinc-205 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:border-[#C5A059]/40 hover:bg-zinc-50/50 shadow-sm transition duration-200"
                    >
                      <div className="flex items-start gap-4">
                        
                        {/* Interactive photo box with scanning status */}
                        <div className="relative w-16 h-16 rounded-xl bg-zinc-100 border border-zinc-200 overflow-hidden flex-shrink-0">
                          {isScanning && (
                            <div className="absolute inset-0 bg-[#C5A059]/20 flex flex-col items-center justify-center p-1 z-10 text-center backdrop-blur-[1px]">
                              <span className="text-[7px] text-amber-800 font-mono tracking-widest leading-none font-bold">OPTIMIZANDO</span>
                              <div className="w-full h-1 bg-[#C5A059] animate-bounce mt-1" />
                            </div>
                          )}
                          <img 
                            src={p.imageUrl} 
                            alt={p.name} 
                            className={`w-full h-full object-cover transition ${isScanning ? 'blur-[1px] brightness-50' : 'group-hover:scale-105'}`} 
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs font-bold text-zinc-900 group-hover:text-amber-800 transition font-sans">{p.name}</h4>
                            <span className="text-[10px] text-zinc-650 bg-zinc-100 border border-zinc-200 px-2 py-0.5 rounded-full capitalize font-mono">{p.category}</span>
                          </div>
                          <p className="text-[11px] text-zinc-500 max-w-sm line-clamp-2 mt-1 leading-relaxed">{p.description}</p>
                          <div className="flex items-center gap-3 pt-2">
                            <span className="text-xs font-bold text-[#C5A059]">{formatKz(p.isPromo && p.promoPrice ? p.promoPrice : p.price)}</span>
                            {p.isPromo && p.promoPrice && (
                              <span className="text-[10px] text-zinc-400 line-through font-mono">{formatKz(p.price)}</span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Management actions menu */}
                      <div className="flex flex-wrap items-center gap-1.5 justify-end">
                        
                        {/* IA ENHANCE TEXT DESCRIPTION */}
                        <button
                          onClick={() => handleAIOptimizeProduct(p)}
                          disabled={isOptimizing}
                          className="p-2 py-2.5 px-3 bg-[#C5A059]/10 hover:bg-[#C5A059]/20 text-amber-800 text-[10px] font-mono font-bold rounded-lg border border-[#C5A059]/30 flex items-center gap-1 cursor-pointer transition disabled:opacity-50 uppercase tracking-wider"
                          title="IA: Escrever descrição persuasiva & sugerir preços vendedoras"
                        >
                          {isOptimizing ? (
                            <RefreshCw className="w-3 h-3 animate-spin text-[#C5A059]" />
                          ) : (
                            <Sparkles className="w-3 h-3 text-amber-800 animate-pulse" />
                          )}
                          Melhorar Texto IA
                        </button>

                        {/* IA ERASER / OPTIMIZ PHOTO */}
                        <button
                          onClick={() => runSimulatedPhotoOptimizer(p)}
                          disabled={isScanning}
                          className="p-2 py-2.5 px-3 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-800 text-[10px] font-mono font-bold rounded-lg border border-emerald-500/30 flex items-center gap-1 cursor-pointer transition disabled:opacity-50 uppercase tracking-wider"
                          title="IA: Remover fundo e aplicar estúdio virtual"
                        >
                          <Image className="w-3 h-3 text-emerald-700 animate-pulse" />
                          Remover Fundo IA
                        </button>

                        <button 
                          onClick={() => handleOpenEdit(p)}
                          className="p-2 rounded bg-zinc-100 border border-zinc-200 text-zinc-650 hover:text-zinc-900 hover:bg-zinc-200 transition cursor-pointer"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>

                        <button 
                          onClick={() => handleDeleteProduct(p.id)}
                          className="p-2 rounded bg-zinc-100 border border-zinc-200 text-zinc-450 hover:text-red-650 hover:bg-red-50 transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'config' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-zinc-150 pb-3 font-sans">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-900">Configurações Base de E-commerce</h3>
              </div>

              <form onSubmit={handleUpdateStoreConfig} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-zinc-500 mb-1.5 font-bold">Nome Fantasia do Negócio</label>
                    <input 
                      type="text" 
                      value={cfgName} 
                      onChange={(e) => setCfgName(e.target.value)}
                      className="w-full bg-zinc-50/50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 outline-none focus:border-[#C5A059] focus:bg-white transition" 
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-zinc-500 mb-1.5 font-bold">Slogan ou Chamativa Rápidas</label>
                    <input 
                      type="text" 
                      value={cfgTagline} 
                      onChange={(e) => setCfgTagline(e.target.value)}
                      placeholder="Ex: Do Huambo directamente para sua mesa"
                      className="w-full bg-zinc-50/50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 outline-none focus:border-[#C5A059] focus:bg-white transition placeholder-zinc-350" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-zinc-500 mb-1.5 font-bold">Descrição Comercial Completa</label>
                  <textarea 
                    value={cfgDesc} 
                    onChange={(e) => setCfgDesc(e.target.value)}
                    rows={3} 
                    className="w-full bg-zinc-50/50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 outline-none focus:border-[#C5A059] focus:bg-white transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-zinc-500 mb-1.5 font-bold">Estampa Emoji (Logo)</label>
                    <input 
                      type="text" 
                      value={cfgLogo} 
                      onChange={(e) => setCfgLogo(e.target.value)}
                      className="w-full bg-zinc-50/50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 outline-none focus:border-[#C5A059] focus:bg-white transition" 
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-zinc-500 mb-1.5 font-bold">Contacto Registado WhatsApp</label>
                    <input 
                      type="text" 
                      value={cfgPhone} 
                      onChange={(e) => setCfgPhone(e.target.value)}
                      className="w-full bg-zinc-50/50 border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 outline-none focus:border-[#C5A059] focus:bg-white transition" 
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-zinc-500 mb-1.5 font-bold">Domínio Customizado .AO</label>
                    <input 
                      type="text" 
                      value={cfgDomain} 
                      onChange={(e) => setCfgDomain(e.target.value)}
                      disabled={!store.isPremium}
                      placeholder={store.isPremium ? "Exemplo: www.luzverde.ao" : "🔒 Libere no Plano Premium"}
                      className={`w-full bg-zinc-50/50 border rounded-lg p-2.5 text-xs text-zinc-900 outline-none transition ${
                        store.isPremium ? 'border-[#C5A059]/30 focus:border-[#C5A059]' : 'border-zinc-200 opacity-45 bg-zinc-100 cursor-not-allowed'
                      }`} 
                    />
                  </div>
                </div>

                {/* Custom Store Banner Uploader Section */}
                <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl space-y-3.5">
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-zinc-900 font-bold">
                    Imagem de Banner Principal da Loja Virtual
                  </label>
                  <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                    <div className="flex-1 w-full space-y-2">
                      <p className="text-[10.5px] text-zinc-650 leading-relaxed">
                        Este banner será a imagem de fundo principal no cabeçalho da sua loja virtual pública. Pode enviar uma foto do seu dispositivo ou colar um link direto de terceiros.
                      </p>
                      <input 
                        type="text" 
                        value={cfgBanner} 
                        onChange={(e) => setCfgBanner(e.target.value)}
                        placeholder="Link da imagem (Unsplash) ou faça upload do seu computador..."
                        className="w-full bg-white border border-zinc-200 rounded-lg p-2.5 text-xs text-zinc-900 outline-none focus:border-[#C5A059] focus:bg-white transition placeholder-zinc-350" 
                      />
                      <div className="flex flex-wrap gap-2">
                        <label className="flex-1 min-w-[130px] flex items-center justify-center gap-1.5 bg-zinc-100 hover:bg-zinc-200 text-[10px] text-zinc-800 py-2 px-3 rounded-lg border border-zinc-250 cursor-pointer transition uppercase tracking-wider font-mono font-bold">
                          <UploadCloud className="w-3.5 h-3.5 text-zinc-500" />
                          <span>Carregamento Local</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handleBannerUpload} 
                            className="hidden" 
                          />
                        </label>

                        <button
                          type="button"
                          onClick={handleGenerateBanner}
                          disabled={isGeneratingBanner || !cfgName.trim()}
                          className="flex-1 min-w-[130px] flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#FFD700] to-[#C5A059] text-black hover:opacity-95 text-[10px] py-1.5 px-3 rounded-lg cursor-pointer transition uppercase tracking-wider font-black disabled:opacity-35 disabled:cursor-not-allowed"
                        >
                          {isGeneratingBanner ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              <span>IA Criando...</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>Criar por IA</span>
                            </>
                          )}
                        </button>

                        {cfgBanner && (
                          <button
                            type="button"
                            onClick={() => setCfgBanner('')}
                            className="flex-1 min-w-[130px] bg-red-500/10 hover:bg-red-500/20 text-red-500 hover:text-red-650 text-[10px] py-2 px-3 rounded-lg border border-red-500/10 transition uppercase tracking-wider font-mono font-bold cursor-pointer"
                          >
                            Remover Imagem
                          </button>
                        )}
                      </div>
                    </div>
                    {cfgBanner && (
                      <div className="w-full md:w-52 h-28 rounded-lg overflow-hidden border border-zinc-200 relative group bg-zinc-100 flex-shrink-0">
                        <img 
                          src={cfgBanner} 
                          alt="Pré-visualização do Banner" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover brightness-90 transition-transform group-hover:scale-105 duration-500" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-2 session">
                          <span className="text-[8px] uppercase tracking-wider font-mono text-white/90">Pré-visualização do Banner</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-150">
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-[#FFD700] to-[#C5A059] hover:scale-[1.02] text-black text-xs font-black p-3 px-8 rounded-full cursor-pointer transition shadow-xl uppercase tracking-wider"
                  >
                    Salvar Alterações
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'upgrade' && (
            <div className="space-y-6">
              <PremiumBanner 
                onUpgradeSuccess={handleSetPremiumFromSimulator} 
                isAlreadyPremium={store.isPremium} 
              />
            </div>
          )}

        </div>

      </div>

      {/* Add / Edit product modal overlay */}
      <AnimatePresence>
        {showAddProductModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-md bg-white border border-zinc-200 rounded-2xl p-6 text-zinc-800 shadow-2xl font-sans relative"
            >
              <div className="flex justify-between items-center border-b border-zinc-150 pb-3 mb-4">
                <h4 className="text-sm font-bold text-zinc-900 flex items-center gap-1.5">
                  <Tag className="w-4 h-4 text-amber-700" />
                  {editingProduct ? 'Editar Produto' : 'Cadastrar Novo Item'}
                </h4>
                <button
                  onClick={() => setShowAddProductModal(false)}
                  className="text-xs text-zinc-650 hover:text-zinc-900 bg-zinc-100 hover:bg-zinc-200 px-3 py-1.5 rounded-full transition uppercase cursor-pointer"
                >
                  Fechar
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1.5 font-bold">Nome do Artigo comercial</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Moletom Samakaka Refletor, Perfume Barra..."
                    value={pFormName}
                    onChange={(e) => setPFormName(e.target.value)}
                    className="w-full bg-zinc-50/50 border border-zinc-200 focus:border-[#C5A059] rounded-lg p-2.5 text-xs text-zinc-900 outline-none focus:bg-white transition placeholder-zinc-350"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1.5 font-bold">Descrição</label>
                  <textarea
                    placeholder="Ex: algodão de alta qualidade, caimento ótimo..."
                    rows={2}
                    value={pFormDesc}
                    onChange={(e) => setPFormDesc(e.target.value)}
                    className="w-full bg-zinc-50/50 border border-zinc-200 focus:border-[#C5A059] rounded-lg p-2.5 text-xs text-zinc-900 outline-none focus:bg-white transition placeholder-zinc-350"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1.5 font-bold">Preço Kwanza (Kz)</label>
                    <input
                      type="number"
                      required
                      value={pFormPrice}
                      onChange={(e) => setPFormPrice(Number(e.target.value))}
                      className="w-full bg-zinc-50/50 border border-zinc-200 focus:border-[#C5A059] rounded-lg p-2.5 text-xs text-zinc-900 outline-none focus:bg-white transition"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1.5 font-bold">Categoria</label>
                    <input
                      type="text"
                      placeholder="Ex: Masculino, Fragrância"
                      value={pFormCat}
                      onChange={(e) => setPFormCat(e.target.value)}
                      className="w-full bg-zinc-50/50 border border-zinc-200 focus:border-[#C5A059] rounded-lg p-2.5 text-xs text-zinc-900 outline-none focus:bg-white transition placeholder-zinc-350"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1.5 font-bold">Imagem do Artigo (Upload ou Criado por IA)</label>
                  <div className="flex gap-3">
                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        placeholder="Link de Imagem (Unsplash) ou aguarde IA..."
                        value={pFormImg}
                        onChange={(e) => setPFormImg(e.target.value)}
                        className="w-full bg-zinc-50/50 border border-zinc-200 focus:border-[#C5A059] rounded-lg p-2.5 text-xs text-zinc-900 outline-none focus:bg-white transition placeholder-zinc-350"
                      />
                      <div className="flex gap-2">
                        {/* Custom upload button */}
                        <label className="flex-1 flex items-center justify-center gap-1.5 bg-zinc-100 hover:bg-zinc-200 text-[10px] text-zinc-800 py-2 px-3 rounded-lg border border-zinc-250 cursor-pointer transition uppercase tracking-wider font-mono font-bold">
                          <UploadCloud className="w-3.5 h-3.5 text-zinc-500" />
                          <span>Carregar</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFormUploadImage}
                            className="hidden"
                          />
                        </label>

                        {/* IA Draw button */}
                        <button
                          type="button"
                          onClick={handleFormGenerateImage}
                          disabled={isGeneratingPFormImg || !pFormName.trim()}
                          className="flex-1 flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#FFD700] to-[#C5A059] text-black hover:opacity-95 text-[10px] py-1.5 px-3 rounded-lg cursor-pointer transition uppercase tracking-wider font-black disabled:opacity-35 disabled:cursor-not-allowed"
                        >
                          {isGeneratingPFormImg ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              <span>Pintando...</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>IA Criar</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Tiny thumbnail frame */}
                    {pFormImg && (
                      <div className="w-[75px] h-[75px] rounded-xl border border-zinc-200 overflow-hidden relative group/frame bg-zinc-100 flex-shrink-0">
                        <img 
                          src={pFormImg} 
                          alt="Preview" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => setPFormImg("")}
                          className="absolute inset-0 bg-black/75 opacity-0 group-hover/frame:opacity-100 flex items-center justify-center transition text-[9px] uppercase tracking-wider font-mono font-bold text-red-500 cursor-pointer"
                        >
                          Limpar
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Promo config */}
                <div className="space-y-2 pt-2 border-t border-zinc-150">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="p_promo_cb"
                      checked={pFormPromo}
                      onChange={(e) => setPFormPromo(e.target.checked)}
                      className="rounded accent-[#C5A059]"
                    />
                    <label htmlFor="p_promo_cb" className="text-[11px] text-zinc-700 font-bold select-none cursor-pointer">Activar Preço Promocional (Desconto)</label>
                  </div>

                  {pFormPromo && (
                    <div>
                      <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1.5 font-bold">Preço Com Desconto (Kz)</label>
                      <input
                        type="number"
                        value={pFormPromoPrice}
                        onChange={(e) => setPFormPromoPrice(Number(e.target.value))}
                        className="w-full bg-zinc-50/55 border border-zinc-200 focus:border-[#C5A059] rounded-lg p-2.5 text-xs text-zinc-900 outline-none focus:bg-white transition"
                      />
                    </div>
                  )}
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#FFD700] to-[#C5A059] hover:scale-[1.01] text-black text-xs font-black py-3 rounded-full cursor-pointer transition uppercase tracking-wider"
                  >
                    {editingProduct ? 'Salvar Edições' : 'Criar Artigo e Publicar'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="border-t border-zinc-200 bg-zinc-55 py-6 text-center text-[10px] text-zinc-400 tracking-widest font-mono uppercase">
        &copy; 2026 Shop KZ Angola • Todos os direitos reservados.
      </footer>

    </div>
  );
}
