import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  Settings, 
  TrendingUp, 
  Terminal as TerminalIcon, 
  Activity, 
  BadgeCheck, 
  AlertTriangle, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  BookOpen, 
  CircleDollarSign,
  ChevronDown,
  ChevronRight,
  Sparkles,
  RefreshCw,
  HelpCircle,
  HelpCircle as QuestionIcon,
  CheckCircle,
  XCircle,
  Plus,
  Info
} from 'lucide-react';
import { ASSETS, INITIAL_SIGNALS } from '../data';
import { BotConfig, Candle, Signal, TradeLog, TradingStats, BrokerConnection } from '../types';

interface TradingDashboardProps {
  connection: BrokerConnection;
  updateBalance: (newBalance: number) => void;
  setTab: (tab: string) => void;
}

export default function TradingDashboard({ connection, updateBalance, setTab }: TradingDashboardProps) {
  // Configuration State
  const [config, setConfig] = useState<BotConfig>({
    isActive: false,
    strategy: 'martingale',
    martingaleSteps: 1,
    riskLevel: 'moderate',
    tradeAmount: 10,
    takeProfit: 100,
    stopLoss: 50,
    expiryTime: 1
  });

  // Selected asset
  const [selectedAssetId, setSelectedAssetId] = useState('EUR_USD');
  const selectedAsset = ASSETS.find(a => a.id === selectedAssetId) || ASSETS[0];

  // Bank management calculator state
  const [calcBalance, setCalcBalance] = useState<number>(connection.balance);

  // Keep simulated balance in sync with actual balance changes
  useEffect(() => {
    setCalcBalance(connection.balance);
  }, [connection.balance]);

  // Statistics State
  const [stats, setStats] = useState<TradingStats>({
    dailyProfit: 124.50,
    winRate: 88.5,
    totalTrades: 26,
    wins: 23,
    losses: 3,
    currentStreak: 4
  });

  // Dynamic lists
  const [signals, setSignals] = useState<Signal[]>(INITIAL_SIGNALS);
  const [logs, setLogs] = useState<TradeLog[]>([
    {
      id: 'log-initial',
      timestamp: new Date(Date.now() - 600000).toLocaleTimeString(),
      message: 'Sistema inicializado em nuvem Cloud-Native Elorox.',
      type: 'info'
    },
    {
      id: 'log-sub',
      timestamp: new Date(Date.now() - 550000).toLocaleTimeString(),
      message: 'Licença Standard Gratuita ativada de forma vitalícia e definitiva.',
      type: 'success'
    },
    {
      id: 'log-broker',
      timestamp: new Date(Date.now() - 500000).toLocaleTimeString(),
      message: connection.isConnected 
        ? `Conectado com sucesso ao broker ${connection.broker.toUpperCase()} (${connection.accountType === 'demo' ? 'CONTA DEMO' : 'CONTA REAL'}).`
        : 'Aviso: Nenhuma corretora vinculada. Operações rodando em modo simulação virtual local.',
      type: connection.isConnected ? 'success' : 'warning'
    }
  ]);

  // Candle Chart State
  const [candles, setCandles] = useState<Candle[]>([]);
  const [tickerPrice, setTickerPrice] = useState<number>(1.08542);
  const [selectedLogType, setSelectedLogType] = useState<'all' | 'trades' | 'errors'>('all');
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [candleDirection, setCandleDirection] = useState<'up' | 'down' | 'flat'>('flat');

  // Terminal Ref for auto scrolling
  const terminalRef = useRef<HTMLDivElement>(null);

  // Expiry Countdown state
  const [countdown, setCountdown] = useState(60);

  // Generate initial candles
  useEffect(() => {
    let basePrice = 1.08500;
    const initialCandles: Candle[] = [];
    const now = Date.now();
    
    for (let i = 15; i >= 0; i--) {
      const openOffset = (Math.random() - 0.5) * 0.0006;
      const closeOffset = (Math.random() - 0.5) * 0.0006;
      const open = basePrice + openOffset;
      const close = open + closeOffset;
      const high = Math.max(open, close) + Math.random() * 0.0003;
      const low = Math.min(open, close) - Math.random() * 0.0003;
      
      const timeStr = new Date(now - i * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      initialCandles.push({
        time: timeStr,
        open,
        high,
        low,
        close,
        indicator: i === 10 ? 'buy' : i === 4 ? 'sell' : null
      });
      basePrice = close;
    }
    setCandles(initialCandles);
    setTickerPrice(basePrice);
  }, [selectedAssetId]);

  // Handle auto scrolling for logs terminal
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  // Real-time ticking and simulation
  useEffect(() => {
    const tickInterval = setInterval(() => {
      // Tick price and mutate the last candle
      setCandles(prevCandles => {
        if (prevCandles.length === 0) return prevCandles;
        
        const nextCandles = [...prevCandles];
        const lastCandleIndex = nextCandles.length - 1;
        const lastCandle = nextCandles[lastCandleIndex];
        
        // Minor tick offset
        const tickDiff = (Math.random() - 0.49) * 0.00006;
        const currentClose = lastCandle.close + tickDiff;
        
        setTickerPrice(currentClose);
        setCandleDirection(tickDiff > 0 ? 'up' : tickDiff < 0 ? 'down' : 'flat');

        nextCandles[lastCandleIndex] = {
          ...lastCandle,
          close: currentClose,
          high: Math.max(lastCandle.high, currentClose),
          low: Math.min(lastCandle.low, currentClose)
        };
        
        return nextCandles;
      });

      // Advance Countdown
      setCountdown(prev => {
        if (prev <= 1) {
          // Push a complete candle and initiate a new one
          setCandles(prevCandles => {
            const lastCandle = prevCandles[prevCandles.length - 1];
            const nextCandles = [...prevCandles.slice(1)];
            
            const nextOpen = lastCandle.close;
            nextCandles.push({
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              open: nextOpen,
              high: nextOpen,
              low: nextOpen,
              close: nextOpen
            });
            return nextCandles;
          });
          return 60;
        }
        return prev - 1;
      });

    }, 1200);

    return () => clearInterval(tickInterval);
  }, []);

  // Bot Active Simulation (generates signals, logs, trade evaluation and balance update)
  useEffect(() => {
    let tradeTimer: NodeJS.Timeout;
    let analyseTimer: NodeJS.Timeout;

    if (config.isActive) {
      // Add log saying bot is active
      const timeStr = new Date().toLocaleTimeString();
      setLogs(prev => [
        ...prev,
        {
          id: `log-${Date.now()}`,
          timestamp: timeStr,
          message: `ROBÔ ATIVADO: Iniciando análise algoritmo em ${selectedAsset.name}. Nível de risco: ${config.riskLevel.toUpperCase()}.`,
          type: 'info'
        }
      ]);

      const simulateTradingProcess = () => {
        // Step 1: Analysing
        analyseTimer = setTimeout(() => {
          const tStr1 = new Date().toLocaleTimeString();
          setLogs(prev => [
            ...prev,
            {
              id: `log-analysing-${Date.now()}`,
              timestamp: tStr1,
              message: `[${selectedAsset.id}] Analisando cruzamento de médias e oscilador RSI (tabela estocástica favorável)...`,
              type: 'info'
            }
          ]);
          
          // Step 2: Signal Generation
          tradeTimer = setTimeout(() => {
            const direction = Math.random() > 0.45 ? 'CALL' : 'PUT';
            const payout = selectedAsset.standardPayout;
            const size = config.tradeAmount;
            const tStr2 = new Date().toLocaleTimeString();
            
            // Add BUY/SELL indicator to last candle for visualization
            setCandles(prevCandles => {
              if (prevCandles.length === 0) return prevCandles;
              const nextC = [...prevCandles];
              nextC[nextC.length - 1] = {
                ...nextC[nextC.length - 1],
                indicator: direction === 'CALL' ? 'buy' : 'sell'
              };
              return nextC;
            });

            setLogs(prev => [
              ...prev,
              {
                id: `log-signaled-${Date.now()}`,
                timestamp: tStr2,
                message: `🎯 ORDEM ENVIADA: Sinal de ${direction.toUpperCase()} em ${selectedAsset.name}. Executando lote de $${size.toFixed(2)} segundos sem delay.`,
                type: 'info'
              }
            ]);

            // Add new active signal in signals panel
            const newSignalId = `sig-dyn-${Date.now()}`;
            setSignals(prev => [
              {
                id: newSignalId,
                asset: selectedAsset.id.replace('_', '/').replace('_OTC', ' (OTC)'),
                direction,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                expiry: `${config.expiryTime} Min`,
                assertiveness: Number((85 + Math.random() * 10).toFixed(1)),
                status: 'active'
              },
              ...prev.slice(0, 4)
            ]);

            // Step 3: Trade result evaluation
            setTimeout(() => {
              const winChance = config.riskLevel === 'conservative' ? 0.90 : config.riskLevel === 'moderate' ? 0.82 : 0.72;
              const isWin = Math.random() < winChance;
              const profitAmount = isWin ? size * payout : -size;
              const tStr3 = new Date().toLocaleTimeString();
              
              setLogs(prev => [
                ...prev,
                {
                  id: `log-evaluated-${Date.now()}`,
                  timestamp: tStr3,
                  message: isWin 
                    ? `🎉 VITÓRIA! Operação em ${selectedAsset.name} fechou WIN. Retorno: +$${(size * payout).toFixed(2)} (Payout ${payout * 100}%)`
                    : `🔴 LOSS: Operação em ${selectedAsset.name} fechou infelizmente em perda (-$${size.toFixed(2)}).`,
                  type: isWin ? 'trade-win' : 'trade-loss'
                }
              ]);

              // Update dynamic signal state in panel
              setSignals(prev => prev.map(sig => 
                sig.id === newSignalId ? { ...sig, status: isWin ? 'win' : 'loss' } : sig
              ));

              // Update statistics and broker balance
              const currentBalance = connection.balance;
              const nextBalance = currentBalance + profitAmount;
              updateBalance(nextBalance);

              setStats(prev => {
                const total = prev.totalTrades + 1;
                const wins = prev.wins + (isWin ? 1 : 0);
                const losses = prev.losses + (isWin ? 0 : 1);
                const winRate = Number(((wins / total) * 100).toFixed(1));
                
                return {
                  dailyProfit: prev.dailyProfit + profitAmount,
                  winRate,
                  totalTrades: total,
                  wins,
                  losses,
                  currentStreak: isWin ? prev.currentStreak + 1 : 0
                };
              });

              // Recursive start for next signals at automated schedule
              if (config.isActive) {
                simulateTradingProcess();
              }

            }, 4500); // 4.5 seconds execution simulation duration

          }, 4000); // 4 seconds analysis waiting duration
        }, 3000); // 3 seconds scan market period
      };

      simulateTradingProcess();
    } else {
      // Bot Paused
      const timeStr = new Date().toLocaleTimeString();
      setLogs(prev => [
        ...prev,
        {
          id: `log-paused-${Date.now()}`,
          timestamp: timeStr,
          message: 'STATUS: Robô colocado em modo STANDBY (Pausado). Aguardando novas ordens do usuário.',
          type: 'warning'
        }
      ]);
    }

    return () => {
      clearTimeout(tradeTimer);
      clearTimeout(analyseTimer);
    };
  }, [config.isActive, selectedAssetId]);

  // Handle active log view filter
  const filteredLogs = logs.filter(log => {
    if (selectedLogType === 'all') return true;
    if (selectedLogType === 'trades') return log.type === 'trade-win' || log.type === 'trade-loss';
    if (selectedLogType === 'errors') return log.type === 'error' || log.type === 'warning';
    return true;
  });

  const activePayout = selectedAsset.standardPayout;

  // Render Candle helper styling
  const maxCandleClose = Math.max(...candles.map(c => Math.max(c.open, c.close)));
  const minCandleClose = Math.min(...candles.map(c => Math.min(c.open, c.close)));
  const candleRange = maxCandleClose - minCandleClose || 0.001;

  // Scale calculations for beautiful candle layout in SVGs
  const getCandleSvgCoords = (candle: Candle, index: number, total: number) => {
    const chartHeight = 160;
    const padding = 15;
    const availableHeight = chartHeight - padding * 2;
    const columnWidth = 100 / total;
    const x = index * columnWidth + columnWidth / 2;
    
    // Scale prices to percent
    const scale = (val: number) => {
      const percentage = (val - minCandleClose) / candleRange;
      return chartHeight - padding - percentage * availableHeight;
    };

    const yOpen = scale(candle.open);
    const yClose = scale(candle.close);
    const yHigh = scale(candle.high);
    const yLow = scale(candle.low);
    const bodyHeight = Math.max(Math.abs(yOpen - yClose), 2);
    const yBody = Math.min(yOpen, yClose);
    const isBull = candle.close >= candle.open;

    return { x, yOpen, yClose, yHigh, yLow, yBody, bodyHeight, isBull };
  };

  return (
    <div className="bg-[#0b0e17] text-slate-100 min-h-screen py-6 px-4 sm:px-6">
      
      {/* Upper info banners */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-stretch justify-between mb-6">
        <div className="flex-1 bg-[#101526] border border-slate-800/80 p-4 rounded-2xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl flex items-center justify-center border ${
              config.isActive 
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                : 'bg-amber-500/10 border-amber-500/30 text-amber-500'
            }`}>
              <Activity className={`w-5 h-5 ${config.isActive ? 'animate-pulse' : ''}`} />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 font-semibold block uppercase tracking-wide">Status Geral do Robô</span>
              <span className="text-sm font-black text-slate-100 flex items-center gap-1.5 uppercase">
                {config.isActive ? (
                  <>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    Ativo operando
                  </>
                ) : 'Pausado / Standby'}
              </span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              id="dashboard_toggle_bot_btn"
              onClick={() => setConfig(prev => ({ ...prev, isActive: !prev.isActive }))}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-2 shadow-md ${
                config.isActive
                  ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-600/10'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/10'
              }`}
            >
              {config.isActive ? (
                <>
                  <Pause className="w-4 h-4 fill-current" /> Pausar Robô
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current animate-bounce-horizontal" /> Ativar Robô
                </>
              )}
            </button>
          </div>
        </div>

        {/* Current status / free license indicators */}
        <div className="bg-[#101526] border border-slate-800/80 p-4 rounded-2xl flex items-center gap-3">
          <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400 shrink-0">
            <BadgeCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-semibold block uppercase tracking-wide">Licença de Usuário</span>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-100">Standard Elorox</span>
              <span className="px-1.5 py-0.5 text-[8px] sm:text-[9px] uppercase font-bold text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 rounded">
                100% Grátis & Ativa
              </span>
            </div>
            <p className="text-[10px] text-slate-500">Valor Pago: R$ 0,00 (Nenhuma taxa)</p>
          </div>
        </div>
      </div>

      {/* Main Grid statistics layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        
        {/* Metric 1: Daily profit */}
        <div className="bg-[#101526] border border-slate-800 p-4 rounded-2xl shadow-md">
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Resultado (Hoje)</span>
            <div className={`p-1.5 rounded-lg text-xs font-semibold flex items-center ${
              stats.dailyProfit >= 0 ? 'bg-emerald-950/20 text-emerald-400' : 'bg-red-950/20 text-red-400'
            }`}>
              {stats.dailyProfit >= 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
              {((stats.dailyProfit / connection.balance) * 100).toFixed(1)}%
            </div>
          </div>
          <div className="mt-2.5">
            <span className={`text-2xl font-display font-black tracking-tight ${
              stats.dailyProfit >= 0 ? 'text-emerald-400' : 'text-red-400'
            }`}>
              {stats.dailyProfit >= 0 ? '+' : ''}${stats.dailyProfit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Operações líquidas de hoje</span>
          </div>
        </div>

        {/* Metric 2: Win Rate */}
        <div className="bg-[#101526] border border-slate-800 p-4 rounded-2xl shadow-md">
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Assertividade Geral</span>
            <span className="text-[10px] bg-indigo-950/30 border border-indigo-800/25 text-indigo-300 px-2 py-0.5 rounded font-bold">
              Meta 85%
            </span>
          </div>
          <div className="mt-2.5">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-display font-black tracking-tight text-white">{stats.winRate}%</span>
              <span className="text-[11px] text-slate-400 font-bold">({stats.wins}W / {stats.losses}L)</span>
            </div>
            <span className="text-[10px] text-slate-500 block mt-0.5">Sucesso de ordens automatizadas</span>
          </div>
        </div>

        {/* Metric 3: Streak */}
        <div className="bg-[#101526] border border-slate-800 p-4 rounded-2xl shadow-md">
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Streak Consecutivo</span>
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          </div>
          <div className="mt-2.5">
            <span className="text-2xl font-display font-black tracking-tight text-emerald-400">
              {stats.currentStreak} ON FIRE
            </span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Operações bem-sucedidas seguidas</span>
          </div>
        </div>

        {/* Metric 4: Broker Balance */}
        <div className="bg-[#101526] border border-slate-800 p-4 rounded-2xl shadow-md">
          <div className="flex justify-between items-start">
            <span className="text-[10px] text-slate-300 font-bold uppercase tracking-wider">SALDO {connection.broker.toUpperCase()}</span>
            <span className="px-1.5 py-0.5 text-[8px] bg-slate-800 text-slate-300 uppercase rounded font-extrabold select-none">
              {connection.accountType}
            </span>
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <div>
              <span className="text-2xl font-display font-black tracking-tight text-indigo-400">
                ${connection.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Sua margem operativa real</span>
            </div>
            <button
              onClick={() => setIsDepositModalOpen(true)}
              id="dashboard_add_banca_btn"
              className="p-1 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] flex items-center gap-1 transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Depósito
            </button>
          </div>
        </div>

      </div>

      {/* Main Console section split layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Col 1: Parameter Adjustments Dashboard form (cols-4) */}
        <div className="lg:col-span-4 bg-[#101526] border border-slate-800/80 rounded-2xl p-5 shadow-lg space-y-5" id="parameter_column">
          <h3 className="text-sm font-sans font-bold text-slate-200 uppercase tracking-widest pb-3.5 border-b border-slate-800 flex items-center gap-2">
            <Settings className="w-4 h-4 text-blue-500" /> Configuração do Robô
          </h3>

          {/* Selector 1: Active Asset Choice */}
          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-bold block uppercase tracking-wide">Ativo Mercadológico:</label>
            <div className="relative">
              <select
                id="bot_asset_select"
                value={selectedAssetId}
                onChange={(e) => setSelectedAssetId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 font-bold text-xs py-2.5 px-3 rounded-xl focus:outline-none focus:border-blue-500 cursor-pointer appearance-none"
              >
                {ASSETS.map((asset) => (
                  <option key={asset.id} value={asset.id} className="bg-slate-900 border-none px-2 font-semibold">
                    {asset.name} ({(asset.standardPayout * 100).toFixed(0)}% Payout)
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                <ChevronDown className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Setting 2: Trade Amount input */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-bold block uppercase tracking-wide">Valor da Entrada ($):</label>
              <input
                type="number"
                id="bot_trade_amount_input"
                min="1"
                max="1000"
                value={config.tradeAmount}
                onChange={(e) => setConfig(prev => ({ ...prev, tradeAmount: Number(e.target.value) }))}
                className="w-full bg-slate-950 border border-slate-800 text-slate-250 font-bold text-xs p-2.5 rounded-xl text-center focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            {/* Setting 3: Martingale choices */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-bold block uppercase tracking-wide">Martingale (Nível):</label>
              <div className="relative">
                <select
                  id="bot_martingale_select"
                  value={config.martingaleSteps}
                  onChange={(e) => setConfig(prev => ({ ...prev, martingaleSteps: Number(e.target.value) as 0 | 1 | 2 }))}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 font-bold text-xs p-2.5 rounded-xl text-center focus:outline-none focus:border-blue-500 appearance-none cursor-pointer"
                >
                  <option value="0">Sem Martingale (M0)</option>
                  <option value="1">1 Nível (Gale 1)</option>
                  <option value="2">2 Níveis (Gale 2)</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                  <ChevronDown className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Setting 4: Stop Profit target */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-bold block uppercase tracking-wide">Meta Take Profit ($):</label>
              <input
                type="number"
                id="bot_take_profit_input"
                min="5"
                max="5000"
                value={config.takeProfit}
                onChange={(e) => setConfig(prev => ({ ...prev, takeProfit: Number(e.target.value) }))}
                className="w-full bg-slate-950 border border-slate-800 text-slate-250 font-bold text-xs p-2.5 rounded-xl text-center focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            {/* Setting 5: Stop Loss limits */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-bold block uppercase tracking-wide">Limite Stop Loss ($):</label>
              <input
                type="number"
                id="bot_stop_loss_input"
                min="5"
                max="2500"
                value={config.stopLoss}
                onChange={(e) => setConfig(prev => ({ ...prev, stopLoss: Number(e.target.value) }))}
                className="w-full bg-slate-950 border border-slate-800 text-slate-250 font-bold text-xs p-2.5 rounded-xl text-center focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Setting 6: Risk profile choices */}
          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-bold block uppercase tracking-wide">Modo de Risco Operacional:</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                id="risk_level_conservative"
                onClick={() => setConfig(prev => ({ ...prev, riskLevel: 'conservative' }))}
                className={`py-2 px-1 rounded-xl font-bold text-[10px] text-center transition-all cursor-pointer ${
                  config.riskLevel === 'conservative'
                    ? 'bg-emerald-600/15 border border-emerald-500 text-emerald-300'
                    : 'bg-slate-950/40 border border-slate-800/80 text-slate-500'
                }`}
              >
                Conservador
              </button>
              <button
                type="button"
                id="risk_level_moderate"
                onClick={() => setConfig(prev => ({ ...prev, riskLevel: 'moderate' }))}
                className={`py-2 px-1 rounded-xl font-bold text-[10px] text-center transition-all cursor-pointer ${
                  config.riskLevel === 'moderate'
                    ? 'bg-blue-600/15 border border-blue-500 text-blue-400'
                    : 'bg-slate-950/40 border border-slate-800/80 text-slate-500'
                }`}
              >
                Moderado
              </button>
              <button
                type="button"
                id="risk_level_aggressive"
                onClick={() => setConfig(prev => ({ ...prev, riskLevel: 'aggressive' }))}
                className={`py-2 px-1 rounded-xl font-bold text-[10px] text-center transition-all cursor-pointer ${
                  config.riskLevel === 'aggressive'
                    ? 'bg-rose-600/15 border border-rose-500 text-rose-400'
                    : 'bg-slate-950/40 border border-slate-800/80 text-slate-500'
                }`}
              >
                Agressivo
              </button>
            </div>
          </div>

          {/* Calculadora de Entrada de Risco */}
          <div className="bg-slate-950/70 border border-slate-850 rounded-xl p-3.5 space-y-3" id="risk_calculator_widget">
            <div className="flex justify-between items-center pb-2 border-b border-slate-900">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" /> Calculadora de Gestão
              </span>
              <span className="text-[9px] text-slate-500 font-medium">Prevenir Over-Leverage</span>
            </div>

            {/* Simulated Balance Adjustment */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wide">Saldo para Cálculo ($):</label>
                {calcBalance !== connection.balance && (
                  <button
                    type="button"
                    onClick={() => setCalcBalance(connection.balance)}
                    className="text-[9px] text-indigo-400 hover:text-indigo-350 font-bold transition-all cursor-pointer"
                  >
                    Usar Saldo Real
                  </button>
                )}
              </div>
              <input
                type="number"
                min="1"
                value={calcBalance}
                onChange={(e) => setCalcBalance(Math.max(0, Number(e.target.value)))}
                className="w-full bg-[#101526] border border-slate-850 text-slate-200 font-bold text-xs px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Calculations & Recommendation */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Risco Sugerido:</span>
                <span className="font-semibold text-slate-350">
                  {config.riskLevel === 'conservative' ? '1% (Conservador - Seguro)' : 
                   config.riskLevel === 'moderate' ? '3% (Moderado - Controlado)' : 
                   '5% (Agressivo - Elevado)'}
                </span>
              </div>
              
              <div className="bg-[#101526]/80 border border-slate-900 rounded-lg p-2.5 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-slate-500 block uppercase font-bold">Entrada Recomendada</span>
                  <span className="text-xs font-bold text-emerald-400 font-mono">
                    ${Math.max(1, Math.round(calcBalance * (
                      config.riskLevel === 'conservative' ? 0.01 : 
                      config.riskLevel === 'moderate' ? 0.03 : 0.05
                    )))}
                  </span>
                </div>
                
                <button
                  type="button"
                  onClick={() => {
                    const rec = Math.max(1, Math.round(calcBalance * (
                      config.riskLevel === 'conservative' ? 0.01 : 
                      config.riskLevel === 'moderate' ? 0.03 : 0.05
                    )));
                    setConfig(prev => ({ ...prev, tradeAmount: rec }));
                  }}
                  className="bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-bold text-[10px] px-3 py-1.5 rounded-lg transition-all shadow cursor-pointer text-center"
                >
                  Aplicar Valor
                </button>
              </div>
            </div>

            {/* Visualização de Drawdown Rebaixamento */}
            <div className="bg-[#101526]/50 border border-slate-900 rounded-xl p-2.5 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-bold text-slate-300 uppercase tracking-wider">
                  Projeção de Rebaixamento (Drawdown)
                </span>
                <span className="text-[8px] text-slate-500 font-medium">Consecutivo</span>
              </div>
              
              <div className="space-y-1.5">
                {[1, 2, 3, 5].map((multiplier) => {
                  const potentialLoss = config.tradeAmount * multiplier;
                  const drawdownPercent = calcBalance > 0 ? (potentialLoss / calcBalance) * 100 : 0;
                  const clampedWidth = Math.min(100, drawdownPercent);
                  
                  // Color scale based on risk depth
                  let barColorClass = "bg-emerald-500/80";
                  let textColorClass = "text-emerald-400";
                  
                  if (drawdownPercent > 25) {
                    barColorClass = "bg-rose-500/80";
                    textColorClass = "text-rose-400";
                  } else if (drawdownPercent > 12) {
                    barColorClass = "bg-amber-500/80";
                    textColorClass = "text-amber-400";
                  } else if (drawdownPercent > 5) {
                    barColorClass = "bg-blue-500/80";
                    textColorClass = "text-blue-400";
                  }

                  return (
                    <div key={multiplier} className="space-y-0.5">
                      <div className="flex justify-between items-center text-[9px] font-mono">
                        <span className="text-slate-400 flex items-center gap-1">
                          <span className="w-1 h-1 rounded-full bg-slate-750"></span>
                          {multiplier}x {multiplier === 1 ? 'Perda' : 'Perdas Consecutivas'}
                        </span>
                        <span className="text-slate-500">
                          ${potentialLoss} <span className={`font-bold ml-1 ${textColorClass}`}>({drawdownPercent.toFixed(1)}%)</span>
                        </span>
                      </div>
                      <div className="w-full bg-slate-950 h-1 rounded-full overflow-hidden flex border border-slate-900 font-sans">
                        <motion.div 
                          className={`h-full rounded-full ${barColorClass}`} 
                          initial={{ width: 0 }}
                          animate={{ width: `${clampedWidth}%` }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Safety Indicator Gauge / Warnings */}
            {(() => {
              const currentRiskPercent = connection.balance > 0 
                ? (config.tradeAmount / connection.balance) * 100 
                : 0;
              
              let gaugeColorClass = "bg-emerald-500";
              let statusLabel = "Gestão Saudável";
              let textWarning = "Valor seguro com risco controlado (< 3%). Perfeito para conservar banca e crescer consistentemente.";
              let bgBoxClass = "bg-emerald-950/10 border-emerald-900/30 text-emerald-400";

              if (currentRiskPercent > 10) {
                gaugeColorClass = "bg-rose-500 animate-pulse";
                statusLabel = "ALAVANCAGEM EXTREMA";
                textWarning = "Atenção: Você está arriscando mais de 10% do seu saldo atual nesta operação! Alto risco de quebra da banca em sequência de loss.";
                bgBoxClass = "bg-rose-950/20 border-rose-900/40 text-rose-300";
              } else if (currentRiskPercent > 5) {
                gaugeColorClass = "bg-amber-500";
                statusLabel = "Risco Elevado";
                textWarning = "Alavancagem acima do limite seguro (> 5%). Risco de rebaixamento de saldo acelerado se houver instabilidade no mercado.";
                bgBoxClass = "bg-amber-950/20 border-amber-900/30 text-amber-300";
              } else if (currentRiskPercent > 3) {
                gaugeColorClass = "bg-blue-500";
                statusLabel = "Moderação Moderada";
                textWarning = "Valor aceitável (3% a 5% do saldo). Certifique-se de manter os stops ativados.";
                bgBoxClass = "bg-blue-950/25 border-blue-900/30 text-blue-300";
              }

              return (
                <div className={`p-2 rounded-lg border text-[10px] leading-relaxed space-y-1.5 transition-colors ${bgBoxClass}`}>
                  <div className="flex justify-between items-center font-bold">
                    <span className="uppercase tracking-wider">Status de Risco:</span>
                    <span className="font-mono text-[9px] px-1 bg-black/30 rounded">
                      {currentRiskPercent.toFixed(1)}% do Saldo Real
                    </span>
                  </div>
                  
                  {/* Visual mini-bar */}
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-900">
                    <div 
                      className={`h-full transition-all duration-300 ${gaugeColorClass}`} 
                      style={{ width: `${Math.min(100, currentRiskPercent * 5)}%` }} // Scaled for better view
                    />
                  </div>
                  
                  <div className="flex items-start gap-1">
                    <span className="font-bold shrink-0">{statusLabel}:</span>
                    <span className="text-[9px] text-slate-300">{textWarning}</span>
                  </div>
                </div>
              );
            })()}
          </div>

          <div className="pt-2">
            <div className="p-3 bg-blue-950/20 border border-blue-900/45 rounded-xl text-[10px] text-slate-400 leading-relaxed">
              <span className="font-bold text-slate-200 block mb-1 uppercase tracking-wider">Como as estratégias atuam?</span>
              Nossa inteligência roda em nuvem. No perfil Conservador, ela monitora canais de exaustão e executa ordens somente se a assertividade estimada ultrapassar 90%. No perfil Agressivo o volume é mais alto.
            </div>
          </div>
        </div>

        {/* Col 2: Live Graphic & Terminal streaming (cols-5) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Candle Graph Box */}
          <div className="bg-[#101526] border border-slate-800/80 rounded-2xl p-4 shadow-lg">
            <div className="flex items-center justify-between pb-3 border-b border-slate-850">
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-xs text-white uppercase tracking-wider">{selectedAsset.id.replace('_', ' ')}</span>
                <span className="text-[10px] text-slate-450 uppercase animate-pulse flex items-center gap-1.5 px-1.5 py-0.5 bg-slate-800 border border-slate-700/50 rounded text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
                  Live Feed
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-right">
                <span className={`font-mono text-sm font-black transition-colors ${
                  candleDirection === 'up' ? 'text-emerald-400' : candleDirection === 'down' ? 'text-red-400' : 'text-slate-300'
                }`}>
                  {tickerPrice.toFixed(5)}
                </span>
                <span className="text-[10px] text-slate-400 border-l border-slate-800 pl-2">
                  Próxima vela: <strong className="text-white font-mono">{countdown}s</strong>
                </span>
              </div>
            </div>

            {/* Candle SVG Drawing canvas */}
            <div className="relative mt-4 bg-slate-950 border border-slate-900 rounded-xl h-44 flex items-center justify-center p-2 text-slate-600 shadow-inner overflow-hidden">
              
              {/* Horizontal gridlines */}
              <div className="absolute inset-x-0 top-1/4 border-t border-slate-900/60 pointer-events-none" />
              <div className="absolute inset-x-0 top-2/4 border-t border-slate-900/60 pointer-events-none" />
              <div className="absolute inset-x-0 top-3/4 border-t border-slate-900/60 pointer-events-none" />

              {candles.length > 0 ? (
                <svg className="w-full h-full" id="trading_candle_svg">
                  {/* Map Candles */}
                  {candles.map((candle, idx) => {
                    const coords = getCandleSvgCoords(candle, idx, candles.length);
                    const isLast = idx === candles.length - 1;
                    
                    return (
                      <g key={idx}>
                        {/* Shadow line (wick) */}
                        <line
                          x1={`${coords.x}%`}
                          y1={coords.yHigh}
                          x2={`${coords.x}%`}
                          y2={coords.yLow}
                          stroke={coords.isBull ? '#10b981' : '#f43f5e'}
                          strokeWidth="1.5"
                        />
                        {/* Body */}
                        <rect
                          x={`${coords.x - 1.25}%`}
                          y={coords.yBody}
                          width="2.5%"
                          height={coords.bodyHeight}
                          fill={coords.isBull ? '#10b981' : '#f43f5e'}
                          className={isLast ? 'animate-pulse' : ''}
                        />

                        {/* Signals overlays */}
                        {candle.indicator === 'buy' && (
                          <g>
                            <polygon
                              points={`${coords.x},${coords.yLow + 12} ${coords.x - 4},${coords.yLow + 20} ${coords.x + 4},${coords.yLow + 20}`}
                              fill="#10b981"
                            />
                            <text
                              x={`${coords.x}%`}
                              y={coords.yLow + 28}
                              fontSize="8"
                              fontWeight="black"
                              fill="#10b981"
                              textAnchor="middle"
                            >
                              CALL
                            </text>
                          </g>
                        )}

                        {candle.indicator === 'sell' && (
                          <g>
                            <polygon
                              points={`${coords.x},${coords.yHigh - 12} ${coords.x - 4},${coords.yHigh - 20} ${coords.x + 4},${coords.yHigh - 20}`}
                              fill="#f43f5e"
                            />
                            <text
                              x={`${coords.x}%`}
                              y={coords.yHigh - 24}
                              fontSize="8"
                              fontWeight="black"
                              fill="#f43f5e"
                              textAnchor="middle"
                            >
                              PUT
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </svg>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <RefreshCw className="w-6 h-6 animate-spin text-slate-600" />
                  <span className="text-[10px] font-bold">Iniciando Gráfico...</span>
                </div>
              )}
            </div>
            
            <div className="mt-2.5 flex items-center justify-between text-[9px] text-slate-500 font-medium px-1">
              <span>{candles[0]?.time || 'Aguardando'}</span>
              <span>Visualização do Mercado em Tempo Real</span>
              <span>{candles[candles.length - 1]?.time || 'Sincronizado'}</span>
            </div>
          </div>

          {/* Terminal Console log streams */}
          <div className="bg-[#101526] border border-slate-800/80 rounded-2xl p-4 shadow-lg space-y-3 flex flex-col justify-between" id="terminal_box">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-850 pb-2 gap-2" id="console_tabs">
              <span className="text-xs font-sans font-bold text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
                <TerminalIcon className="w-4 h-4 text-emerald-400" /> Console de Operações
              </span>

              <div className="flex gap-1 bg-slate-950 p-0.5 border border-slate-800 rounded-lg text-[9px] font-semibold">
                <button
                  type="button"
                  id="tab_all_logs"
                  onClick={() => setSelectedLogType('all')}
                  className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                    selectedLogType === 'all' ? 'bg-slate-800 text-white font-black' : 'text-slate-500'
                  }`}
                >
                  Geral
                </button>
                <button
                  type="button"
                  id="tab_trade_logs"
                  onClick={() => setSelectedLogType('trades')}
                  className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                    selectedLogType === 'trades' ? 'bg-slate-800 text-white font-black' : 'text-slate-500'
                  }`}
                >
                  Sinais
                </button>
                <button
                  type="button"
                  id="tab_error_logs"
                  onClick={() => setSelectedLogType('errors')}
                  className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                    selectedLogType === 'errors' ? 'bg-slate-800 text-white font-black' : 'text-slate-500'
                  }`}
                >
                  Alertas
                </button>
              </div>
            </div>

            {/* Log streams terminal wrapper */}
            <div 
              ref={terminalRef}
              className="w-full bg-slate-950 border border-slate-900 rounded-xl p-3 font-mono text-[10px] leading-relaxed text-slate-300 h-56 overflow-y-auto space-y-2 relative shadow-inner"
            >
              {filteredLogs.map((log) => (
                <div key={log.id} className="border-b border-slate-900 pb-1.5 last:border-0 hover:bg-slate-900/20 px-1 rounded-sm">
                  <span className="text-slate-500 font-medium select-none text-[9px] mr-1.5">[{log.timestamp}]</span>
                  
                  {log.type === 'success' ? (
                    <span className="text-emerald-400 font-semibold">{log.message}</span>
                  ) : log.type === 'trade-win' ? (
                    <span className="text-emerald-400 font-bold bg-emerald-950/25 px-1 rounded border border-emerald-850/40 inline-block">{log.message}</span>
                  ) : log.type === 'trade-loss' ? (
                    <span className="text-rose-455 font-bold bg-rose-950/20 px-1 rounded border border-rose-900/30 inline-block text-rose-300">{log.message}</span>
                  ) : log.type === 'warning' ? (
                    <span className="text-amber-500 font-semibold">{log.message}</span>
                  ) : log.type === 'error' ? (
                    <span className="text-rose-500 font-bold">{log.message}</span>
                  ) : (
                    <span className="text-slate-300">{log.message}</span>
                  )}
                </div>
              ))}
            </div>
            
            <div className="text-[10px] text-slate-500 text-center flex items-center justify-center gap-1.5 mt-1 select-none">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Nuvem Conectada de Alta Velocidade (Nulo atraso)</span>
            </div>
          </div>

        </div>

        {/* Col 3: Upcoming Signals Tracker & Onboarding Deposit Guide (cols-3) */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Signal Cards list */}
          <div className="bg-[#101526] border border-slate-800/80 rounded-2xl p-4 shadow-md space-y-3.5" id="upcoming_signals_panel">
            <h3 className="text-xs font-sans font-bold text-slate-200 uppercase tracking-widest pb-2.5 border-b border-slate-850 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-cyan-400" /> Sinais da Nuvem
            </h3>

            <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {signals.map((sig) => (
                  <motion.div 
                    key={sig.id}
                    layout
                    initial={{ opacity: 0, x: -30, scale: 0.95 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 30, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    className="bg-slate-950 border border-slate-900 rounded-xl p-3 flex justify-between items-center transition-all hover:bg-slate-900/30"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-200">{sig.asset}</span>
                        <span className="text-[9px] text-slate-500 bg-slate-900 rounded px-1">{sig.expiry}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className={`text-[10px] uppercase font-mono font-black ${
                          sig.direction === 'CALL' ? 'text-emerald-400' : 'text-red-400'
                        }`}>
                          {sig.direction === 'CALL' ? 'CALL (COMPRA)' : 'PUT (VENDA)'}
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium">@{sig.time}</span>
                      </div>
                    </div>

                    <div className="text-right flex flex-col items-end gap-1">
                      {sig.status === 'win' ? (
                        <span className="text-[9px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-950/20 border border-emerald-800/40 px-1.5 py-0.5 rounded flex items-center gap-1 select-none">
                          <CheckCircle className="w-3 h-3 text-emerald-400" /> WIN (VITÓRIA)
                        </span>
                      ) : sig.status === 'loss' ? (
                        <span className="text-[9px] font-black uppercase tracking-wider text-rose-350 bg-rose-950/20 border border-rose-900/30 px-1.5 py-0.5 rounded flex items-center gap-1 text-rose-300 select-none">
                          <XCircle className="w-3 h-3" /> LOSS
                        </span>
                      ) : sig.status === 'active' ? (
                        <span className="text-[9px] font-black uppercase tracking-wide text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 px-1.5 py-0.5 rounded animate-pulse select-none">
                          EXECUTANDO...
                        </span>
                      ) : (
                        <span className="text-[9px] font-black uppercase tracking-wider text-amber-500 bg-amber-950/30 border border-amber-900/45 px-1.5 py-0.5 rounded select-none">
                          PENDENTE
                        </span>
                      )}
                      <span className="text-[9px] text-slate-400 font-semibold">{sig.assertiveness}% Assert.</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            
            <div className="text-[10px] text-center text-slate-400 leading-normal">
              Sinais calculados pelos servidores de nuvem de minuto em minuto.
            </div>
          </div>

          {/* Guidelines visual panel */}
          <div className="bg-gradient-to-tr from-[#11162b] to-[#161d36] border border-slate-800 rounded-2xl p-4.5 shadow-lg space-y-4">
            <h3 className="text-xs font-sans font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-400" /> Fluxograma Sem Mensalidade
            </h3>

            <div className="space-y-3.5 text-xs">
              <div className="flex gap-2.5">
                <div className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold shrink-0 text-[10px]">
                  1
                </div>
                <p className="text-slate-350 leading-relaxed">
                  <strong>Vincule a corretora</strong> no painel de conexão (Demo ou Real).
                </p>
              </div>

              <div className="flex gap-2.5">
                <div className="w-5 h-5 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold shrink-0 text-[10px]">
                  2
                </div>
                <p className="text-slate-350 leading-relaxed">
                  <strong>Efetue o depósito</strong> diretamente em sua própria conta para operar banca.
                </p>
              </div>

              <div className="flex gap-2.5">
                <div className="w-5 h-5 rounded-full bg-indigo-505/10 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold shrink-0 text-[10px]">
                  3
                </div>
                <p className="text-slate-350 leading-relaxed">
                  <strong>Defina sua estratégia</strong>, ative o robô e aproveite a assertividade nula delay.
                </p>
              </div>
            </div>

            <button
              type="button"
              id="dashboard_tutorial_deposito_btn"
              onClick={() => setIsDepositModalOpen(true)}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-2.5 px-4 rounded-xl text-center text-xs transition-all shadow-md shadow-emerald-500/5 active:scale-95 cursor-pointer block"
            >
              Guia de depósito corretora
            </button>
          </div>

        </div>

      </div>

      {/* Guide / Deposit modal instructions */}
      {isDepositModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in" id="deposit_guide_modal">
          <div className="bg-[#101526] border border-slate-800 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-5 relative">
            
            <button
              onClick={() => setIsDepositModalOpen(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              id="close_deposit_modal"
            >
              ✕
            </button>

            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-2xl">
                <CircleDollarSign className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-black text-lg text-white">Guia de Depósito & Banca Elorox</h4>
                <p className="text-xs text-slate-450 text-slate-400">Todo o capital depositado é integralmente de sua gestão</p>
              </div>
            </div>

            <div className="space-y-3.5 text-xs sm:text-sm text-slate-300 leading-normal">
              <p>
                No Elorox Mobile Web, <strong>os planos de subscrição são totalmente grátis de forma vitalícia</strong>. Seu único passo necessário para colocar o robô em produção real é capitalizar o seu saldo disponível inside o broker escolhido.
              </p>

              <div className="bg-slate-950 rounded-2xl p-4 border border-slate-850 space-y-2.5 text-xs">
                <div className="flex justify-between items-center text-xs py-1.5 border-b border-slate-900">
                  <span className="font-semibold text-slate-100 uppercase">Quotex PIX</span>
                  <span className="text-emerald-400 font-bold">Mínimo R$ 50 ($10) / Instantâneo</span>
                </div>
                <div className="flex justify-between items-center text-xs py-1.5 border-b border-slate-900">
                  <span className="font-semibold text-slate-100 uppercase">IQ Option PIX</span>
                  <span className="text-emerald-400 font-bold">Mínimo R$ 60 ($10) / Instantâneo</span>
                </div>
                <div className="flex justify-between items-center text-xs py-1.5">
                  <span className="font-semibold text-slate-100 uppercase">Pocket Option USDT</span>
                  <span className="text-emerald-400 font-bold">Mínimo $10 / Sem taxas</span>
                </div>
              </div>

              <div className="p-3 bg-blue-950/20 border border-blue-900/35 rounded-xl text-xs text-slate-400 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Importante:</strong> Nós não solicitamos nenhum pagamento em nosso site de assinaturas. Você faz o seu depósito diretamente de forma transparente usando os canais oficiais do seu próprio broker conectado.
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href="https://quotex.com"
                target="_blank"
                rel="noreferrer"
                id="modal_broker_real_deposit_link"
                className="bg-blue-600 hover:bg-blue-500 text-center font-bold text-xs py-3 rounded-xl transition-all cursor-pointer"
              >
                Abrir Plataquisa da Corretora Oficial
              </a>
              <button
                id="modal_close_btn_under"
                onClick={() => setIsDepositModalOpen(false)}
                className="bg-slate-900 hover:bg-slate-800 text-slate-350 text-center font-bold text-xs py-3 rounded-xl transition-all cursor-pointer border border-slate-805 border-slate-700/60"
              >
                Entendi e Voltar ao Console
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
