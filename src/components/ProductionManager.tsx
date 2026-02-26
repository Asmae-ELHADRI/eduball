import React, { useState } from 'react';
import { Production } from '../types';

interface Props {
    productions: Production[];
    onAdd: (content: string, author: string) => void;
    onDelete: (id: string) => void;
}

export const ProductionManager: React.FC<Props> = ({ productions, onAdd, onDelete }) => {
    const [content, setContent] = useState('');
    const [author, setAuthor] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!content.trim() || !author.trim()) return;
        onAdd(content, author);
        setContent('');
        setAuthor('');
    };

    return (
        <div className="grid">
            <div className="card glass animate-fade-in shadow-lg">
                <h2 className="text-xl font-bold mb-4">Ajouter une production</h2>
                <form onSubmit={handleSubmit} className="grid">
                    <div>
                        <label className="block text-sm font-medium text-muted mb-1">Contenu</label>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg p-3 text-text focus:ring-2 focus:ring-primary outline-none transition-all"
                            rows={3}
                            placeholder="Saisissez le texte de la production..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-muted mb-1">Auteur</label>
                        <input
                            type="text"
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg p-3 text-text focus:ring-2 focus:ring-primary outline-none transition-all"
                            placeholder="Nom de l'auteur"
                        />
                    </div>
                    <button type="submit" className="btn-primary w-full py-3 mt-2">
                        Ajouter à la liste
                    </button>
                </form>
            </div>

            <div className="card glass animate-fade-in delay-100 shadow-lg">
                <h2 className="text-xl font-bold mb-4">Productions ({productions.length})</h2>
                <div className="grid gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {productions.length === 0 ? (
                        <p className="text-muted text-center py-8">Aucune production ajoutée pour le moment.</p>
                    ) : (
                        productions.map((p) => (
                            <div key={p.id} className="p-4 bg-background/50 border border-border rounded-lg flex justify-between items-start group">
                                <div>
                                    <p className="text-text mb-1">{p.content}</p>
                                    <p className="text-xs text-muted">Par {p.author} • {new Date(p.createdAt).toLocaleDateString()}</p>
                                </div>
                                <button
                                    onClick={() => onDelete(p.id)}
                                    className="text-secondary hover:bg-secondary/10 p-2 rounded-md transition-colors opacity-0 group-hover:opacity-100"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg>
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};
