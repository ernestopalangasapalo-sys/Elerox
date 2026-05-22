import { useState, useEffect, FormEvent } from 'react';
import { 
  ShieldCheck, 
  Link2, 
  Lock, 
  AlertCircle, 
  Info, 
  CheckCircle2, 
  ArrowRight,
  UserCheck,
  TrendingUp,
  CreditCard,
  BadgePercent
} from 'lucide-react';
import { BROKERS } from '../data';
import { BrokerType, AccountType, BrokerConnection } from '../types';

interface BrokerLinkProps {
  connection: BrokerConnection;
  onConnect: (connectionInfo: { broker: BrokerType; accountType: AccountType; email: string; balance: number }) => void;
  onDisconnect: () => void;
  setTab: (tab: string) => void;
}

export default function BrokerLink({ connection, onConnect, onDisconnect, setTab }: BrokerLinkProps) {
  const [selectedBroker, setSelectedBroker] = useState<BrokerType>('quotex');
  const [accountType, setAccountType] = useState<AccountType>('demo');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [initialBalance, setInitialBalance] = useState<string>('10000'); // Standard for demo
  
  // Connection states
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStep, setConnectionStep] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  // Simulate connection steps with interactive logs
  useEffect(() => {
    let timer1: NodeJS.Timeout;
    let timer2: NodeJS.Timeout;
    let timer3: NodeJS.Timeout;
    let timer4: NodeJS.Timeout;

    if (isConnecting) {
      const brokerName = BROKERS.find(b => b.id === selectedBroker)?.name || 'Corretora';
      
      setConnectionStep(1);
      setLogs([
        `[${new Date().toLocaleTimeString()}] INFO: Iniciando canal de transação websocket de alta velocidade...`,
        `[${new Date().toLocaleTimeString()}] INFO: Tentando estabelecer handshake nos servidores de Boston da ${brokerName}...`
      ]);

      timer1 = setTimeout(() => {
        setConnectionStep(2);
        setLogs(prev => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] SUCCESS: Conectado com sucesso ao servidor da ${brokerName}.`,
          `[${new Date().toLocaleTimeString()}] INFO: Enviando credenciais criptografadas via canais TLS 1.3...`,
          `[${new Date().toLocaleTimeString()}] INFO: Autenticando conta [${email || 'seu_email@provedor.com'}] nas bases da corretora...`
        ]);
      }, 1500);

      timer2 = setTimeout(() => {
        setConnectionStep(3);
        const balValue = accountType === 'demo' ? Number(initialBalance) : 650.00;
        setLogs(prev => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] SUCCESS: Usuário cadastrado e autenticado com êxito na ${brokerName}!`,
          `[${new Date().toLocaleTimeString()}] INFO: Conta operacional detectada em modo [CONTA ${accountType.toUpperCase()}].`,
          `[${new Date().toLocaleTimeString()}] INFO: Carregando balanço patrimonial. Saldo atualizado sincronizado: $${balValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
          `[${new Date().toLocaleTimeString()}] INFO: Ativando robô sem mensalidade (Licença grátis vitalícia)...`
        ]);
      }, 3200);

      timer3 = setTimeout(() => {
        setConnectionStep(4);
        setLogs(prev => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] SUCCESS: Licença gratuita validada com sucesso!`,
          `[${new Date().toLocaleTimeString()}] INFO: Algoritmos de média móvel e oscilador RSI ativados em modo nulo delay.`,
          `[${new Date().toLocaleTimeString()}] SUCCESS: Ambiente pronto. Redirecionando para o Console operacional...`
        ]);
      }, 5000);

      timer4 = setTimeout(() => {
        setIsConnecting(false);
        const finalBalance = accountType === 'demo' ? Number(initialBalance) : 650.00;
        onConnect({
          broker: selectedBroker,
          accountType,
          email: email || 'usuario@elorox.com',
          balance: finalBalance
        });
        setTab('dashboard');
      }, 6200);
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [isConnecting]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) {
      alert('Favor preencher o campo de e-mail associado à corretora.');
      return;
    }
    if (!password) {
      alert('Favor preencher a senha associada à corretora.');
      return;
    }
    setIsConnecting(true);
  };

  const selectedBrokerData = BROKERS.find(b => b.id === selectedBroker);

  return (
    <div className="bg-[#0b0e17] text-slate-100 min-h-screen py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Connection Wizard Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display font-black text-3xl text-white tracking-tight flex items-center justify-center gap-2.5">
            <Link2 className="w-8 h-8 text-blue-500" /> Vincular Conta da Corretora
          </h2>
          <p className="mt-3 text-slate-400 text-sm">
            Emparelhe seu login oficial do broker ao nosso bot operacional de alta velocidade. Nossa licença de uso é <strong>100% grátis</strong>, necessitando apenas de banca de depósito em sua própria conta para operar.
          </p>
        </div>

        {isConnecting ? (
          /* Connecting Progress Panel */
          <div className="bg-[#101526] border border-blue-500/20 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden animate-fade-in" id="connecting_panel">
            <div className="absolute top-0 left-0 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 transition-all duration-1000" style={{ width: `${(connectionStep / 4) * 100}%` }} />
            
            <div className="flex flex-col items-center text-center mt-3">
              {/* Spinner */}
              <div className="relative w-24 h-24 flex items-center justify-center mb-6">
                <div className="absolute inset-0 border-4 border-slate-800 rounded-full" />
                <div className="absolute inset-0 border-4 border-t-blue-500 border-r-indigo-500 rounded-full animate-spin" />
                <Link2 className="w-8 h-8 text-cyan-400 animate-pulse" />
              </div>

              <h3 className="text-xl font-display font-bold text-white mb-2">
                {connectionStep === 1 && "Inicializando conexão imediata..."}
                {connectionStep === 2 && "Autenticando base cadastral..."}
                {connectionStep === 3 && "Sincronizando saldo e lote grátis..."}
                {connectionStep === 4 && "Redirecionando para mesa financeira!"}
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed">
                Estamos estabelecendo uma ponte segura sem delay entre o Elorox Web e os servidores de baixa latência do broker {selectedBrokerData?.name}.
              </p>
            </div>

            {/* Connection Logs console */}
            <div className="mt-8">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-widest block mb-2">Logs do Terminal de Transação</span>
              <div className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-[11px] leading-relaxed text-slate-300 h-48 overflow-y-auto space-y-2.5 shadow-inner">
                {logs.map((log, index) => (
                  <div key={index} className="border-b border-slate-900 pb-1 last:border-0">
                    <span className="text-blue-500 shrink-0 select-none">&gt;&nbsp;</span>
                    {log.includes('SUCCESS') ? (
                      <span className="text-emerald-400 font-semibold">{log}</span>
                    ) : log.includes('WARNING') ? (
                      <span className="text-yellow-400">{log}</span>
                    ) : (
                      <span>{log}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : connection.isConnected ? (
          /* Already Connected State Panel */
          <div className="bg-[#101526] border border-emerald-500/20 rounded-2xl p-6 sm:p-10 shadow-xl text-center" id="already_connected_panel">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-display font-bold text-white mb-2">Simulador Conectado ao Broker!</h3>
            <p className="text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
              Você já está vinculado de forma bem sucedida ao broker <strong className="text-white uppercase">{connection.broker}</strong> no modo <strong className="text-white">CONTA {connection.accountType.toUpperCase()}</strong>.
            </p>

            <div className="my-8 max-w-sm mx-auto bg-slate-900/40 border border-slate-800 rounded-2xl p-4">
              <div className="flex justify-between items-center text-xs py-2 border-b border-slate-800">
                <span className="text-slate-400">E-mail Vinculado:</span>
                <span className="text-slate-200 font-semibold">{connection.email}</span>
              </div>
              <div className="flex justify-between items-center text-xs py-2 border-b border-slate-800">
                <span className="text-slate-400">Broker Ativo:</span>
                <span className="text-slate-200 font-bold uppercase">{connection.broker.replace('_', ' ')}</span>
              </div>
              <div className="flex justify-between items-center py-2.5">
                <span className="text-xs text-slate-400">Saldo Monitorado:</span>
                <span className="text-emerald-400 font-black text-lg">
                  ${connection.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                id="already_connected_dashboard_btn"
                onClick={() => setTab('dashboard')}
                className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
              >
                Configurar e Operar Robô
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                id="already_connected_disconnect_btn"
                onClick={onDisconnect}
                className="bg-rose-950/20 hover:bg-rose-950/40 border border-rose-900/40 px-6 py-3 rounded-xl text-sm font-bold text-rose-300 transition-all cursor-pointer"
              >
                Desconectar Corretora
              </button>
            </div>
          </div>
        ) : (
          /* Normal Selection & Credentials entry Form */
          <form onSubmit={handleSubmit} className="space-y-8" id="broker_credentials_form">
            
            {/* Step 1: Select Broker */}
            <div className="bg-[#101526] border border-slate-800/80 p-5 sm:p-7 rounded-2xl">
              <h3 className="text-lg font-display font-medium text-slate-200 mb-4 flex items-center gap-2">
                <span className="text-blue-500 font-black text-xl">1.</span> Selecione sua Corretora Preferida
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {BROKERS.map((broker) => {
                  const isSelected = selectedBroker === broker.id;
                  return (
                    <div
                      key={broker.id}
                      id={`list_broker_${broker.id}`}
                      onClick={() => {
                        setSelectedBroker(broker.id);
                        if (broker.id !== 'quotex' && accountType === 'demo') {
                          // Standard starting balance for others
                          setInitialBalance('10000');
                        }
                      }}
                      className={`cursor-pointer rounded-xl p-3.5 border text-center transition-all ${
                        isSelected 
                          ? 'bg-blue-600/15 border-blue-500 shadow-md shadow-blue-500/5 text-white' 
                          : 'bg-slate-950/40 border-slate-800/60 text-slate-400 hover:border-slate-700/60 hover:bg-slate-900/20'
                      }`}
                    >
                      <span className="font-display font-bold block uppercase tracking-wide text-xs mb-0.5">{broker.name}</span>
                      <span className="text-[9px] text-slate-500 font-medium">Dep. Min: ${broker.minDeposit}</span>
                    </div>
                  );
                })}
              </div>

              {selectedBrokerData && (
                <div className="mt-4 p-3 bg-[#131a31] border border-slate-800 text-xs text-slate-300 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-cyan-950 text-cyan-400 border border-cyan-800/30 font-bold uppercase text-[9px] rounded">
                      Vantagem
                    </span>
                    <span>{selectedBrokerData.features[0]}</span>
                  </div>
                  <span className="text-[10px] font-bold text-yellow-500">Avaliação: ⭐ {selectedBrokerData.rating}</span>
                </div>
              )}
            </div>

            {/* Step 2: Account type and Setup */}
            <div className="bg-[#101526] border border-slate-800/80 p-5 sm:p-7 rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-display font-medium text-slate-200 mb-4 flex items-center gap-2">
                  <span className="text-blue-500 font-black text-xl">2.</span> Tipo de Conta de Trabalho
                </h3>

                <div className="grid grid-cols-2 gap-3" id="account_type_selector">
                  <div
                    id="account_type_demo"
                    onClick={() => setAccountType('demo')}
                    className={`cursor-pointer p-4 rounded-xl border text-center transition-all ${
                      accountType === 'demo'
                        ? 'bg-blue-600/10 border-blue-500 text-white font-bold'
                        : 'bg-slate-950/40 border-slate-800/60 text-slate-400'
                    }`}
                  >
                    <span className="block text-sm">Conta Demo</span>
                    <span className="text-[10px] text-slate-500">Treinamento sem riscos</span>
                  </div>

                  <div
                    id="account_type_real"
                    onClick={() => {
                      setAccountType('real');
                      setInitialBalance('650'); // Safe medium balance
                    }}
                    className={`cursor-pointer p-4 rounded-xl border text-center transition-all ${
                      accountType === 'real'
                        ? 'bg-emerald-600/10 border-emerald-500 text-white font-bold'
                        : 'bg-slate-950/40 border-slate-800/60 text-slate-400'
                    }`}
                  >
                    <span className="block text-sm">Conta Real</span>
                    <span className="text-[10px] text-slate-500">Operar com seu dinheiro</span>
                  </div>
                </div>

                {accountType === 'demo' ? (
                  <div className="mt-4 space-y-1.5 animate-fade-in">
                    <label className="text-xs text-slate-400 font-medium block">Banca Inicial de Teste (USD):</label>
                    <div className="flex items-center gap-2">
                      <select
                        value={initialBalance}
                        id="demo_balance_select"
                        onChange={(e) => setInitialBalance(e.target.value)}
                        className="bg-slate-950 border border-slate-800 text-slate-200 text-sm font-semibold rounded-xl p-2.5 w-full focus:outline-none focus:border-blue-500"
                      >
                        <option value="1000">$1,000.00</option>
                        <option value="5000">$5,000.00</option>
                        <option value="10000">$10,000.00 (Recomendado)</option>
                        <option value="20000">$20,000.00</option>
                      </select>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 p-3.5 bg-emerald-950/15 border border-emerald-900/35 rounded-xl text-xs text-slate-300 space-y-1 block animate-fade-in">
                    <span className="font-bold text-emerald-400 block uppercase tracking-wider">Aviso de Conta Real:</span>
                    <p className="leading-relaxed">
                      Lembramos que o Elorox Mobile <strong>não cobra assinatura</strong>. Na sua conta real do broker, as entradas usarão seus fundos de banca depositados. Gerencie seu stop de perda adequadamente.
                    </p>
                  </div>
                )}
              </div>

              {/* Credentials Fields */}
              <div>
                <h3 className="text-lg font-display font-medium text-slate-200 mb-4 flex items-center gap-2">
                  <span className="text-blue-500 font-black text-xl">3.</span> Credenciais da Corretora
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-slate-400 font-medium block mb-1">E-mail Cadastrado no Broker:</label>
                    <input
                      type="email"
                      id="broker_email_input"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu_email@provedor.com"
                      className="bg-slate-950 border border-slate-800 hover:border-slate-700/60 text-slate-200 text-sm rounded-xl p-3 w-full focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-slate-400 font-medium block mb-1">Senha de Acesso no Broker:</label>
                    <input
                      type="password"
                      id="broker_password_input"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="bg-slate-950 border border-slate-800 hover:border-slate-700/60 text-slate-200 text-sm rounded-xl p-3 w-full focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="mt-3.5 flex items-start gap-2 text-[10px] text-slate-400">
                  <Lock className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                  <span>
                    Conexão protegida. Suas credenciais são transmitidas de forma criptografada temporária em seu próprio dispositivo para fazer o handshake local, sem armazenamento persistente.
                  </span>
                </div>
              </div>
            </div>

            {/* Step 3: Action Submission */}
            <div className="bg-[#12182c] border border-slate-800 text-slate-300 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex gap-3 items-start sm:items-center">
                <div className="p-2.5 bg-blue-500/10 text-blue-400 border border-blue-800/30 rounded-full shrink-0">
                  <ShieldCheck className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest">Contrato de Licenciamento de Conta</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    Ao conectar, nosso sistema disponibiliza a licença Standard de trading gratuito. Sem mensalidades ou taxa de subscrição.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                id="link_broker_submit_btn"
                className="w-full sm:w-auto px-8 py-3.5 text-sm font-bold bg-blue-600 hover:bg-blue-500 active:scale-95 text-white rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                Vincular e Ativar Robô
                <ArrowRight className="w-4 h-4 text-cyan-200" />
              </button>
            </div>
            
          </form>
        )}

        {/* Dynamic Deposit Guide Notice */}
        {!isConnecting && (
          <div className="mt-12 p-6 rounded-2xl bg-slate-950/40 border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest md:mb-1">Passo Importante</span>
              <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-emerald-400" /> 1. Deposite na Corretora
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Nenhuma assinatura é cobrada. Seu depósito mínimo recomendado ($10) vira banca direta dentro da corretora para o robô utilizar como margem operativa.
              </p>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest md:mb-1">Saques Livres</span>
              <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-1">
                <CreditCard className="w-4 h-4 text-blue-400" /> 2. Saques sem comissões
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Todo valor lucrado nas operações automáticas ou manuais pode ser retirado a qualquer momento direto pela corretora via PIX ou boleto. Sem tarifas.
              </p>
            </div>

            <div className="flex flex-col">
              <span className="text-[10px] text-blue-400 font-bold uppercase tracking-widest md:mb-1">Otimizador Lucrativo</span>
              <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-1">
                <BadgePercent className="w-4 h-4 text-cyan-400" /> 3. Cashback de Parcerias
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Nossos servidores de nuvem são sustentados pelas taxas de volume geradas nas corretoras parceiras. Por isso, a plataforma é 100% gratuita para você!
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
