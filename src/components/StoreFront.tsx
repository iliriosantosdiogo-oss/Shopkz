import React, { useState } from 'react';
import { Store, Product } from '../types';
import { ShoppingBag, ArrowLeft, Phone, Share2, Search, Check, ShoppingCart, Trash2, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StoreFrontProps {
  store: Store;
  onBackToSaaS?: () => void;
  isPreview?: boolean;
}

export default function StoreFront({ store, onBackToSaaS, isPreview = false }: StoreFrontProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [cart, setCart] = useState<Array<{ product: Product; quantity: number }>>([]);
  const [showCartModal, setShowCartModal] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [showShareNotification, setShowShareNotification] = useState(false);

  // Formatting helper for Angola Kwanza
  const formatKz = (price: number) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " Kz";
  };

  const categories = ['Todos', ...Array.from(new Set(store.products.map(p => p.category)))];

  const filteredProducts = store.products.filter(p => {
    const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Calculate WhatsApp dynamic URL for single item checkout
  const getSingleItemWhatsAppUrl = (product: Product) => {
    const activePrice = product.isPromo && product.promoPrice ? product.promoPrice : product.price;
    const text = `Olá ${store.name}! Vi o produto "${product.name}" no vosso catálogo online do Shop KZ (${formatKz(activePrice)}) e gostaria de encomendar.\n\nPor favor, confirmem as formas de pagamento (Multicaixa/IBAN) e tempo de entrega para a minha zona!`;
    const encodedText = encodeURIComponent(text);
    return `https://wa.me/${store.whatsappNumber.replace(/[\s\+\-]/g, '')}?text=${encodedText}`;
  };

  // Calculate WhatsApp aggregate shopping cart checkout
  const getCartWhatsAppUrl = () => {
    let orderLines = `Olá ${store.name}! Gostaria de fechar a seguinte encomenda efectuada no vosso catálogo online Shop KZ:\n\n`;
    let grandTotal = 0;

    cart.forEach(item => {
      const activePrice = item.product.isPromo && item.product.promoPrice ? item.product.promoPrice : item.product.price;
      const subtotal = activePrice * item.quantity;
      grandTotal += subtotal;
      orderLines += `• ${item.product.name} (Qtd: ${item.quantity}) — *${formatKz(activePrice)}* un.\n`;
    });

    orderLines += `\n*Valor Total Estimado: ${formatKz(grandTotal)}*\n\nPor favor, enviem os dados bancários/IBAN e digam-me as opções de entrega/moto-boy. Muito obrigado!`;
    const encodedText = encodeURIComponent(orderLines);
    return `https://wa.me/${store.whatsappNumber.replace(/[\s\+\-]/g, '')}?text=${encodedText}`;
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });

    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1500);
  };

  const updateQty = (productId: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const cartTotalQty = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotalPrice = cart.reduce((acc, item) => {
    const activePrice = item.product.isPromo && item.product.promoPrice ? item.product.promoPrice : item.product.price;
    return acc + (activePrice * item.quantity);
  }, 0);

  const handleShareStore = () => {
    const storeUrl = `https://shopkz.ao/${store.slug}`;
    navigator.clipboard.writeText(`Olá! Visite o nosso catálogo virtual e envie as suas encomendas pelo WhatsApp: ${storeUrl}`);
    setShowShareNotification(true);
    setTimeout(() => setShowShareNotification(false), 2500);
  };

  // Inline theme generation style matching
  const cardBgColor = store.theme.glassmorphism ? 'bg-slate-900/40 backdrop-blur-xl border border-slate-850' : 'bg-[#121623] border border-slate-800';
  const customFont = store.theme.fontFamily === 'font-mono' ? 'font-mono' : 'font-sans';

  return (
    <div 
      className={`min-h-screen text-slate-100 ${customFont} transition-all duration-300`}
      style={{
        backgroundColor: store.theme.backgroundColor || '#0B0F19',
        color: store.theme.textColor || '#F9FAFB'
      }}
    >
      
      {/* Dynamic Preview Ribbons */}
      {isPreview && (
        <div className="bg-yellow-500 text-black text-[11px] font-bold text-center py-1.5 px-4 sticky top-0 z-40 flex items-center justify-center gap-2 font-mono">
          <Sparkles className="w-3.5 h-3.5 fill-black" />
          <span>Modo Visualização Pública: Isto é o que os seus clientes em Angola verão!</span>
        </div>
      )}

      {/* Sharing notification toast */}
      <AnimatePresence>
        {showShareNotification && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-12 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg z-50 flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" /> Link da loja copiado! Partilhe no WhatsApp
          </motion.div>
        )}
      </AnimatePresence>

      {/* Public Store Header */}
      <header className="border-b border-slate-800/80 bg-black/40 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {onBackToSaaS && (
              <button
                onClick={onBackToSaaS}
                className="p-1 px-2.5 rounded-lg border border-slate-800 bg-slate-900/60 hover:bg-slate-800 text-xs text-slate-300 transition-all flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Voltar
              </button>
            )}
            <div className="w-10 h-10 rounded-full bg-slate-900 border border-yellow-500/20 flex items-center justify-center text-xl shadow shadow-amber-500/10">
              {store.logoUrl || '🛍️'}
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-1">
                {store.name}
                {store.isPremium && <span className="text-[9px] bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-extrabold px-1.5 py-0.5 rounded ml-1 uppercase">PRO</span>}
              </h1>
              <p className="text-[10px] text-slate-400 truncate max-w-[160px] sm:max-w-xs">{store.tagline || 'Catálogo Virtual WhatsApp'}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShareStore}
              className="p-2 rounded-full hover:bg-slate-800/80 border border-slate-800/80 bg-slate-900/10 text-slate-300 transition relative group"
              title="Partilhar Loja no WhatsApp"
            >
              <Share2 className="w-4 h-4" />
            </button>
            
            {/* Cart Trigger Button */}
            <button
              onClick={() => setShowCartModal(true)}
              className="relative p-2.5 rounded-full bg-green-500 hover:bg-green-600 border border-green-600 text-white transition cursor-pointer flex items-center justify-center"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartTotalQty > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white font-black text-[9px] h-5 w-5 rounded-full flex items-center justify-center border-2 border-slate-950 animate-bounce">
                  {cartTotalQty}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Styled Banner Graphic HERO */}
      <section className="relative h-48 sm:h-64 overflow-hidden w-full">
        {/* Banner Picture background */}
        <div className="absolute inset-0">
          <img 
            src={store.bannerUrl || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'} 
            alt={store.name} 
            className="w-full h-full object-cover brightness-[0.4]" 
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />
        </div>

        {/* Banner Inner content overlay */}
        <div className="absolute inset-0 max-w-6xl mx-auto px-4 flex flex-col justify-end pb-6 sm:pb-8 relative z-10">
          <div className="max-w-2xl">
            <span className="text-[10px] text-yellow-500 font-mono tracking-wider font-extrabold uppercase bg-yellow-950/40 px-2 py-0.5 rounded border border-yellow-500/20">
              {store.theme.themeType.toUpperCase()}
            </span>
            <h2 className="text-xl sm:text-3xl font-black tracking-tight text-white mt-2 leading-none">
              {store.tagline || 'O Melhor Custo-Benefício em Angola'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 line-clamp-2">
              {store.description}
            </p>
          </div>
        </div>
      </section>

      {/* Catalog Grid Area */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        
        {/* Search & Categories Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Quick Search */}
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Procura o seu produto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900/60 border border-slate-800 rounded-xl py-2 pl-9 pr-4 text-xs outline-none focus:border-yellow-500/40 transition"
            />
          </div>

          {/* Categories Horizontal Scroller */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`py-1.5 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-yellow-500 text-black shadow-md shadow-yellow-950/20'
                    : 'bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Empty Catalog State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-slate-900/30 border border-slate-850 rounded-2xl">
            <ShoppingBag className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <h3 className="text-slate-300 font-bold">Nenhum produto encontrado</h3>
            <p className="text-xs text-slate-500 mt-1">Experimente alterar a sua busca ou trocar de categoria.</p>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((p) => {
            const hasPromo = p.isPromo && p.promoPrice;
            const displayPrice = hasPromo ? p.promoPrice! : p.price;
            
            return (
              <div 
                key={p.id}
                className={`group rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:scale-[1.01] flex flex-col justify-between ${cardBgColor}`}
              >
                {/* Photo container with ratio */}
                <div className="relative aspect-square overflow-hidden bg-slate-950">
                  {hasPromo && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white font-black text-[10px] px-2.5 py-0.5 rounded-full z-10 shadow uppercase tracking-wide">
                      Oferta
                    </span>
                  )}
                  <img 
                    src={p.imageUrl} 
                    alt={p.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                </div>

                {/* Details layout */}
                <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-yellow-500 uppercase tracking-wider block">{p.category}</span>
                    <h3 className="text-sm font-bold tracking-tight text-white group-hover:text-yellow-400/90 transition duration-200">{p.name}</h3>
                    <p className="text-[11px] text-slate-400 line-clamp-2 min-h-[32px]">{p.description}</p>
                  </div>

                  <div className="space-y-3 pt-2">
                    {/* Prices */}
                    <div className="flex items-center gap-2">
                      <span className="text-base font-black text-yellow-400">{formatKz(displayPrice)}</span>
                      {hasPromo && (
                        <span className="text-xs text-slate-500 line-through font-mono">{formatKz(p.price)}</span>
                      )}
                    </div>

                    {/* Actions Grid */}
                    <div className="grid grid-cols-12 gap-1.5">
                      <button
                        onClick={() => addToCart(p)}
                        className={`col-span-4 rounded-xl text-xs py-2 flex items-center justify-center gap-1.5 font-bold border transition duration-200 cursor-pointer ${
                          justAddedId === p.id 
                            ? 'bg-yellow-500 text-black border-yellow-500' 
                            : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-800'
                        }`}
                        title="Adicionar ao Carrinho"
                      >
                        {justAddedId === p.id ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                      </button>

                      <a
                        href={getSingleItemWhatsAppUrl(p)}
                        target="_blank"
                        rel="noreferrer"
                        className="col-span-8 rounded-xl bg-green-500 hover:bg-green-600 text-black font-extrabold text-[11px] py-2 flex items-center justify-center gap-1 cursor-pointer transition"
                      >
                        <Phone className="w-3 h-3 fill-black animate-bounce" /> Comprar Já
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </main>

      {/* Powered by Shop KZ footer logo */}
      <footer className="border-t border-slate-900 bg-black/60 py-8 text-center text-xs text-slate-500 px-4 mt-16">
        <div className="max-w-4xl mx-auto space-y-3">
          <p className="font-mono text-[9px] uppercase tracking-widest text-slate-600">
            Catálogo virtual gerido via Inteligência Artificial pelo <strong className="text-yellow-550">Shop KZ</strong>
          </p>
          <p className="text-[10px] text-slate-500">
            Seja parceiro de dezenas de empreendedoras e empreendedores em Angola. Crie o seu catálogo em segundos!
          </p>
          {!store.isPremium && (
            <div className="inline-block bg-[#121826] border border-slate-850 p-2 px-3 rounded text-[10px]">
              🚀 Cansado de anúncios? Faça o upgrade <strong className="text-yellow-400">Shop KZ PRO</strong> para remover este carimbo!
            </div>
          )}
        </div>
      </footer>

      {/* Shopping Cart Drawer modal */}
      <AnimatePresence>
        {showCartModal && (
          <div className="fixed inset-0 z-50 flex justify-end p-0 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ x: '100%', opacity: 0.95 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-md bg-slate-950 border-l border-slate-850 h-full flex flex-col justify-between text-slate-200 shadow-2xl relative"
            >
              
              {/* Cart Header */}
              <div className="p-4 border-b border-slate-850 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-yellow-500" />
                  <span className="font-bold text-sm">A Sua Sacola de Encomendas</span>
                </div>
                <button
                  onClick={() => setShowCartModal(false)}
                  className="p-1 rounded bg-slate-900 border border-slate-800 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Cart List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-20">
                    <ShoppingBag className="w-12 h-12 text-slate-700 mx-auto mb-3" />
                    <p className="text-xs text-slate-500">Carrinho vazio nas Terras da Banda.</p>
                    <p className="text-[10px] text-slate-600 mt-1">Adicione alguns artigos para comprar tudo de uma só vez!</p>
                  </div>
                ) : (
                  cart.map((item) => {
                    const activePrice = item.product.isPromo && item.product.promoPrice ? item.product.promoPrice : item.product.price;
                    return (
                      <div key={item.product.id} className="flex gap-3 border-b border-slate-900 pb-4">
                        <img 
                          src={item.product.imageUrl} 
                          alt={item.product.name} 
                          className="w-16 h-16 object-cover rounded-xl bg-slate-900 border border-slate-850 flex-shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 space-y-1">
                          <h4 className="text-xs font-bold text-white line-clamp-1">{item.product.name}</h4>
                          <div className="text-xs text-yellow-400 font-bold">{formatKz(activePrice)}</div>
                          
                          {/* Quantity control */}
                          <div className="flex items-center justify-between pt-1">
                            <div className="flex items-center gap-1.5 bg-slate-900 rounded-lg p-0.5 border border-slate-800">
                              <button
                                onClick={() => updateQty(item.product.id, -1)}
                                className="px-1.5 py-0.5 text-xs font-bold hover:text-yellow-500 bg-slate-850 rounded"
                              >
                                -
                              </button>
                              <span className="text-xs font-mono font-bold px-1">{item.quantity}</span>
                              <button
                                onClick={() => updateQty(item.product.id, 1)}
                                className="px-1.5 py-0.5 text-xs font-bold hover:text-yellow-500 bg-slate-850 rounded"
                              >
                                +
                              </button>
                            </div>

                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="text-slate-500 hover:text-red-400 p-1 rounded hover:bg-slate-900"
                              title="Remover"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Cart Footer Checkout trigger */}
              <div className="p-4 border-t border-slate-850 bg-black/40 space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Qtd total de artigos:</span>
                    <span className="font-mono text-white">{cartTotalQty}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold">
                    <span>Subtotal Estimado:</span>
                    <span className="text-yellow-400">{formatKz(cartTotalPrice)}</span>
                  </div>
                  <p className="text-[10px] text-slate-500 pt-1 leading-relaxed">
                    🔔 Ao clicar no botão abaixo, geraremos um carrinho consolidado que você enviará diretamente para a conversa de WhatsApp do vendedor para ser atendido.
                  </p>
                </div>

                <div>
                  {cart.length > 0 ? (
                    <a
                      href={getCartWhatsAppUrl()}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full bg-green-500 hover:bg-green-600 text-black font-extrabold text-xs py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition shadow"
                    >
                      <Phone className="w-4 h-4 fill-black animate-pulse" />
                      Enviar Carrinho ao WhatsApp ({formatKz(cartTotalPrice)})
                    </a>
                  ) : (
                    <button
                      disabled
                      className="w-full bg-slate-800 text-slate-500 text-xs py-3 rounded-xl cursor-not-allowed"
                    >
                      Sacola Vazia
                    </button>
                  )}
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
