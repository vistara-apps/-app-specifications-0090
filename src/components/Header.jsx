import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b border-white/10 backdrop-blur-sm bg-surface/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-effect">
              <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold gradient-text">Abstract AI</h1>
              <p className="text-xs text-text-secondary hidden sm:block">Financial Suite</p>
            </div>
          </div>
          
          <ConnectButton />
        </div>
      </div>
    </header>
  );
}