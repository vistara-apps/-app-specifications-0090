import { useState } from 'react';
import { Wallet, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';

export default function Portfolio() {
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');

  const portfolio = {
    totalBalance: 2.45,
    available: 0.95,
    invested: 1.50,
    rewards: 0.34
  };

  const transactions = [
    { type: 'deposit', amount: 1.0, fee: 0.01, time: '2024-01-15 14:30', status: 'confirmed' },
    { type: 'profit', amount: 0.12, fee: 0.012, time: '2024-01-15 10:15', status: 'confirmed' },
    { type: 'reward', amount: 0.05, fee: 0, time: '2024-01-14 18:45', status: 'confirmed' },
    { type: 'deposit', amount: 0.5, fee: 0.005, time: '2024-01-14 09:20', status: 'confirmed' }
  ];

  const handleWithdraw = () => {
    if (withdrawAmount && parseFloat(withdrawAmount) > 0) {
      const amount = parseFloat(withdrawAmount);
      const fee = amount * 0.01;
      const net = amount - fee;
      alert(`Withdrawing ${amount} ETH\n1% fee: ${fee.toFixed(4)} ETH\nYou receive: ${net.toFixed(4)} ETH`);
      setShowWithdraw(false);
      setWithdrawAmount('');
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">Portfolio</h2>
        <p className="text-text-secondary text-sm sm:text-base">Manage your assets and view transaction history</p>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <BalanceCard
          label="Total Balance"
          amount={portfolio.totalBalance}
          icon={<Wallet className="w-5 h-5 sm:w-6 sm:h-6" />}
          primary
        />
        <BalanceCard
          label="Available"
          amount={portfolio.available}
          icon={<ArrowDownRight className="w-5 h-5 sm:w-6 sm:h-6" />}
        />
        <BalanceCard
          label="Invested"
          amount={portfolio.invested}
          icon={<ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />}
        />
        <BalanceCard
          label="Total Rewards"
          amount={portfolio.rewards}
          icon={<Clock className="w-5 h-5 sm:w-6 sm:h-6" />}
        />
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <button
          onClick={() => setShowWithdraw(true)}
          className="flex-1 px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold shadow-button transition-all duration-250"
        >
          Withdraw
        </button>
        <button className="flex-1 px-6 py-3 bg-surface hover:bg-surface/80 text-text rounded-lg font-semibold transition-all duration-250">
          View on Explorer
        </button>
      </div>

      {/* Withdraw Modal */}
      {showWithdraw && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="glass-card rounded-lg p-6 sm:p-8 max-w-md w-full">
            <h3 className="text-xl sm:text-2xl font-bold mb-4">Withdraw Funds</h3>
            <p className="text-sm text-text-secondary mb-6">
              Available: {portfolio.available} ETH • Fee: 1%
            </p>
            <input
              type="number"
              step="0.01"
              max={portfolio.available}
              placeholder="Amount in ETH"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              className="w-full px-4 py-3 bg-surface border border-white/10 rounded-lg text-text mb-4 focus:outline-none focus:border-accent"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowWithdraw(false)}
                className="flex-1 px-4 py-3 bg-surface hover:bg-surface/80 text-text rounded-lg font-semibold transition-all duration-250"
              >
                Cancel
              </button>
              <button
                onClick={handleWithdraw}
                className="flex-1 px-4 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold shadow-button transition-all duration-250"
              >
                Withdraw
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transaction History */}
      <div className="glass-card rounded-lg p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-semibold mb-4">Transaction History</h3>
        <div className="space-y-3 sm:space-y-4">
          {transactions.map((tx, idx) => (
            <TransactionItem key={idx} {...tx} />
          ))}
        </div>
      </div>
    </div>
  );
}

function BalanceCard({ label, amount, icon, primary }) {
  return (
    <div className={`glass-card rounded-lg p-4 sm:p-6 ${primary ? 'ring-2 ring-primary/50' : ''}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
          <div className="text-accent">{icon}</div>
        </div>
      </div>
      <p className="text-xs sm:text-sm text-text-secondary mb-1">{label}</p>
      <p className="text-xl sm:text-2xl font-bold">{amount} ETH</p>
    </div>
  );
}

function TransactionItem({ type, amount, fee, time, status }) {
  const icons = {
    deposit: '💰',
    profit: '📈',
    reward: '🎁',
    withdraw: '💸'
  };

  const colors = {
    deposit: 'text-accent',
    profit: 'text-success',
    reward: 'text-warning',
    withdraw: 'text-error'
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 py-3 border-b border-white/5 last:border-0">
      <div className="flex items-center gap-3">
        <span className="text-xl sm:text-2xl">{icons[type]}</span>
        <div>
          <p className="text-sm sm:text-base font-medium capitalize">{type}</p>
          <p className="text-xs sm:text-sm text-text-secondary">{time}</p>
        </div>
      </div>
      <div className="text-right sm:text-left">
        <p className={`text-sm sm:text-base font-semibold ${colors[type]}`}>
          {type === 'withdraw' ? '-' : '+'}{amount} ETH
        </p>
        {fee > 0 && (
          <p className="text-xs text-text-secondary">Fee: {fee} ETH</p>
        )}
      </div>
    </div>
  );
}