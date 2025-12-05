import { useState } from 'react';
import { Microscope, Cpu, Database, Award } from 'lucide-react';

export default function DeSciProjects() {
  const [projects] = useState([
    {
      id: 1,
      name: 'Protein Folding AI',
      type: 'compute',
      reward: '50 tokens/hour',
      participants: 1247,
      progress: 68,
      icon: <Microscope className="w-5 h-5 sm:w-6 sm:h-6" />
    },
    {
      id: 2,
      name: 'Climate Data Analysis',
      type: 'data',
      reward: '100 tokens/GB',
      participants: 892,
      progress: 45,
      icon: <Database className="w-5 h-5 sm:w-6 sm:h-6" />
    },
    {
      id: 3,
      name: 'Drug Discovery ML',
      type: 'compute',
      reward: '75 tokens/hour',
      participants: 2103,
      progress: 82,
      icon: <Cpu className="w-5 h-5 sm:w-6 sm:h-6" />
    }
  ]);

  const [contributions, setContributions] = useState([
    { project: 'Protein Folding AI', hours: 24, earned: 1200 },
    { project: 'Climate Data Analysis', data: '5 GB', earned: 500 }
  ]);

  const handleContribute = (projectId) => {
    alert('Contribution started! Your resources are now being used for scientific research.');
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold mb-2">DeSci Projects</h2>
        <p className="text-text-secondary text-sm sm:text-base">Contribute to decentralized science and earn rewards</p>
      </div>

      {/* My Contributions */}
      <div className="glass-card rounded-lg p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
          <h3 className="text-lg sm:text-xl font-semibold">My Contributions</h3>
        </div>
        <div className="space-y-3">
          {contributions.map((contrib, idx) => (
            <div key={idx} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 py-3 border-b border-white/5 last:border-0">
              <div>
                <p className="text-sm sm:text-base font-medium">{contrib.project}</p>
                <p className="text-xs sm:text-sm text-text-secondary">
                  {contrib.hours ? `${contrib.hours} hours` : contrib.data}
                </p>
              </div>
              <span className="text-sm sm:text-base font-semibold text-accent">+{contrib.earned} tokens</span>
            </div>
          ))}
        </div>
      </div>

      {/* Available Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {projects.map(project => (
          <div key={project.id} className="glass-card rounded-lg p-4 sm:p-6 hover:shadow-card transition-all duration-250">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                  <div className="text-accent">{project.icon}</div>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold">{project.name}</h3>
                  <span className="text-xs sm:text-sm text-text-secondary capitalize">{project.type}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Reward</span>
                <span className="font-semibold text-accent">{project.reward}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Participants</span>
                <span className="font-semibold">{project.participants.toLocaleString()}</span>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-text-secondary">Progress</span>
                  <span className="font-semibold">{project.progress}%</span>
                </div>
                <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => handleContribute(project.id)}
              className="w-full px-4 py-3 bg-primary hover:bg-primary/90 text-white rounded-lg font-semibold shadow-button transition-all duration-250"
            >
              Start Contributing
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}