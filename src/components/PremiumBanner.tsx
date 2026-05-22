import React, { useState } from 'react';
import { CreditCard, Check, Sparkles, Send, Copy, Shield, UploadCloud, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PremiumBannerProps {
  onUpgradeSuccess: () => void;
  isAlreadyPremium: boolean;
}

export default function PremiumBanner({ onUpgradeSuccess, isAlreadyPremium }: PremiumBannerProps) {
  const [showPayModal, setShowPayModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submittingSlip, setSubmittingSlip] = useState(false);
  const [domainRequested, setDomainRequested] = useState('');
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  const mockIBAN = "AO06.0040.0000.8711.2345.1018.9";

  const handleCopy = () => {
    navigator.clipboard.writeText(mockIBAN);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingSlip(true);
    setTimeout(() => {
      setSubmittingSlip(false);
      setPaymentConfirmed(true);
      setTimeout(() => {
        onUpgradeSuccess();
        setShowPayModal(false);
        setPaymentConfirmed(false);
      }, 2500);
    }, 1800);
  };

  if (isAlreadyPremium) {
    return (
      <div className="bg-[#C5A059]/10 border border-[#C5A059]/30 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-center gap-4 relative overflow-hidden backdrop-blur-md">
        <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-[#C5A059]/5 rounded-full blur-2xl" />
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFD700] to-[#C5A059] flex items-center justify-center shadow-lg shadow-[#C5A059]/20 text-black font-black text-xl animate-pulse">
            👑
          </div>
          <div className="font-sans">
            <span className="bg-[#C5A059]/20 text-[#FFD700] text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#C5A059]/35">
              Assinatura Activa
            </span>
            <h3 className="text-sm font-bold text-white mt-2">Plano Shop KZ Premium .AO</h3>
            <p className="text-[11px] text-[#F5F5F5]/65">A sua loja está optimizada no servidor ultra-rápido de Luanda e sem anúncios.</p>
          </div>
        </div>
        <div className="text-right text-[10px] text-[#FFD700] font-mono tracking-wider uppercase font-bold">
          Suporte prioritário 24/7 activo
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-2xl font-sans">
      {/* Background Accent Glow */}
      <div className="absolute right-0 top-0 w-72 h-72 bg-gradient-to-b from-[#C5A059]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        {/* Pitch Area */}
        <div className="lg:col-span-2 space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-[#C5A059]/10 border border-[#C5A059]/20 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD700]" />
            <span className="text-[10px] font-mono tracking-wider font-extrabold text-[#FFD700] uppercase">Acelere Suas Vendas</span>
          </div>

          <h3 className="text-xl font-bold tracking-tight text-white uppercase sm:text-2xl">
            Mude para o <span className="bg-gradient-to-r from-[#FFD700] via-[#C5A059] to-[#FFD700] bg-clip-text text-transparent">Shop KZ PRO</span>
          </h3>

          <p className="text-xs text-white/70 leading-relaxed max-w-xl">
            Tenha um domínio personalizado nacional exclusivo (ex: <span className="text-[#FFD700] font-mono select-all">sualoja.ao</span>), remova a assinatura da Shop KZ dos seus rodapés, active IA Avançada para remover fundos de fotos e multiplique as suas encomendas no WhatsApp.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg pt-1">
            {[
              'Domínio próprio .ao ou .com',
              'Remoção total de anúncios e rodapé',
              'Produtos e fotos ilimitados',
              'IA Avançada de fotos e descrições',
              'Suporte prioritário via WhatsApp',
              'Velocidade ultra-rápida de carregamento'
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-white/80">
                <Check className="w-4 h-4 text-[#FFD700] flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Area */}
        <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-5 text-center flex flex-col justify-between h-full min-h-[220px]">
          <div>
            <span className="text-[10px] text-white/50 font-mono uppercase tracking-wider block mb-1">Assinatura Mensal</span>
            <div className="text-2xl font-black text-[#FFD700]">
              14.500 Kz <span className="text-xs text-white/40 font-normal font-mono">/mês</span>
            </div>
            <p className="text-[10px] text-white/30 mt-2">Sem fidelidade. Cancele quando quiser diretamente pelo seu painel.</p>
          </div>

          <div className="mt-6">
            <button
              onClick={() => setShowPayModal(true)}
              className="w-full bg-gradient-to-r from-[#FFD700] to-[#C5A059] hover:from-[#FFD700]/90 hover:to-[#C5A059]/95 text-black font-extrabold text-xs py-3 rounded-full transition shadow-xl hover:scale-[1.02] transform cursor-pointer uppercase tracking-wider"
            >
              Fazer Upgrade PRO Agora 👑
            </button>
            <span className="text-[9px] text-white/30 block mt-2 font-mono">Pagamento via Multicaixa / IBAN</span>
          </div>
        </div>
      </div>

      {/* Upgrade Modal */}
      <AnimatePresence>
        {showPayModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-[#050505] border border-white/10 rounded-2xl p-6 text-slate-200 overflow-hidden shadow-[0_0_50px_rgba(197,160,89,0.15)] font-sans"
            >
              
              {/* Success Banner Overlay inside modal */}
              <AnimatePresence>
                {paymentConfirmed && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[#050505] flex flex-col items-center justify-center p-6 text-center z-50 font-sans"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#C5A059]/10 border border-[#FFD700] flex items-center justify-center mb-4">
                      <Check className="w-8 h-8 text-[#FFD700] animate-bounce" />
                    </div>
                    <h3 className="text-lg font-bold bg-gradient-to-r from-[#FFD700] to-[#C5A059] bg-clip-text text-transparent uppercase tracking-wider">
                      Upgrade Comprovado! 🎉
                    </h3>
                    <p className="text-xs text-white/70 mt-2 max-w-xs leading-relaxed">
                      A nossa equipa validou o comprovativo. A sua loja virtual agora faz parte da elite Shop KZ PRO!
                    </p>
                    <p className="text-[10px] text-white/30 mt-4 font-mono">
                      Redirecionando para o seu dashboard...
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-between items-start border-b border-white/5 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#FFD700]" />
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">Pagamento Multicaixa Express</h3>
                </div>
                <button
                  onClick={() => setShowPayModal(false)}
                  className="text-xs text-white/50 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full transition uppercase cursor-pointer"
                >
                  Fechar
                </button>
              </div>

              <div className="space-y-4">
                <div className="bg-white/[0.02] p-4 rounded-xl space-y-2 border border-white/10">
                  <span className="text-[10px] uppercase font-mono text-[#C5A059] font-bold">Instruções de Pagamento</span>
                  <p className="text-xs text-white/80 leading-relaxed">
                    Efectue uma transferência ou depósito no valor de <strong className="text-[#FFD700] font-mono">14.500 Kz</strong> para as coordenadas abaixo:
                  </p>
                  
                  <div className="bg-black/60 p-3 rounded-lg flex items-center justify-between border border-white/5 mt-2">
                    <div className="font-mono text-xs text-[#FFD700] select-all tracking-wider">
                      {mockIBAN}
                    </div>
                    <button
                      onClick={handleCopy}
                      className="text-xs text-white/80 hover:text-[#FFD700] transition px-2.5 py-1 bg-white/5 hover:bg-white/10 rounded flex items-center gap-1 cursor-pointer font-bold"
                    >
                      {copied ? 'Copiado!' : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <div className="text-[9px] text-white/40 flex justify-between font-mono">
                    <span>Banco: BFA (Banco Fomento Angola)</span>
                    <span>Beneficiário: Shop KZ Ltd</span>
                  </div>
                </div>

                <form onSubmit={handlePaySubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50 mb-1.5 font-bold">
                      Domínio Desejado (.ao grátis no plano PRO)
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: dionisiomoda.ao"
                      value={domainRequested}
                      onChange={(e) => setDomainRequested(e.target.value)}
                      className="w-full bg-white/[0.02] border border-white/10 focus:border-[#C5A059] rounded-lg p-2.5 text-xs text-white outline-none focus:bg-white/[0.04] transition placeholder-white/20"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-white/50 mb-1.5 font-bold">
                      Anexar Comprovativo de Pagamento
                    </label>
                    <div className="border border-dashed border-white/10 hover:border-[#C5A059]/40 bg-white/[0.01] hover:bg-white/[0.02] rounded-xl p-4 text-center cursor-pointer transition">
                      <UploadCloud className="w-6 h-6 text-white/30 mx-auto mb-2" />
                      <div className="text-xs text-white/70 font-medium">Arraste ou clique para enviar foto/PDF</div>
                      <div className="text-[9px] text-white/30 mt-1">Formatos suportados: PNG, JPG, PDF (Máx 5MB)</div>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submittingSlip}
                      className="w-full bg-gradient-to-r from-[#FFD700] to-[#C5A059] hover:from-[#FFD700]/90 hover:to-[#C5A059]/95 text-black font-extrabold text-xs py-3 rounded-full flex items-center justify-center gap-2 shadow shadow-[#C5A059]/20 disabled:opacity-50 cursor-pointer uppercase tracking-wider"
                    >
                      {submittingSlip ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-black" />
                          Validando Comprovativo...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-black" />
                          Confirmar Envio & Ativar PRO
                        </>
                      )}
                    </button>
                  </div>
                </form>

                <div className="text-[10px] text-white/40 flex items-center gap-1.5 justify-center py-1">
                  <Shield className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Ambiente criptografado e 100% seguro de Angola</span>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
