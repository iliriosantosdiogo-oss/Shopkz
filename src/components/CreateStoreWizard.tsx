import React, { useState, useEffect } from 'react';
import { Store, StoreTheme } from '../types';
import { THEME_PRESETS } from '../data/templates';
import { 
  Sparkles, Phone, Store as StoreIcon, ChevronRight, ChevronLeft, 
  Loader2, Cpu, UploadCloud, Plus, Camera, Check, X, Palette
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CreateStoreWizardProps {
  onStoreCreated: (store: Store) => void;
  onCancel: () => void;
}

export default function CreateStoreWizard({ onStoreCreated, onCancel }: CreateStoreWizardProps) {
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStepText, setLoadingStepText] = useState('');
  
  // Custom Form States
  const [ownerName, setOwnerName] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [storeName, setStoreName] = useState('');
  const [storeDescription, setStoreDescription] = useState('');
  const [bannerUrl, setBannerUrl] = useState('');
  const [isGeneratingBanner, setIsGeneratingBanner] = useState(false);
  
  const [businessType] = useState<'afroluxury'>('afroluxury'); // Default preset theme type
  const [colorScheme, setColorScheme] = useState<'gold' | 'neon' | 'pink' | 'amber'>('gold');

  // Structured Products State
  interface WizardProduct {
    name: string;
    description: string;
    price: number | '';
    imageUrl: string;
    category: string;
    isGenerating: boolean;
    isImproving: boolean;
  }

  // Starts with single blank clean slate for the user to create their own store without pre-filled samples
  const [wizardProducts, setWizardProducts] = useState<WizardProduct[]>([
    { 
      name: '', 
      description: '', 
      price: '', 
      imageUrl: '', 
      category: 'Geral', 
      isGenerating: false, 
      isImproving: false 
    }
  ]);

  const handleAddProduct = () => {
    setWizardProducts(prev => [
      ...prev,
      { 
        name: '', 
        description: '', 
        price: '', 
        imageUrl: '', 
        category: 'Geral', 
        isGenerating: false, 
        isImproving: false 
      }
    ]);
  };

  const handleRemoveProduct = (index: number) => {
    setWizardProducts(prev => prev.filter((_, i) => i !== index));
  };

  const updateProductField = (index: number, field: keyof WizardProduct, value: any) => {
    setWizardProducts(prev => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleProductUploadImage = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const base64 = uploadEvent.target?.result as string;
      updateProductField(index, 'imageUrl', base64);
    };
    reader.readAsDataURL(file);
  };

  // Generate Image with IA using Product details
  const handleProductGenerateImage = async (index: number) => {
    const p = wizardProducts[index];
    if (!p.name.trim()) return;

    updateProductField(index, 'isGenerating', true);
    try {
      const response = await fetch("/api/generate-product-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: p.name, category: p.description || 'Produto Geral' })
      });
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.imageUrl) {
          updateProductField(index, 'imageUrl', data.imageUrl);
        }
      }
    } catch (err) {
      console.error("Error generating product image:", err);
    } finally {
      updateProductField(index, 'isGenerating', false);
    }
  };

  // Rewrite / Improve description using AI
  const handleProductImproveDescription = async (index: number) => {
    const p = wizardProducts[index];
    if (!p.name.trim()) return;

    updateProductField(index, 'isImproving', true);
    try {
      const response = await fetch("/api/ai-improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: p.name,
          productDescription: p.description,
          currentPrice: p.price || 15000,
          category: 'Geral'
        })
      });
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.improved) {
          updateProductField(index, 'description', data.improved.description);
          if (data.improved.suggestedPrice && !p.price) {
            updateProductField(index, 'price', data.improved.suggestedPrice);
          }
        }
      }
    } catch (err) {
      console.error("Error improving product description:", err);
    } finally {
      updateProductField(index, 'isImproving', false);
    }
  };

  // Generate Store Banner using AI
  const handleGenerateBanner = async () => {
    if (!storeName.trim()) return;
    setIsGeneratingBanner(true);
    try {
      const response = await fetch("/api/generate-banner-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ storeName, storeDescription })
      });
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.bannerUrl) {
          setBannerUrl(data.bannerUrl);
        }
      }
    } catch (err) {
      console.error("Error generating banner:", err);
    } finally {
      setIsGeneratingBanner(false);
    }
  };

  // Pre-generate banner automatically when clicking next from step 1
  const handleStep1Submit = async () => {
    if (!storeName.trim()) return;
    if (!bannerUrl) {
      // Generate dynamically in the background to avoid blocking
      handleGenerateBanner();
    }
    setStep(2);
  };

  const simulateLoading = async () => {
    const messages = [
      '🔌 Ligando aos servidores integrados de Luanda...',
      '🛰️ Configurando conexão de vendas via WhatsApp...',
      '🎨 Consolidando a paleta de cores exclusiva...',
      '✨ Otimizando o banner personalizado gerado pela IA...',
      '🛒 Gerando catálogo público em Kwanzas de Angola...',
      '🎉 Vitrine pronta e configurada para faturar!'
    ];

    for (let i = 0; i < messages.length; i++) {
      setLoadingStepText(messages[i]);
      await new Promise((resolve) => setTimeout(resolve, i === messages.length - 1 ? 1200 : 700));
    }
  };

  const handleGenerate = async () => {
    if (!storeName.trim()) return;

    setIsLoading(true);
    const loadPromise = simulateLoading();
    
    let storeResult: Store | null = null;
    try {
      let cleanPhone = whatsappNumber.trim();
      if (cleanPhone && !cleanPhone.startsWith('+')) {
        if (cleanPhone.startsWith('9')) {
          cleanPhone = '+244' + cleanPhone;
        } else if (cleanPhone.startsWith('244')) {
          cleanPhone = '+' + cleanPhone;
        }
      }
      if (!cleanPhone) cleanPhone = '+244923000000';

      const validProducts = wizardProducts.filter(p => p.name.trim() !== '');

      const response = await fetch("/api/generate-store", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: storeName,
          type: 'afroluxury',
          whatsappNumber: cleanPhone,
          bannerUrl: bannerUrl,
          products: validProducts.map(p => ({
            name: p.name,
            description: p.description || `Artigo premium ${p.name}. Pronto a entregar em Luanda.`,
            price: Number(p.price) || 15000,
            imageUrl: p.imageUrl,
            category: p.category || 'Geral'
          })),
          colors: colorScheme === 'gold' 
            ? THEME_PRESETS.afroluxury 
            : colorScheme === 'neon' 
            ? THEME_PRESETS.eletronicos 
            : colorScheme === 'pink' 
            ? THEME_PRESETS.cosmeticos 
            : THEME_PRESETS.streetwear
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.store) {
          storeResult = data.store;
        }
      }
    } catch (e) {
      console.error("Failed to generate store with AI, using local fallback", e);
    }

    await loadPromise;

    if (!storeResult) {
      const selectedTheme = colorScheme === 'gold' 
        ? THEME_PRESETS.afroluxury 
        : colorScheme === 'neon' 
        ? THEME_PRESETS.eletronicos 
        : colorScheme === 'pink' 
        ? THEME_PRESETS.cosmeticos 
        : THEME_PRESETS.streetwear;

      const validProducts = wizardProducts.filter(p => p.name.trim() !== '');
      
      storeResult = {
        id: `store-${Date.now()}`,
        slug: storeName.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        name: storeName,
        description: storeDescription || `Bem-vindo à ${storeName}. Boutique premium administrada por ${ownerName || 'Proprietário'}. Envio rápido e pagamento no ato da entrega em toda Luanda.`,
        tagline: 'Excelência & Sofisticação em Angola',
        logoUrl: '✨',
        bannerUrl: bannerUrl || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
        theme: {
          ...selectedTheme,
          themeType: 'afroluxury'
        },
        whatsappNumber: whatsappNumber || '+244923000000',
        isPremium: false,
        createdAt: new Date().toISOString(),
        ownerId: 'active-owner',
        products: validProducts.length > 0 
          ? validProducts.map((p, i) => ({
              id: `p-fallback-${Date.now()}-${i}`,
              name: p.name,
              description: p.description || `${p.name} Premium de Alta Costura. Costurado na banda e entregue com carinho.`,
              price: Number(p.price) || (15000 + i * 5000),
              category: p.category || 'Geral',
              imageUrl: p.imageUrl || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
              isPromo: i === 0,
              promoPrice: i === 0 ? Math.floor((Number(p.price) || 15000) * 0.8) : undefined
            }))
          : [
              {
                id: 'p-fb-1',
                name: 'Artigo Bestseller Próprio',
                description: 'Preencha os dados do seu primeiro artigo ou crie com auxílio de IA no criador acima!',
                price: 25000,
                category: 'Geral',
                imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80',
                isPromo: false
              }
            ]
      };
    }

    setIsLoading(false);
    onStoreCreated(storeResult);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-zinc-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Brand Glows */}
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-[#C5A059] opacity-[0.08] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-150px] right-[-100px] w-[500px] h-[500px] bg-[#FFD700] opacity-[0.05] rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-2xl bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 relative z-10 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
        
        {/* Loading Overlay */}
        <AnimatePresence>
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white border border-zinc-200 rounded-2xl flex flex-col items-center justify-center p-6 z-50 text-center"
            >
              <Cpu className="w-16 h-16 text-[#C5A059] mb-6 animate-pulse" />
              <Loader2 className="w-12 h-12 text-[#C5A059] animate-spin mb-4" />
              
              <h3 className="text-xl font-bold tracking-tight text-zinc-900 mb-2">
                A IA Está a Gerar a Sua Loja...
              </h3>
              
              <div className="bg-zinc-50 border border-[#C5A059]/30 rounded-lg p-4 font-mono text-xs text-zinc-800 max-w-sm mx-auto h-24 flex items-center justify-center">
                {loadingStepText}
              </div>

              <div className="mt-8 text-xs text-zinc-500">
                A preparar a sua vitrine profissional e a otimizar o seu banner exclusivo gerado por IA. Isso levará menos de 10 segundos!
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header Section */}
        <div className="flex items-center justify-between mb-6 border-b border-zinc-150 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-[#FFD700] to-[#C5A059] flex items-center justify-center font-bold text-black text-sm italic">
              KZ
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900">Criador Oficial de Vitrines</h2>
              <p className="text-[10px] text-[#C5A059] font-mono uppercase tracking-wider font-bold">Passo {step} de 2</p>
            </div>
          </div>
          <button 
            type="button"
            onClick={onCancel}
            className="text-xs text-zinc-500 hover:text-zinc-950 hover:bg-zinc-100 px-3 py-1.5 rounded-full transition-all border border-zinc-200"
          >
            Sair
          </button>
        </div>

        {/* Form Steps */}
        <div className="min-h-[380px] max-h-[60vh] overflow-y-auto pr-1 space-y-6">
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-5"
            >
              <div className="bg-[#C5A059]/10 border border-[#C5A059]/20 rounded-xl p-4 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-0.5 animate-pulse" />
                <div className="text-xs text-zinc-700 space-y-1">
                  <p className="font-semibold text-zinc-900 font-sans">Bem-vindo à Sua Nova Vitrine Pública!</p>
                  <p className="leading-relaxed text-[11px]">
                    Insira as informações do seu negócio, descreva o seu ramo de atuação, e a nossa Inteligência Artificial criará um banner exclusivo idealizado especialmente para a sua marca.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5 font-bold">
                    O Seu Nome Completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Diogo Santos"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    className="w-full bg-zinc-50/55 border border-zinc-200 focus:border-[#C5A059] focus:bg-white text-xs text-zinc-900 rounded-xl py-2.5 px-3.5 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5 font-bold">
                    Contacto de WhatsApp
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                    <input
                      type="text"
                      required
                      placeholder="Ex: 923 000 000"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      className="w-full bg-zinc-50/55 border border-zinc-200 focus:border-[#C5A059] focus:bg-white text-xs text-zinc-900 rounded-xl py-2.5 pl-9 pr-3.5 outline-none transition"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5 font-bold">
                    Nome da Loja ou Vitrine
                  </label>
                  <div className="relative">
                    <StoreIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                    <input
                      type="text"
                      required
                      placeholder="Ex: Samakaka Chic, Vestuário Luanda..."
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      className="w-full bg-zinc-50/55 border border-zinc-200 focus:border-[#C5A059] focus:bg-white text-xs text-zinc-900 rounded-xl py-2.5 pl-9 pr-3.5 outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5 font-bold">
                    Descrição da Sua Loja (O que vende?)
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Descreva o seu ramo de atuação (Ex: Venda de vestidos Samakaka personalizados, alta joalharia e tecidos selecionados diretamente de Luanda com entregas rápidas...)"
                    value={storeDescription}
                    onChange={(e) => setStoreDescription(e.target.value)}
                    className="w-full bg-zinc-50/55 border border-zinc-200 focus:border-[#C5A059] focus:bg-white text-xs text-zinc-900 rounded-xl py-2.5 px-3.5 outline-none transition resize-none"
                  />
                </div>
              </div>

              {/* Vibração Visual scheme */}
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-2 font-bold flex items-center gap-1">
                  <Palette className="w-3.5 h-3.5 text-[#C5A059]" />
                  Escolha a Vibração Cromática da Vitrine
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setColorScheme('gold')}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      colorScheme === 'gold' 
                        ? 'border-[#C5A059] bg-[#C5A059]/15 text-[#C5A059]' 
                        : 'border-zinc-200 bg-zinc-50 hover:bg-zinc-100'
                    }`}
                  >
                    <div className="text-[11px] font-bold">Afro Gold</div>
                    <div className="text-[8px] text-zinc-500 font-mono">Tradicional</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setColorScheme('neon')}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      colorScheme === 'neon' 
                        ? 'border-sky-500 bg-sky-50 text-sky-700' 
                        : 'border-zinc-200 bg-zinc-50 hover:bg-zinc-100'
                    }`}
                  >
                    <div className="text-[11px] font-bold">Cyber Blue</div>
                    <div className="text-[8px] text-zinc-500 font-mono">Moderno</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setColorScheme('pink')}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      colorScheme === 'pink' 
                        ? 'border-pink-500 bg-pink-50 text-pink-700' 
                        : 'border-zinc-200 bg-zinc-50 hover:bg-zinc-100'
                    }`}
                  >
                    <div className="text-[11px] font-bold">Cosmo Pink</div>
                    <div className="text-[8px] text-zinc-500 font-mono">Beleza</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setColorScheme('amber')}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      colorScheme === 'amber' 
                        ? 'border-amber-500 bg-amber-50 text-amber-800' 
                        : 'border-zinc-200 bg-zinc-50 hover:bg-zinc-100'
                    }`}
                  >
                    <div className="text-[11px] font-bold">Marginal Amber</div>
                    <div className="text-[8px] text-zinc-500 font-mono">Quente</div>
                  </button>
                </div>
              </div>

              {/* Banner Generator Block */}
              <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl space-y-3">
                <label className="block text-[10px] uppercase font-mono tracking-wider text-[#C5A059] font-bold">
                  Imagem de Banner Principal da Loja (IA Gera para si)
                </label>
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <div className="flex-1 space-y-2">
                    <p className="text-[10.5px] text-zinc-650 leading-relaxed">
                      Deixe a nossa Inteligência Artificial ler o nome e a descrição da sua nova vitrine para pintar um banner irresistível e contemporâneo automaticamente.
                    </p>
                    <button
                      type="button"
                      onClick={handleGenerateBanner}
                      disabled={isGeneratingBanner || !storeName.trim()}
                      className="flex items-center gap-2 bg-gradient-to-r from-[#FFD700] to-[#C5A059] text-black hover:opacity-95 text-[10px] py-1.5 px-3.5 rounded-lg font-black uppercase tracking-wider transition disabled:opacity-35 disabled:cursor-not-allowed"
                    >
                      {isGeneratingBanner ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Pintando Banner Exclusivo...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Gerar Banner con Inteligência Artificial ✨</span>
                        </>
                      )}
                    </button>
                  </div>

                  {bannerUrl ? (
                    <div className="w-full sm:w-44 h-24 rounded-lg overflow-hidden border border-zinc-200 relative group/b bg-zinc-100 flex-shrink-0">
                      <img 
                        src={bannerUrl} 
                        alt="Banner da Loja" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition duration-300 group-hover/b:scale-105" 
                      />
                      <button
                        type="button"
                        onClick={() => setBannerUrl('')}
                        className="absolute inset-0 bg-black/80 opacity-0 group-hover/b:opacity-100 flex items-center justify-center transition text-[9px] uppercase tracking-wider font-mono font-bold text-red-500 cursor-pointer"
                      >
                        Limpar
                      </button>
                    </div>
                  ) : (
                    <div className="w-full sm:w-44 h-24 rounded-lg border border-dashed border-zinc-200 flex flex-col items-center justify-center text-center p-2 text-zinc-400 text-[9px] font-mono leading-tight flex-shrink-0 bg-zinc-50/50">
                      <Camera className="w-5 h-5 opacity-40 mb-1 text-zinc-400 animate-pulse" />
                      <span>Sem banner ativo</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="flex justify-between items-center bg-zinc-50 border border-zinc-200 rounded-xl p-3">
                <span className="text-[11px] text-[#C5A059] font-mono uppercase font-bold tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A059] animate-pulse" />
                  Cadastre Agora os Artigos da Loja
                </span>
                <span className="text-[9px] text-zinc-500">Sem modelos fictícios, monte a sua vitrina real!</span>
              </div>

              <div className="space-y-5">
                {wizardProducts.map((prod, index) => (
                  <div 
                    key={index} 
                    className="p-4 bg-white border border-zinc-200 rounded-xl relative group transition hover:shadow-md space-y-3"
                  >
                    {/* Remove product icon */}
                    {wizardProducts.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveProduct(index)}
                        className="absolute top-3 right-3 p-1 bg-zinc-50 border border-zinc-200 hover:border-red-500/30 hover:bg-red-50 rounded-lg text-zinc-500 hover:text-red-600 transition cursor-pointer"
                        title="Remover Artigo"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <div className="text-[10px] text-[#C5A059] font-mono font-bold uppercase tracking-wider">
                      Artigo #{index + 1}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {/* Name & price inputs */}
                      <div className="sm:col-span-2 space-y-2.5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[9px] font-mono uppercase text-zinc-500 mb-1 font-bold">
                              Nome do Artigo
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="Ex: Vestido Samakaka Azul"
                              value={prod.name}
                              onChange={(e) => updateProductField(index, 'name', e.target.value)}
                              className="w-full bg-zinc-50/55 border border-zinc-200 focus:border-[#C5A059] text-xs text-zinc-900 rounded-lg p-2 outline-none transition"
                            />
                          </div>

                          <div>
                            <label className="block text-[9px] font-mono uppercase text-zinc-500 mb-1 font-bold">
                              Preço (Kz)
                            </label>
                            <input
                              type="number"
                              required
                              placeholder="Ex: 25000"
                              value={prod.price}
                              onChange={(e) => updateProductField(index, 'price', e.target.value ? Number(e.target.value) : '')}
                              className="w-full bg-zinc-50/55 border border-zinc-200 focus:border-[#C5A059] text-xs text-zinc-900 rounded-lg p-2 outline-none transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[9px] font-mono uppercase text-zinc-500 mb-1 font-bold">
                            Descrição do Artigo
                          </label>
                          <textarea
                            rows={1.5}
                            placeholder="Descreva o artigo para os interessados no WhatsApp..."
                            value={prod.description}
                            onChange={(e) => updateProductField(index, 'description', e.target.value)}
                            className="w-full bg-zinc-50/55 border border-zinc-200 focus:border-[#C5A059] text-xs text-zinc-900 rounded-lg p-2 outline-none transition resize-none"
                          />
                        </div>

                        {/* Rewrite Description action */}
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleProductImproveDescription(index)}
                            disabled={prod.isImproving || !prod.name.trim()}
                            className="flex-1 flex items-center justify-center gap-1.5 bg-zinc-100 hover:bg-zinc-200 text-[10px] text-zinc-800 mr-auto py-1.5 px-3 rounded-lg border border-zinc-200 transition uppercase tracking-wider font-mono font-bold disabled:opacity-30 disabled:cursor-not-allowed"
                          >
                            {prod.isImproving ? (
                              <Loader2 className="w-3 h-3 animate-spin text-[#C5A059]" />
                            ) : (
                              <Sparkles className="w-3 h-3 text-[#C5A059]" />
                            )}
                            <span>Editar com IA (Otimizar Descrição) ✨</span>
                          </button>
                        </div>
                      </div>

                      {/* Image block */}
                      <div className="flex flex-col justify-between p-3 bg-zinc-50 border border-zinc-200 rounded-xl">
                        <label className="block text-[9px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5 font-bold text-center">
                          Foto da Peça
                        </label>
                        
                        {prod.isGenerating ? (
                           <div className="h-20 bg-zinc-100 rounded-lg border border-dashed border-[#C5A059]/30 flex flex-col items-center justify-center text-[9px] font-mono text-[#C5A059] p-1 text-center font-bold">
                             <Loader2 className="w-4 h-4 animate-spin text-[#C5A059] mb-1" />
                             <span>Pintando...</span>
                           </div>
                        ) : prod.imageUrl ? (
                           <div className="relative h-20 w-full group/itm rounded-lg overflow-hidden border border-zinc-200 bg-zinc-50">
                             <img 
                               src={prod.imageUrl} 
                               alt="Item Preview" 
                               referrerPolicy="no-referrer"
                               className="w-full h-full object-cover"
                             />
                             <button
                               type="button"
                               onClick={() => updateProductField(index, 'imageUrl', '')}
                               className="absolute inset-0 bg-black/75 opacity-0 group-hover/itm:opacity-100 flex items-center justify-center transition text-[9px] uppercase tracking-wider font-mono font-bold text-red-500 cursor-pointer"
                             >
                               Limpar
                             </button>
                           </div>
                        ) : (
                          <div className="space-y-1.5">
                            {/* Upload image */}
                            <label className="flex items-center justify-center gap-1 bg-zinc-100 hover:bg-zinc-200 text-[9.5px] text-zinc-800 py-1.5 px-2 rounded-lg cursor-pointer transition uppercase tracking-wider font-mono border border-zinc-250">
                              <UploadCloud className="w-3.5 h-3.5 text-zinc-500" />
                              <span>Carregar</span>
                              <input 
                                type="file" 
                                accept="image/*" 
                                onChange={(e) => handleProductUploadImage(index, e)} 
                                className="hidden" 
                              />
                            </label>

                            {/* IA Image builder */}
                            <button
                              type="button"
                              onClick={() => handleProductGenerateImage(index)}
                              disabled={!prod.name.trim()}
                              className="w-full flex items-center justify-center gap-1 bg-gradient-to-r from-[#FFD700] to-[#C5A059] hover:opacity-95 text-black py-1.5 px-2 rounded-lg font-black text-[9.5px] uppercase tracking-wider transition disabled:opacity-30 disabled:cursor-not-allowed"
                            >
                              <Sparkles className="w-3 h-3 flex-shrink-0" />
                              <span>IA Criar Foto</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add item call-to-action bar */}
              <div className="pt-2 flex justify-between items-center text-[10.5px]">
                <span className="text-zinc-500 font-mono">Fotos e dados opcionais. A IA auxilia as artes.</span>
                <button
                  type="button"
                  onClick={handleAddProduct}
                  className="flex items-center gap-1.5 text-zinc-900 hover:text-[#C5A059] transition font-black uppercase tracking-wider cursor-pointer font-sans"
                >
                  <Plus className="w-4 h-4 text-[#C5A059]" /> Adicionar outro artigo
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Action button bar */}
        <div className="flex items-center justify-between mt-6 border-t border-zinc-150 pt-4">
          <div>
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-950 px-3 py-2 rounded-lg transition cursor-pointer font-bold uppercase tracking-wider"
              >
                <ChevronLeft className="w-4 h-4" /> Voltar
              </button>
            ) : (
              <button
                type="button"
                onClick={onCancel}
                className="text-xs text-zinc-500 hover:text-zinc-950 font-bold uppercase tracking-wider cursor-pointer"
              >
                Cancelar
              </button>
            )}
          </div>

          <div>
            {step === 1 ? (
              <button
                type="button"
                onClick={handleStep1Submit}
                disabled={!storeName.trim() || !whatsappNumber.trim() || !ownerName.trim() || !storeDescription.trim()}
                className="flex items-center gap-1.5 bg-zinc-900 text-white hover:bg-[#C5A059] hover:text-black disabled:opacity-40 disabled:hover:scale-100 disabled:hover:bg-zinc-900 disabled:hover:text-white disabled:cursor-not-allowed text-xs font-bold px-5 py-2.5 rounded-full transition cursor-pointer uppercase tracking-wider"
              >
                Seguinte <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGenerate}
                className="flex items-center gap-2 bg-gradient-to-r from-[#FFD700] to-[#C5A059] text-black font-black text-xs px-6 py-3 rounded-xl transition shadow-[0_4px_20px_rgba(197,160,89,0.2)] hover:scale-[1.02] transform cursor-pointer uppercase tracking-widest"
              >
                <Sparkles className="w-4 h-4" /> Inaugurar Minha Vitrine com IA
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
