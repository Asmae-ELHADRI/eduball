import React from 'react';

interface Props {
    total: number;
    drawn: number;
    votes: number;
}

export const StatsDashboard: React.FC<Props> = ({ total, drawn, votes }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mt-2">
            <div className="card glass animate-fade-in shadow-md">
                <p className="text-muted text-sm font-medium uppercase tracking-wider mb-1">Total Productions</p>
                <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold text-primary">{total}</span>
                    <span className="text-muted text-xs mb-2">unités</span>
                </div>
            </div>

            <div className="card glass animate-fade-in delay-75 shadow-md">
                <p className="text-muted text-sm font-medium uppercase tracking-wider mb-1">Déjà tirées</p>
                <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold text-secondary">{drawn}</span>
                    <span className="text-muted text-xs mb-2">sur {total}</span>
                </div>
                <div className="w-full bg-background/50 h-1.5 rounded-full mt-4 overflow-hidden">
                    <div
                        className="h-full bg-secondary transition-all duration-1000"
                        style={{ width: `${total ? (drawn / total) * 100 : 0}%` }}
                    ></div>
                </div>
            </div>

            <div className="card glass animate-fade-in delay-150 shadow-md">
                <p className="text-muted text-sm font-medium uppercase tracking-wider mb-1">Total Votes</p>
                <div className="flex items-end gap-2">
                    <span className="text-4xl font-bold text-accent">{votes}</span>
                    <span className="text-muted text-xs mb-2">interactions</span>
                </div>
            </div>
        </div>
    );
};
