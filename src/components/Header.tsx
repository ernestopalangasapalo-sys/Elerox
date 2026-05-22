import { LayoutDashboard, Link2, HelpCircle, ShieldAlert, BadgeCheck, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BrokerConnection } from '../types';

interface HeaderProps {
  currentTab: string;
  setTab: (tab: string) => void;
  connection: BrokerConnection;
}

export default function Header({ currentTab, setTab, connection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0e1322]/90 backdrop-blur-md border-b border-slate-800/80 px-4 py-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo and Brand */}
        <div 
          className="flex items-center gap-3 cursor-pointer" 
          onClick={() => setTab('landing')}
          id="logo_container"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/10">
            <span className="font-display font-black text-xl text-white tracking-widest italic">E</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-black text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 text-transparent bg-clip-text">
                ELOROX
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] uppercase font-bold text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 rounded">
                Mobile Web
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium">Automação Inteligente de Opções</p>
          </div>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-1 bg-[#151c31] p-1 rounded-xl border border-slate-800/60" id="desktop_nav">
          <button
            id="nav_btn_landing"
            onClick={() => setTab('landing')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              currentTab === 'landing'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
            }`}
          >
            Apresentação
          </button>
          
          <button
            id="nav_btn_link"
            onClick={() => setTab('link')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              currentTab === 'link'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <Link2 className="w-4 h-4 text-cyan-400" />
            Vincular Corretora
          </button>

          <button
            id="nav_btn_dashboard"
            onClick={() => setTab('dashboard')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              currentTab === 'dashboard'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 text-emerald-400" />
            Vincular & Operar
          </button>
        </nav>

        {/* User Info / Subscription Badge */}
        <div className="hidden lg:flex items-center gap-4" id="header_user_info">
          <div className="flex flex-col items-end">
            <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 bg-emerald-950/20 border border-emerald-800/30 px-2.5 py-0.5 rounded-full">
              <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" />
              LOTE GRATUITO ATIVO
            </span>
            <span className="text-[10px] text-slate-400">Mensalidade: R$ 0,00</span>
          </div>

          <div className="h-8 w-[1px] bg-slate-800" />

          {/* Broker Status Indicators */}
          <div className="flex items-center gap-2">
            {connection.isConnected ? (
              <div className="flex items-center gap-2 bg-emerald-950/30 border border-emerald-800/40 px-3 py-1.5 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-slate-200 uppercase">
                  {connection.broker.replace('_', ' ')}
                </span>
                <span className="text-xs text-slate-400 border-l border-emerald-800/50 pl-2">
                  Demo
                </span>
                <span className="text-sm font-black text-emerald-400 ml-1">
                  ${connection.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            ) : (
              <div 
                onClick={() => setTab('link')}
                className="flex items-center gap-2 bg-rose-950/20 hover:bg-rose-950/40 cursor-pointer border border-rose-900/40 px-3 py-1.5 rounded-lg transition-colors"
              >
                <div className="w-2 h-2 rounded-full bg-rose-500" />
                <span className="text-xs font-semibold text-rose-300">NENHUMA CONEXÃO</span>
                <span className="text-[10px] text-slate-400 px-1 py-0.5 bg-slate-800 rounded">Vincule</span>
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Status for mobile */}
          {connection.isConnected && (
            <div className="bg-emerald-950/50 border border-emerald-800/40 px-2.5 py-1 rounded text-[11px] font-bold text-emerald-400">
              ${connection.balance.toFixed(0)}
            </div>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 duration-200 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg"
            id="mobile_menu_trigger"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-3 pt-3 border-t border-slate-800/60 pb-2 space-y-2" id="mobile_nav_menu">
          <button
            onClick={() => {
              setTab('landing');
              setIsOpen(false);
            }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              currentTab === 'landing' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            Apresentação Geral
          </button>
          <button
            onClick={() => {
              setTab('link');
              setIsOpen(false);
            }}
            className={`w-full text-left flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              currentTab === 'link' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Link2 className="w-4 h-4 text-cyan-400" />
            Vincular Corretora
          </button>
          <button
            onClick={() => {
              setTab('dashboard');
              setIsOpen(false);
            }}
            className={`w-full text-left flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              currentTab === 'dashboard' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 text-emerald-400" />
            Painel do Robô
          </button>

          <div className="pt-2 border-t border-slate-800/40 px-4 flex flex-col gap-1.5">
            <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
              <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" />
              LOTE SEM ASSINATURA ATIVO
            </span>
            <span className="text-[11px] text-slate-400">Disponibilidade: Imediata e vitalícia</span>
          </div>
        </div>
      )}
    </header>
  );
}
