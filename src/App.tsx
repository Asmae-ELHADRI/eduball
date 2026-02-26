import React, { useState } from 'react';
import { useEduBall } from './hooks/useEduBall';
import { ProductionManager } from './components/ProductionManager';
import { DrawSystem } from './components/DrawSystem';
import { StatsDashboard } from './components/StatsDashboard';

const App: React.FC = () => {
  const {
    state,
    addProduction,
    deleteProduction,
    toggleAnonymousMode,
    drawProduction,
    resetDraws,
    voteCurrent,
    stats,
  } = useEduBall();

  const [activeTab, setActiveTab] = useState<'draw' | 'manage'>('draw');

  const currentDraw = state.productions.find(p => p.id === state.currentDrawnId) || null;
  const canDraw = state.productions.some(p => !p.isDrawn);

  return (
    <div className="container min-h-screen">
      <header className="flex flex-col md:flex-row justify-between items-center mb-12 animate-fade-in">
        <div className="flex items-center gap-3 mb-6 md:mb-0">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg transform rotate-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" /><path d="M12 2l0 4" /><path d="M12 18l0 4" /><path d="M4.93 4.93l2.83 2.83" /><path d="M16.24 16.24l2.83 2.83" /><path d="M2 12l4 0" /><path d="M18 12l4 0" /><path d="M4.93 19.07l2.83 -2.83" /><path d="M16.24 7.76l2.83 -2.83" /></svg>
          </div>
          <div>
            <h1 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">EduBall</h1>
            <p className="text-muted text-sm font-medium">L'équité au cœur de la classe</p>
          </div>
        </div>

        <nav className="glass p-1 flex gap-1">
          <button
            onClick={() => setActiveTab('draw')}
            className={`px-6 py-2 rounded-lg transition-all ${activeTab === 'draw' ? 'bg-primary text-white shadow-md' : 'text-muted hover:text-text'}`}
          >
            Tirage
          </button>
          <button
            onClick={() => setActiveTab('manage')}
            className={`px-6 py-2 rounded-lg transition-all ${activeTab === 'manage' ? 'bg-primary text-white shadow-md' : 'text-muted hover:text-text'}`}
          >
            Gérer
          </button>
        </nav>
      </header>

      <main>
        {activeTab === 'draw' ? (
          <div className="max-w-4xl mx-auto">
            <StatsDashboard
              total={stats.total}
              drawn={stats.drawn}
              votes={stats.totalVotes}
            />

            <div className="mb-6 flex justify-end items-center gap-3">
              <span className="text-sm font-medium text-muted">Mode anonyme</span>
              <button
                onClick={toggleAnonymousMode}
                className={`relative w-12 h-6 rounded-full transition-colors ${state.anonymousMode ? 'bg-accent' : 'bg-border'}`}
              >
                <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${state.anonymousMode ? 'translate-x-6' : ''}`}></div>
              </button>
            </div>

            <DrawSystem
              currentDraw={currentDraw}
              canDraw={canDraw}
              onDraw={drawProduction}
              onReset={resetDraws}
              anonymousMode={state.anonymousMode}
              onVote={voteCurrent}
            />
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            <ProductionManager
              productions={state.productions}
              onAdd={addProduction}
              onDelete={deleteProduction}
            />
          </div>
        )}
      </main>

      <footer className="mt-24 py-8 border-t border-border/50 text-center animate-fade-in opacity-50">
        <p className="text-sm">EduBall Demo • Projet Interactive & Fair Selection</p>
      </footer>
    </div>
  );
};

export default App;
