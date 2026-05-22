import React from 'react';
import { Store, StoreTheme } from '../types';
import { DEMO_STORES } from '../data/templates';
import { 
  Sparkles, Play, Globe, ShoppingBag, Phone, ArrowUpRight, CheckCircle2, 
  Cpu, Image, ShieldCheck, DollarSign, Layout, ChevronRight, MessageSquare 
} from 'lucide-react';
import { motion } from 'motion/react';

interface SaasLandingProps {
  onCreateStoreClick: () => void;
  onSelectDemoStore: (store: Store) => void;
}

export default function SaasLanding({ onCreateStoreClick, onSelectDemoStore }: SaasLandingProps) {
  
  const testimonials = [
    {
      name: 'Samara Diogo',
      role: 'Fundadora da Samara Couture (Luanda)',
      avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=150&q=80',
      text: 'O Shop KZ salvou a minha confecção. Criei o catálogo de Samakakas em menos de 1 minuto e ontem mesmo fechei 4 vendas directas pelo WhatsApp sem qualquer burocracia.',
      stats: 'Aumento de 240% nas vendas'
    },
    {
      name: 'Dionísio Santos',
      role: 'Artesão de Fragrâncias (Benguela)',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      text: 'Mudar a moeda para Kwanza (Kz) e ter o botão automático de compra mudou tudo. Os clientes chegam à conversa de WhatsApp já decididos e com o preço final somado.',
      stats: 'Tempo de checkout de 30 segundos'
    }
  ];

  const coreBenefits = [
    {
      icon: Cpu,
      title: 'IA Inteligente Integrada',
      desc: 'Escreva de forma simples e a nossa Inteligência Artificial criará slogans impecáveis em português e completará as fichas técnicas de cada artigo comercial.'
    },
    {
      icon: MessageSquare,
      title: 'Vender Sem Segredo No WhatsApp',
      desc: 'O checkout envia compras consolidadas directamente para o número do vendedor. É a familiaridade do canal preferido de Angola somado à estrutura de uma multinacional.'
    },
    {
      icon: DollarSign,
      title: 'Preços Nacionais Kwanza (Kz)',
      desc: 'Esqueça conversões em dólares ou euros. Todos os preços são adaptados com clareza para o empresário angolano e aceites via Multicaixa ou IBAN directamente.'
    },
    {
      icon: Image,
      title: 'IA Estúdio e Remoção de Fundos',
      desc: 'Arraste uma foto casual do seu produto e a IA removerá o fundo ruidoso de forma instantânea, aplicando iluminação de estúdio luxuoso no catálogo.'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col justify-between overflow-hidden selection:bg-[#C5A059]/30 selection:text-black relative">
      
      {/* Immersive subtle warm highlights */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-150px] right-[-100px] w-[500px] h-[500px] bg-[#FFD700]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Hero Header */}
      <header className="h-20 px-4 sm:px-10 flex items-center justify-between border-b border-zinc-100 relative z-10 bg-white/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#FFD700] to-[#C5A059] rounded-lg flex items-center justify-center">
              <span className="text-black font-bold text-xs italic">KZ</span>
            </div>
            <span className="text-xl font-bold tracking-tight uppercase text-zinc-900">Shop <span className="text-[#C5A059]">KZ</span></span>
          </div>

          <div className="hidden sm:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-zinc-500">
            <a href="#funcionalidades" className="hover:text-[#C5A059] transition">Recursos</a>
            <a href="#modelos" className="hover:text-[#C5A059] transition">Modelos</a>
            <a href="#testemunhos" className="hover:text-[#C5A059] transition text-zinc-950 font-bold">Sucesso</a>
          </div>

          <div>
            <button
              onClick={onCreateStoreClick}
              className="px-6 py-2 bg-zinc-900 text-white text-xs font-bold uppercase rounded-full hover:bg-[#C5A059] hover:text-black transition-colors cursor-pointer"
            >
              Criar Loja Grátis
            </button>
          </div>
        </div>
      </header>

      {/* Main Showcase Section */}
      <main className="relative z-10 flex-1">
        
        {/* Dynamic Big Pitch Hero */}
        <section className="max-w-7xl mx-auto px-4 pt-16 pb-20 text-center space-y-8">
          
          <div className="mb-4 px-3 py-1 bg-[#C5A059]/10 border border-[#C5A059]/25 rounded-full inline-flex items-center gap-2 w-max">
            <div className="w-2 h-2 bg-[#C5A059] rounded-full animate-pulse"></div>
            <span className="text-[10px] text-[#C5A059] font-bold uppercase tracking-widest font-mono">
              O Futuro do E-commerce em Angola
            </span>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            <h2 className="text-5xl sm:text-7xl font-sans font-light leading-[1.05] mb-6 tracking-tight text-zinc-900">
              Sua loja online em <br/>
              <span className="font-black text-[#C5A059] italic">menos de 60s.</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 max-w-xl mx-auto font-normal leading-relaxed">
              Criamos automaticamente o seu catálogo, logo e banner usando IA. Venda no WhatsApp com 1 clique. Feito para o orgulho do empreendedor angolano.
            </p>
          </div>

          {/* Interactive Hero Toggles Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onCreateStoreClick}
              className="px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#C5A059] text-black font-black uppercase tracking-widest rounded-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 shadow-[0_8px_30px_rgba(197,160,89,0.2)] cursor-pointer"
            >
              <Sparkles className="w-4 h-4" /> Criar Loja Virtual Agora
            </button>

            <button
              onClick={() => onSelectDemoStore(DEMO_STORES['afro-luxury'])}
              className="p-4 px-6 bg-zinc-50 hover:bg-zinc-100 text-zinc-800 text-xs sm:text-sm font-extrabold border border-zinc-200 rounded-xl transition duration-300 flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 text-[#C5A059] fill-[#C5A059]" /> Ver Demonstração 👑
            </button>
          </div>


          {/* Floating UI Mock */}
          <div className="relative pt-10 max-w-4xl mx-auto">
            <div className="absolute top-0 left-0 w-80 h-80 bg-[#C5A059]/5 rounded-full blur-[100px] pointer-events-none" />
            
            {/* Elegant light browser box */}
            <div className="bg-white border border-zinc-200 rounded-2xl p-4 sm:p-6 shadow-[0_15px_40px_rgba(0,0,0,0.06)] relative overflow-hidden">
              <div className="flex items-center gap-1.5 mb-4 border-b border-zinc-100 pb-3">
                <span className="w-3 h-3 rounded-full bg-red-400 block" />
                <span className="w-3 h-3 rounded-full bg-yellow-400 block" />
                <span className="w-3 h-3 rounded-full bg-green-400 block" />
                <span className="text-[10px] text-zinc-400 font-mono ml-2">luanda-fashion.shopkz.com</span>
              </div>

              {/* Grid content inside browser mock */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-left">
                
                {/* Visual Storefront Card Preview left */}
                <div className="md:col-span-7 bg-zinc-55 bg-zinc-50 rounded-xl p-4 border border-zinc-200/70 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] px-2.5 py-0.5 bg-[#C5A059]/10 text-[#C5A059] rounded-full font-mono uppercase font-bold">Coleção Afro Luxury</span>
                    <span className="text-xs text-amber-600 font-mono font-bold">85.000 Kz</span>
                  </div>
                  
                  <div className="aspect-[16/9] rounded-lg overflow-hidden relative">
                    <img src="https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=600&q=80" alt="Samakaka design template" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-3 left-3">
                      <h4 className="text-sm font-bold text-white">Blazer Imperial Samakaka</h4>
                      <p className="text-[9px] text-[#C5A059] font-bold">Designer Kilandu Santos</p>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-zinc-500">Disponibilidade: Imediata</span>
                    <button className="px-3 py-1.5 bg-[#25D366] hover:bg-[#20ba59] text-white text-[10px] font-bold rounded-lg flex items-center gap-1 transition">
                      <Phone className="w-3 h-3 fill-white" /> Encomendar via WhatsApp
                    </button>
                  </div>
                </div>

                {/* Info Card right */}
                <div className="md:col-span-5 flex flex-col justify-between space-y-4 md:space-y-0 relative">
                  <div className="space-y-3">
                    <div className="w-8 h-8 bg-[#C5A059]/10 rounded-xl flex items-center justify-center text-xs text-[#C5A059] border border-[#C5A059]/20">💎</div>
                    <h4 className="text-sm font-bold text-zinc-950">Pronto-a-Vestir Exclusivo</h4>
                    <p className="text-xs text-zinc-650 leading-relaxed">
                      A nossa IA elabora automaticamente o catálogo de produtos, descrições persuasivas no dialeto local e remove os fundos das fotos para colocar as suas peças numa vitrine de puro luxo.
                    </p>
                  </div>

                  <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-150 space-y-1.5">
                    <span className="text-[9px] font-mono text-zinc-400 uppercase font-bold tracking-wider">Estado do Servidor</span>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-500 block animate-pulse" />
                      <span className="text-xs text-green-600 font-bold">Servidor Luanda Direct Online</span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </section>

        {/* Benefits Specifications Section */}
        <section id="funcionalidades" className="max-w-7xl mx-auto px-4 py-20 border-t border-zinc-150 space-y-12">
          
          <div className="text-center space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#C5A059] font-extrabold pb-1">Diferenciais Shop KZ</h3>
            <h2 className="text-2xl sm:text-4xl font-light text-zinc-900">Tudo Que O Seu Negócio Virtual Precisa</h2>
            <p className="text-xs sm:text-sm text-zinc-500 max-w-xl mx-auto">Pesado e estruturado especificamente para a realidade comercial de Luanda e de toda a banda angolana.</p>
          </div>

          {/* Grid benefits specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {coreBenefits.map((item, i) => {
              const IconComp = item.icon;
              return (
                <div key={i} className="p-5 rounded-2xl border border-zinc-200 bg-zinc-50/50 hover:bg-zinc-50 hover:border-[#C5A059]/40 transition-all duration-300 flex flex-col justify-between min-h-[180px]">
                  <div className="w-10 h-10 rounded-xl bg-[#C5A059]/10 flex items-center justify-center text-[#C5A059] border border-[#C5A059]/20 mb-4">
                    <IconComp className="w-5 h-5 text-[#C5A059]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900 mb-2">{item.title}</h4>
                    <p className="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </section>

        {/* Templates Visual Showcase Carousel */}
        <section id="modelos" className="bg-zinc-50/40 border-y border-zinc-150 py-20 space-y-12">
          <div className="max-w-7xl mx-auto px-4 text-center space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#C5A059] font-bold">Galeria de Estilos</h3>
            <h2 className="text-2xl sm:text-4xl font-light text-zinc-900">Escolha um Tema Inteligente IA</h2>
            <p className="text-xs sm:text-sm text-zinc-500">Modelos luxuosos integrados, refinados de antemão pela nossa equipa de Design e Tecnologia em Angola.</p>
          </div>

          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { id: 'afro-luxury', label: '👑 Afro Luxury', desc: 'Samakakas requintados e tecidos nobres', themeCode: 'afroluxury' },
              { id: 'perfumes', label: '✨ Perfumes', desc: 'Essências e aromas importados premium', themeCode: 'perfumes' },
              { id: 'streetwear', label: '🛹 Streetwear', desc: 'Moda urbana para os jovens da Banda', themeCode: 'streetwear' },
              { id: 'eletronicos', label: '🔵 Eletrónicos', desc: 'Gama tecnológica de ponta em Kz', themeCode: 'eletronicos' },
              { id: 'cosmeticos', label: '🌸 Cosméticos', desc: 'Beleza e skincare de alta conversão', themeCode: 'cosmeticos' }
            ].map((themeItem) => (
              <button
                key={themeItem.id}
                onClick={() => {
                  const correlatedStore = DEMO_STORES[themeItem.themeCode as any] || DEMO_STORES['afro-luxury'];
                  onSelectDemoStore(correlatedStore);
                }}
                className="p-4 rounded-xl border border-zinc-200 bg-white text-left hover:border-[#C5A059]/60 hover:shadow-md transition-all duration-300 group cursor-pointer"
              >
                <div className="font-bold text-xs sm:text-sm text-zinc-900 flex items-center justify-between group-hover:text-[#C5A059]">
                  <span>{themeItem.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition text-[#C5A059]" />
                </div>
                <p className="text-[10px] text-zinc-500 leading-relaxed mt-2">{themeItem.desc}</p>
                <span className="text-[9px] font-mono text-[#C5A059] block mt-4 uppercase font-bold">Ver Demonstração ⚡</span>
              </button>
            ))}
          </div>
        </section>

        {/* Testimonials section */}
        <section id="testemunhos" className="max-w-7xl mx-auto px-4 py-20 space-y-12">
          
          <div className="text-center space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#C5A059] font-bold">Orgulho Nacional</h3>
            <h2 className="text-2xl sm:text-4xl font-light text-zinc-900">Adorados Por Empreendedores Em Luanda</h2>
            <p className="text-xs sm:text-sm text-zinc-500">Descubra as histórias de quem tirou o seu negócio das redes sociais e multiplicou as conversões.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
            {testimonials.map((t, i) => (
              <div key={i} className="p-6 rounded-2xl border border-zinc-200 bg-zinc-50/20 space-y-4 flex flex-col justify-between hover:border-zinc-300 transition-colors">
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed italic">
                  "{t.text}"
                </p>
                
                <div className="flex items-center gap-4 pt-4 border-t border-zinc-100">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover bg-neutral-150 border border-zinc-200" referrerPolicy="no-referrer" />
                  <div>
                    <h5 className="text-xs font-bold text-zinc-900">{t.name}</h5>
                    <p className="text-[10px] text-[#C5A059] font-mono">{t.role}</p>
                    <span className="text-[10px] text-zinc-950 font-mono font-bold mt-1 block">{t.stats}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </section>

      </main>

      {/* Platform Footer */}
      <footer className="border-t border-zinc-150 bg-white py-12 text-center text-xs text-zinc-5050 relative z-10">
        <div className="max-w-6xl mx-auto px-4 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#FFD700] to-[#C5A059] text-black font-black text-xs flex items-center justify-center rounded">KZ</div>
              <span className="font-extrabold text-zinc-900 text-sm uppercase tracking-wider">Shop KZ Angola</span>
            </div>
            
            <p className="text-[10px] text-[#C5A059] font-mono font-bold">
              ⚡ PARCEIROS CERTIFICADOS DO WHATSAPP BUSINESS EM ANGOLA
            </p>
          </div>

          <p className="text-[10px] text-zinc-550 leading-relaxed">
            Plataforma Shop KZ é de propriedade privada de capitais angolanos. O WhatsApp é uma marca registada da Meta Platforms, Inc. As estimativas de conversões baseiam-se em testes de aceitação controlados em Luanda e Benguela.
          </p>
          
          <div className="pt-4 border-t border-zinc-100 flex flex-col sm:flex-row justify-between gap-4 text-[10px] text-zinc-400">
            <span>&copy; 2026 Shop KZ. Todos os direitos reservados de Cabinda ao Cunene.</span>
            <div className="space-x-4">
              <a href="#funcionalidades" className="hover:text-zinc-600 transition">Termos</a>
              <a href="#modelos" className="hover:text-zinc-600 transition">Privacidade</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
