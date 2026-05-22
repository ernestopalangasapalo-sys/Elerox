import { useState, useEffect } from 'react';
import { BrokerConnection, BrokerType, AccountType } from './types';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import BrokerLink from './components/BrokerLink';
import TradingDashboard from './components/TradingDashboard';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('landing');
  const [connection, setConnection] = useState<BrokerConnection>({
    broker: 'quotex',
    accountType: 'demo',
    email: '',
    isConnected: false,
    balance: 0
  });

  // Handle successful broker linking
  const handleConnectSuccess = (connectionInfo: { 
    broker: BrokerType; 
    accountType: AccountType; 
    email: string; 
    balance: number 
  }) => {
    setConnection({
      broker: connectionInfo.broker,
      accountType: connectionInfo.accountType,
      email: connectionInfo.email,
      balance: connectionInfo.balance,
      isConnected: true
    });
  };

  // Handle broker disconnection
  const handleDisconnect = () => {
    setConnection({
      broker: 'quotex',
      accountType: 'demo',
      email: '',
      isConnected: false,
      balance: 0
    });
    setCurrentTab('landing');
  };

  // Helper inside active bot to increment or decrement funds on simulated gains
  const updateBalance = (newBalance: number) => {
    setConnection(prev => ({
      ...prev,
      balance: newBalance
    }));
  };

  return (
    <div className="min-h-screen bg-[#0c0f17] flex flex-col justify-between" id="app_root_container">
      <div>
        {/* Responsive Navbar Header */}
        <Header 
          currentTab={currentTab} 
          setTab={setCurrentTab} 
          connection={connection}
        />

        {/* Dynamic page view renderer */}
        <main>
          {currentTab === 'landing' && (
            <LandingPage setTab={setCurrentTab} />
          )}

          {currentTab === 'link' && (
            <BrokerLink 
              connection={connection} 
              onConnect={handleConnectSuccess} 
              onDisconnect={handleDisconnect}
              setTab={setCurrentTab}
            />
          )}

          {currentTab === 'dashboard' && (
            <TradingDashboard 
              connection={connection} 
              updateBalance={updateBalance} 
              setTab={setCurrentTab}
            />
          )}
        </main>
      </div>

      {/* Styled platform footer wrapper */}
      <footer className="bg-[#090b12] border-t border-slate-900/60 py-6 px-4 text-center text-xs text-slate-500 font-medium">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Elorox Mobile Web. Todos os direitos reservados. Licença 100% gratuita.</p>
          <div className="flex gap-4">
            <span className="hover:text-slate-400 cursor-pointer">Termos de Uso</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Política de Privacidade</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Aviso de Gestão de Risco</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
