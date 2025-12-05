import { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, Activity, Users } from 'lucide-react';
import { useAccount } from 'wagmi';

export default function Dashboard() {
  const { address } = useAccount();
  const [stats, setStats] = useState({
    totalValue: 0,
    activeBots: 0,
    totalProfit: 0,
    desciContributions: 0
  });

  useEffect(() => {
    // Simulate loading stats
    const timer = setTimeout(() => {
      setStats({
        totalValue: 2.45,
        activeBots: 3,
        totalProfit: 0.34,
        desciContributions: 12
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [address]);

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">Dashboard</h2>
        <p className="text-text-secondary text-sm sm:text-base">Overview of your AI-powered portfolio</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          icon={<DollarSign className="w-5 h-5 sm:w-6 sm:h-6" />}
          label="Total Value"
          value={`${stats.totalValue} ETH`}
          change="+12.5%"
          positive={true}
        />
        <StatCard
          icon={<Activity className="w-5 h-5 sm:w-6 sm:h-6" />}
          label="Active Bots"
          value={stats.activeBots}
          change="3 running"
        />
        <StatCard
          icon={<TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />}
          label="Total Profit"
          value={`${stats.totalProfit} ETH`}
          change="+8.2%"
          positive={true}
        />
        <StatCard
          icon={<Users className="w-5 h-5 sm:w-6 sm:h-6" />}
          label="DeSci Projects"
          value={stats.desciContributions}
          change="Contributing"
        />
      </div>

      {/* Recent Activity */}
      <div className="glass-card rounded-lg p-4 sm:p-6">
        <h3 className="text-lg sm:text-xl font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3 sm:space-y-4">
          <ActivityItem
            type="trade"
            description="AI Bot executed profitable cycle"
            amount="+0.12 ETH"
            time="2 hours ago"
          />
          <ActivityItem
            type="desci"
            description="Contributed compute to Protein Folding"
            amount="+50 tokens"
            time="5 hours ago"
          />
          <ActivityItem
            type="deposit"
            description="Deposited to QuantumVault"
            amount="1.0 ETH"
            time="1 day ago"
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, change, positive }) {
  return (
    <div className="glass-card rounded-lg p-4 sm:p-6 hover:shadow-card transition-all duration-250">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
          <div className="text-accent">{icon}</div>
        </div>
        {change && (
          <span className={`text-xs sm:text-sm font-semibold ${positive ? 'text-success' : 'text-text-secondary'}`}>
            {change}
          </span>
        )}
      </div>
      <p className="text-xs sm:text-sm text-text-secondary mb-1">{label}</p>
      <p className="text-xl sm:text-2xl font-bold">{value}</p>
    </div>
  );
}

function ActivityItem({ type, description, amount, time }) {
  const icons = {
    trade: '📈',
    desci: '🔬',
    deposit: '💰'
  };

  return (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
      <div className="flex items-center gap-3">
        <span className="text-xl sm:text-2xl">{icons[type]}</span>
        <div>
          <p className="text-sm sm:text-base font-medium">{description}</p>
          <p className="text-xs sm:text-sm text-text-secondary">{time}</p>
        </div>
      </div>
      <span className="text-sm sm:text-base font-semibold text-accent">{amount}</span>
    </div>
  );
}