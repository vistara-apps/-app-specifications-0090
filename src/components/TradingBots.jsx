import { useState } from 'react';
import { Bot, Play, Pause, Settings, TrendingUp } from 'lucide-react';

export default function TradingBots() {
  const [bots, setBots] = useState([
    {
      id: 1,
      name: 'Conservative Cycle',
      status: 'active',
      allocated: 0.5,
      profit: 0.08,
      risk: 1,
      trades: 24
    },
    {
      id: 2,
      name: 'Balanced Growth',
      status: 'active',
      allocated: 1.0,
      profit: 0.18,
      risk: 2,
      trades: 42
    },
    {
      id: 3,
      name: 'Aggressive Alpha',
      status: 'paused',
      allocated: 0.5,
      profit: 0.05,
      risk: 2,
      trades: 15
    }
  ]);

  const [showDeposit, setShowDeposit] = useState(false);
  const [depositAmount, setDepositAmount] = useState('');

  const toggleBot = (id) => {
    setBots(bots.map(bot => 
      bot.id === id 
        ? { ...bot, status: bot.status === 'active' ? 'paused' : 'active' }
        : bot
    ));
  };

  const handleDeposit = () => {
    if (depositAmount && parseFloat(depositAmount) >= 0.01) {
      alert(`Depositing ${depositAmount} ETH to QuantumVault\n1% fee: ${(parseFloat(depositAmount) * 0.01).toFixed(4)} ETH`);
      setShowDeposit(false);
      setDepositAmount('');
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">AI Trading Bots</h2>
          <p className="text-text-secondary text-sm sm:text-base">Automated cycle trading with 2% max risk</p>
        </div>
        <button
          onClick={() => setShowDeposit(true)}
          className="w-full sm:w-auto px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold shadow-button transition-all duration-250"
        >
          Deposit to Vault
        </button>
      </div>

      {/* Deposit Modal */}
      {showDeposit && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass-card rounded-lg p-6 sm:p-8 max-w-md w-full">
            <h3 className="text-xl sm:text-2xl font-bold mb-4">Deposit to QuantumVault</h3>
            <p className="text-sm text-text-secondary mb-6">
              Minimum: 0.01 ETH • Fee: 1% on deposit • Profit share: 10%
            </p>
            <input
              type="number"
              step="0.01"
              min="0.01"
              placeholder="Amount in ETH"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              className="w-full px-4 py-3 bg-surface border border-white/10 rounded-lg text-text mb-4 focus:outline-none focus:border-accent"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeposit(false)}
                className="flex-1 px-4 py-3 bg-surface hover:bg-surface/80 text-text rounded-lg font-semibold transition-all duration-250"
              >
                Cancel
              </button>
              <button
                onClick={handleDeposit}
                className="flex-1 px-4 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold shadow-button transition-all duration-250"
              >
                Deposit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bots Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {bots.map(bot => (
          <div key={bot.id} className="glass-card rounded-lg p-4 sm:p-6 hover:shadow-card transition-all duration-250">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold">{bot.name}</h3>
                  <span className={`text-xs sm:text-sm ${bot.status === 'active' ? 'text-success' : 'text-warning'}`}>
                    {bot.status === 'active' ? '● Active' : '○ Paused'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => toggleBot(bot.id)}
                className="p-2 hover:bg-surface rounded-lg transition-colors"
              >
                {bot.status === 'active' ? (
                  <Pause className="w-5 h-5 text-warning" />
                ) : (
                  <Play className="w-5 h-5 text-success" />
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs sm:text-sm text-text-secondary mb-1">Allocated</p>
                <p className="text-base sm:text-lg font-semibold">{bot.allocated} ETH</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-text-secondary mb-1">Profit</p>
                <p className="text-base sm:text-lg font-semibold text-success">+{bot.profit} ETH</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-text-secondary mb-1">Risk Level</p>
                <p className="text-base sm:text-lg font-semibold">{bot.risk}%</p>
              </div>
              <div>
                <p className="text-xs sm:text-sm text-text-secondary mb-1">Trades</p>
                <p className="text-base sm:text-lg font-semibold">{bot.trades}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 bg-surface hover:bg-surface/80 text-text rounded-lg text-sm font-semibold transition-all duration-250 flex items-center justify-center gap-2">
                <Settings className="w-4 h-4" />
                Configure
              </button>
              <button className="flex-1 px-4 py-2 bg-primary/20 hover:bg-primary/30 text-accent rounded-lg text-sm font-semibold transition-all duration-250 flex items-center justify-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Stats
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}