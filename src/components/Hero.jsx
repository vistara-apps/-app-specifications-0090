import { Sparkles, TrendingUp, Database, Wallet } from 'lucide-react';

export default function Hero() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      <div className="text-center mb-12 sm:mb-16">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6">
          <span className="gradient-text">Quantum Blockchain</span>
          <br />
          <span className="text-text">Simplified One Tap</span>
        </h1>
        <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-8">
          Automated, intelligent financial tools for passive income on Abstract Testnet
        </p>
        
        <div className="inline-block glass-card rounded-lg p-1">
          <div className="bg-surface/80 rounded-md px-4 sm:px-6 py-3 sm:py-4">
            <p className="text-sm sm:text-base text-accent font-semibold">
              Connect your wallet to get started
            </p>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <FeatureCard
          icon={<TrendingUp className="w-6 h-6 sm:w-8 sm:h-8" />}
          title="AI Trading Bots"
          description="Automated cycle trading with 2% max risk and 10% profit sharing"
        />
        <FeatureCard
          icon={<Database className="w-6 h-6 sm:w-8 sm:h-8" />}
          title="DeSci Contributions"
          description="Earn rewards by contributing compute and data to scientific research"
        />
        <FeatureCard
          icon={<Wallet className="w-6 h-6 sm:w-8 sm:h-8" />}
          title="Gasless Transactions"
          description="Native account abstraction via Abstract Global Wallet"
        />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="glass-card rounded-lg p-6 hover:shadow-card transition-all duration-250 group">
      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
        <div className="text-accent">{icon}</div>
      </div>
      <h3 className="text-lg sm:text-xl font-semibold mb-2">{title}</h3>
      <p className="text-sm sm:text-base text-text-secondary">{description}</p>
    </div>
  );
}