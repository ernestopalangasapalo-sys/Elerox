import { 
  CheckCircle, 
  ArrowRight, 
  Cpu, 
  Gauge, 
  Percent, 
  Zap, 
  Lock, 
  ShieldCheck, 
  Sparkles,
  DollarSign,
  HelpCircle,
  HelpCircle as QuestionIcon,
  ChevronDown,
  Info
} from 'lucide-react';
import { useState } from 'react';
import { BROKERS, FAQS } from '../data';

interface LandingPageProps {
  setTab: (tab: string) => void;
}

export default function LandingPage({ setTab }: LandingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="bg-[#0b0e17] text-slate-100 min-h-screen font-sans pb-16">
      
      {/* Dynamic Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24 px-4 sm:px-6">
        
        {/* Abstract Background Lights */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute top-2/3 right-1/4 w-[250px] h-[250px] bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Free Announcement Bar */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-950/40 border border-blue-500/30 text-xs text-blue-300 font-semibold animate-pulse shadow-lg shadow-blue-500/5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Novo Lote de Licenças: 100% Grátis & Sem Assinatura</span>
            </div>
          </div>

          <div className="text-center max-w-4xl mx-auto">
            <h1 className="font-display font-black text-4xl sm:text-6xl tracking-tight leading-tight sm:leading-none text-white">
              Seu Robô de <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-300">Trading Automático</span> Sem Mensalidades
            </h1>
            
            <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Conecte sua conta de forma instantânea nas maiores corretoras do mercado, carregue sua banca e deixe nossa inteligência executar operações de alta taxa com total autonomia.
            </p>

            {/* Zero Subscription Alert Callout */}
            <div className="mt-8 p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-[#122320] to-teal-950/40 border border-emerald-500/30 shadow-xl shadow-emerald-500/5 max-w-3xl mx-auto text-left">
              <div className="flex items-start gap-3.5">
                <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-800/40 text-emerald-400 mt-0.5 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-emerald-300 uppercase tracking-wider">
                    POLÍTICA DE ASSINATURA ZERO (€0,00)
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Nós removemos permanentemente todas as barreiras de entrada! <strong>Não há planos de subscrição ou anuidades.</strong> Seus únicos custos dizem respeito ao seu próprio saldo colocado na sua corretora favorita para operações, cabendo estritamente à sua gestão de banca.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                id="hero_cta_vincular"
                onClick={() => setTab('link')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-blue-500/20 active:scale-95 transition-all text-base cursor-pointer"
              >
                Vincular Corretora Grátis
                <ArrowRight className="w-5 h-5 text-cyan-300" />
              </button>
              
              <button
                id="hero_cta_dashboard"
                onClick={() => setTab('dashboard')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:text-white font-bold px-8 py-4 rounded-xl active:scale-95 transition-all text-base cursor-pointer"
              >
                Acessar Simulador do Robô
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 flex flex-wrap justify-center items-center gap-x-8 gap-y-3.5 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-indigo-400" /> Conexão Criptografada SSL</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-indigo-400" /> Sem Delay de Resposta</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-indigo-400" /> Licença Vitalícia</span>
            </div>

          </div>
        </div>
      </section>

      {/* Main Flow Explanation: How It Works */}
      <section className="py-12 bg-[#0e1322] border-y border-slate-800/50 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">Como Funciona o Elorox?</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-400">Três passos simples para automatizar suas decisões financeiras hoje mesmo</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="relative bg-[#13192f] border border-slate-800/80 p-6 rounded-2xl flex flex-col items-start shadow-xl">
              <div className="absolute -top-4 -left-3 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-black text-white shadow-md shadow-blue-500/20">
                1
              </div>
              <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400 mb-4 mt-1">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Vincule Sua Conta</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Acesse o painel "Vincular Corretora", selecione sua corretora favorita (Quotex, IQ, Pocket) e insira os dados cadastrais (suporta conta Demo de teste). A conexão segura leva menos de 30 segundos.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative bg-[#13192f] border border-slate-800/80 p-6 rounded-2xl flex flex-col items-start shadow-xl">
              <div className="absolute -top-4 -left-3 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-black text-white shadow-md shadow-blue-500/20">
                2
              </div>
              <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400 mb-4 mt-1">
                <DollarSign className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Efetue o Seu Depósito</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Você não paga nada ao Elorox! Seu depósito de banca recomendável (mínimo $10 na corretora) serve exclusivamente como capital para suas ordens. O gerenciamento e saque são 100% livres em sua conta.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative bg-[#13192f] border border-slate-800/80 p-6 rounded-2xl flex flex-col items-start shadow-xl">
              <div className="absolute -top-4 -left-3 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-black text-white shadow-md shadow-blue-500/20">
                3
              </div>
              <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400 mb-4 mt-1">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Ative o Robô Automático</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Defina suas estratégias de risco, limites de Stop Loss e Take Profit, e simplesmente ative o botão do robô. Nossa nuvem fará o trabalho de análises e entradas por você instantaneamente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Brokers List */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">Corretoras Suportadas e Parcerias</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Conexão nativa sem delays de latência. Escolha a sua preferida para vincular.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BROKERS.map((broker) => (
            <div 
              key={broker.id}
              className="bg-[#121727] hover:bg-[#161d33] border border-slate-800 rounded-2xl p-6 transition-all shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xl font-display font-black tracking-tight text-white uppercase">{broker.name}</span>
                  <div className="flex items-center gap-1.5 text-xs bg-slate-800 text-slate-200 px-2 py-1 rounded">
                    ⭐ <span className="font-bold text-yellow-500">{broker.rating}</span>
                  </div>
                </div>

                <div className="text-xs text-slate-400 py-1.5 mb-4 border-b border-slate-800/60 flex items-center justify-between">
                  <span>Depósito Mínimo:</span>
                  <span className="text-emerald-400 font-bold">${broker.minDeposit}.00</span>
                </div>

                <ul className="space-y-2 mb-6 text-xs text-slate-300">
                  {broker.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                id={`broker_btn_${broker.id}`}
                onClick={() => setTab('link')}
                className="w-full bg-slate-800 hover:bg-slate-700/80 text-white font-medium text-xs py-2.5 rounded-xl transition-all border border-slate-700/60 cursor-pointer"
              >
                Vincular à {broker.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Comparison - The Subscription Eliminator */}
      <section className="py-12 bg-slate-950/40 border-t border-slate-800/40 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto bg-[#101526] border border-slate-800/90 rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-cyan-400 bg-cyan-950/50 border border-cyan-800/40 px-3 py-1 rounded-full text-xs font-bold uppercase mb-4">
                <Info className="w-3.5 h-3.5" /> Mudança de Modelo comercial
              </div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white leading-tight">
                Por que agora o Elorox é 100% Gratuito?
              </h2>
              <p className="mt-4 text-xs sm:text-sm text-slate-400 leading-relaxed">
                Antigamente, cobrávamos licenças mensais de até R$ 249,00 para sustentar nosso motor de processamento no servidor Cloud. Hoje, firmamos parcerias estratégicas inovadoras com as corretoras, as quais cobrem os nossos custos operacionais.
              </p>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                <strong>O que isso significa para você?</strong> Você tem acesso à versão Premium e ilimitada de forma vitalícia, pagando exatamente R$ 0 de subscrição e retendo todo o lucro!
              </p>
            </div>

            <div className="bg-[#171e33] border border-slate-800 p-6 rounded-2xl shadow-inner">
              <h3 className="text-sm font-bold text-slate-200 mb-4 text-center uppercase tracking-wider">Tabela comparativa</h3>
              
              <div className="space-y-3.5">
                <div className="flex items-center justify-between text-xs py-2 border-b border-slate-800">
                  <span className="text-slate-400">Plano Standard Anterior</span>
                  <span className="text-slate-400 line-through">R$ 149,00 /mês</span>
                </div>
                
                <div className="flex items-center justify-between text-xs py-2 border-b border-slate-800">
                  <span className="text-slate-400">Plano VIP Pro Anterior</span>
                  <span className="text-slate-300 line-through">R$ 249,00 /mês</span>
                </div>

                <div className="flex items-center justify-between py-3 px-3.5 bg-cyan-950/20 border border-cyan-500/30 rounded-xl">
                  <div className="flex flex-col">
                    <span className="text-xs font-black text-cyan-300 tracking-wide uppercase">Licença Atual Elorox</span>
                    <span className="text-[10px] text-cyan-400 font-medium">Uso vitalício habilitado</span>
                  </div>
                  <span className="text-xl font-display font-black text-white">GRÁTIS (R$ 0)</span>
                </div>
              </div>

              <div className="mt-5 text-[11px] text-center text-slate-400 leading-relaxed">
                Sem renovações, sem cobranças no cartão de crédito, sem pegadinhas. Apenas conecte seu broker e use.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Bento Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">Recursos de Alta Performance</h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Focado em segurança, consistência de ganho e agilidade operacional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#13192f] border border-slate-800/80 p-5 rounded-2xl">
            <div className="h-10 w-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
              <Gauge className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-100 mb-2.5">Até 94% de Assertividade</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Algoritmos que cruzam RSI, Estocástico, MACD e médias móveis ao mesmo tempo para achar o melhor ponto de reversão.
            </p>
          </div>

          <div className="bg-[#13192f] border border-slate-800/80 p-5 rounded-2xl">
            <div className="h-10 w-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-4">
              <Percent className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-100 mb-2.5">Gestão Automatizada</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Defina stop loss rígido, martingale calculador inteligente de stakes e metas de take profit diário automático.
            </p>
          </div>

          <div className="bg-[#13192f] border border-slate-800/80 p-5 rounded-2xl">
            <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-100 mb-2.5">Instantâneo sem Delay</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Entrada direto na API do broker parceiro. Diga adeus aos segundos atrasados que arruínam o trading em binárias.
            </p>
          </div>

          <div className="bg-[#13192f] border border-slate-800/80 p-5 rounded-2xl">
            <div className="h-10 w-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-100 mb-2.5">Segurança dos Seus Dados</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Criptografia de ponta a ponta avançada. Seus dados cadastrais de broker são apenas emparelhados e jamais salvos externamente.
            </p>
          </div>
        </div>
      </section>

      {/* Accordion FAQs Section */}
      <section className="py-12 bg-[#0e1322] border-t border-slate-800/50 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl text-white">Dúvidas Frequentes</h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-400">Encontre respostas para as principais dúvidas sobre nossa licença gratuita de trading</p>
          </div>

          <div className="space-y-3" id="faq_accordion">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index}
                  className="bg-[#13192f] border border-slate-800 rounded-xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-5 text-left font-semibold text-sm select-none hover:bg-slate-800/25 duration-150 cursor-pointer"
                  >
                    <span className="text-slate-200 flex items-center gap-2">
                      <HelpCircle className="w-4.5 h-4.5 text-blue-400 shrink-0" />
                      {faq.q}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-white' : ''}`} />
                  </button>
                  
                  {isOpen && (
                    <div className="p-5 pt-0 border-t border-slate-800 text-xs sm:text-sm text-slate-400 leading-relaxed bg-[#0d1222]">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="mt-16 text-center px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white">Opere no Automático Sem Pagar Nada</h2>
          <p className="mt-4 text-slate-400 text-sm">
            Chega de grupos de sinais caros ou mentiras de salas VIPs que não dão lucro. Experimente o Elorox grátis conectando sua corretora agora.
          </p>
          <div className="mt-8 flex justify-center">
            <button
              id="final_cta_button"
              onClick={() => setTab('link')}
              className="px-10 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 font-bold tracking-wide text-white flex items-center gap-2 hover:shadow-xl hover:shadow-indigo-500/10 cursor-pointer active:scale-95 transition-all"
            >
              Começar Agora (Grátis)
              <ArrowRight className="w-5 h-5 text-cyan-200 animate-bounce-horizontal" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
