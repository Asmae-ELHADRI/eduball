import React, { useState } from 'react';
import { Production } from '../types';

interface Props {
    currentDraw: Production | null;
    canDraw: boolean;
    onDraw: () => void;
    onReset: () => void;
    anonymousMode: boolean;
    onVote: () => void;
}

export const DrawSystem: React.FC<Props> = ({
    currentDraw,
    canDraw,
    onDraw,
    onReset,
    anonymousMode,
    onVote
}) => {
    const [isDrawing, setIsDrawing] = useState(false);
    const [showAuthor, setShowAuthor] = useState(false);

    const handleDraw = () => {
        setIsDrawing(true);
        setShowAuthor(false);

        // Simulate animation time
        setTimeout(() => {
            onDraw();
            setIsDrawing(false);
        }, 1500);
    };

    return (
        <div className="card glass min-h-[400px] flex flex-col items-center justify-center text-center relative overflow-hidden">
            {/* Decorative background balls */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl"></div>

            {!currentDraw ? (
                <div className="animate-fade-in z-10">
                    <div className={`w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg transform transition-transform ${isDrawing ? 'animate-bounce' : 'hover:scale-110'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Prêt pour le tirage ?</h2>
                    <p className="text-muted mb-8 max-w-md">Cliquez sur le bouton ci-dessous pour tirer au sort une production de manière équitable.</p>

                    <div className="flex gap-4 justify-center">
                        <button
                            onClick={handleDraw}
                            disabled={!canDraw || isDrawing}
                            className={`btn-primary px-8 py-3 text-lg ${(!canDraw || isDrawing) ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            {isDrawing ? 'Tirage en cours...' : 'Tirer au sort'}
                        </button>
                        <button onClick={onReset} className="btn-ghost">Réinitialiser les tirages</button>
                    </div>
                    {!canDraw && !isDrawing && <p className="text-secondary mt-4 text-sm">Toutes les productions ont été tirées !</p>}
                </div>
            ) : (
                <div className="animate-fade-in z-10 w-full px-4">
                    <div className="inline-block px-3 py-1 bg-accent/20 text-accent rounded-full text-xs font-bold mb-4 uppercase tracking-wider">Tirage actuel</div>
                    <div className="production-card bg-background/40 backdrop-blur-md border border-white/10 rounded-2xl p-8 mb-8 shadow-2xl transform transition-all hover:scale-[1.02]">
                        <p className="text-2xl md:text-3xl font-medium leading-relaxed italic">"{currentDraw.content}"</p>
                    </div>

                    <div className="flex flex-wrap gap-4 justify-center mb-6">
                        <button onClick={onVote} className="btn-primary flex items-center gap-2 px-6">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z" /></svg>
                            Voter (+{currentDraw.votes})
                        </button>

                        {!anonymousMode && (
                            <button
                                onClick={() => setShowAuthor(!showAuthor)}
                                className={`btn-ghost border border-border ${showAuthor ? 'text-accent' : ''}`}
                            >
                                {showAuthor ? `Auteur: ${currentDraw.author}` : 'Révéler l\'auteur'}
                            </button>
                        )}

                        <button onClick={handleDraw} disabled={!canDraw || isDrawing} className="btn-ghost border border-border">
                            Continuer le tirage
                        </button>
                    </div>

                    {anonymousMode && <p className="text-muted text-sm mt-4 italic">Mode anonyme activé : les auteurs sont masqués.</p>}
                </div>
            )}
        </div>
    );
};
