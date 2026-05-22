/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Store } from './types';
import SaasLanding from './components/SaaSLanding';
import CreateStoreWizard from './components/CreateStoreWizard';
import SellerDashboard from './components/SellerDashboard';
import StoreFront from './components/StoreFront';
import { Sparkles, ShoppingBag, Terminal } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<'landing' | 'wizard' | 'dashboard' | 'public-store'>('landing');
  const [activeStore, setActiveStore] = useState<Store | null>(null);

  // Load store on mount
  useEffect(() => {
    const saved = localStorage.getItem('shopkz_owner_store');
    if (saved) {
      try {
        setActiveStore(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading stored store config', e);
      }
    }
  }, []);

  // Save store when changes are made
  const handleUpdateStore = (updated: Store) => {
    setActiveStore(updated);
    localStorage.setItem('shopkz_owner_store', JSON.stringify(updated));
  };

  const handleStoreCreated = (newStore: Store) => {
    handleUpdateStore(newStore);
    setView('dashboard');
  };

  const handleSelectDemo = (demoStore: Store) => {
    // Show high-quality prebaked demo store instantly
    handleUpdateStore(demoStore);
    setView('public-store');
  };

  return (
    <div className="bg-white min-h-screen text-[#0f172a] selection:bg-[#C5A059]/30 selection:text-[#0f172a]">
      
      {/* Quick Access Floating Panel if there's an active store registered */}
      {view === 'landing' && activeStore && (
        <div className="bg-[#C5A059]/10 border-y border-[#C5A059]/20 py-2.5 px-4 sticky top-0 z-50 flex items-center justify-between backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C5A059] block animate-pulse" />
            <p className="text-xs text-zinc-900 font-mono">
              Encontrámos o seu painel de gestor para a loja <strong className="text-[#C5A059]">"{activeStore.name}"</strong> ativo.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setView('dashboard')}
              className="bg-[#C5A059] hover:bg-[#C5A059]/90 text-black font-extrabold text-[10px] sm:text-xs py-1.5 px-3.5 rounded-lg cursor-pointer transition uppercase"
            >
              Abrir Meu Painel 🛠️
            </button>
            <button
              onClick={() => {
                if (confirm('Deseja iniciar do zero? Isto apagará o rascunho anterior da loja.')) {
                  localStorage.removeItem('shopkz_owner_store');
                  setActiveStore(null);
                  setView('wizard');
                }
              }}
              className="text-zinc-500 hover:text-red-600 text-[10px] font-bold px-2 py-1 bg-zinc-50 border border-zinc-200 rounded-lg"
            >
              Começar de Novo
            </button>
          </div>
        </div>
      )}

      {/* Render Workspace Views */}
      {view === 'landing' && (
        <SaasLanding 
          onCreateStoreClick={() => activeStore ? setView('dashboard') : setView('wizard')}
          onSelectDemoStore={handleSelectDemo}
        />
      )}

      {view === 'wizard' && (
        <CreateStoreWizard 
          onStoreCreated={handleStoreCreated}
          onCancel={() => setView('landing')}
        />
      )}

      {view === 'dashboard' && activeStore && (
        <SellerDashboard 
          store={activeStore}
          onUpdateStore={handleUpdateStore}
          onBackToSaaS={() => setView('landing')}
        />
      )}

      {view === 'public-store' && activeStore && (
        <StoreFront 
          store={activeStore}
          onBackToSaaS={() => {
            // If it's pure demo, reset after viewing, else return back
            setView(activeStore.id.startsWith('demo-') ? 'landing' : 'dashboard');
          }}
          isPreview={true}
        />
      )}
    </div>
  );
}

