import { useState, useEffect, useCallback } from 'react';
import { AppState, Production } from '../types';
import { storage } from './storage';

export const useEduBall = () => {
    const [state, setState] = useState<AppState>(storage.loadState());

    useEffect(() => {
        storage.saveState(state);
    }, [state]);

    const addProduction = useCallback((content: string, author: string) => {
        const newProduction: Production = {
            id: crypto.randomUUID(),
            content,
            author,
            createdAt: Date.now(),
            votes: 0,
            isDrawn: false,
        };
        setState(prev => ({
            ...prev,
            productions: [...prev.productions, newProduction]
        }));
    }, []);

    const deleteProduction = useCallback((id: string) => {
        setState(prev => ({
            ...prev,
            productions: prev.productions.filter(p => p.id !== id),
            currentDrawnId: prev.currentDrawnId === id ? null : prev.currentDrawnId
        }));
    }, []);

    const toggleAnonymousMode = useCallback(() => {
        setState(prev => ({ ...prev, anonymousMode: !prev.anonymousMode }));
    }, []);

    const drawProduction = useCallback(() => {
        const available = state.productions.filter(p => !p.isDrawn);
        if (available.length === 0) return null;

        const randomIndex = Math.floor(Math.random() * available.length);
        const selected = available[randomIndex];

        setState(prev => ({
            ...prev,
            currentDrawnId: selected.id,
            productions: prev.productions.map(p =>
                p.id === selected.id ? { ...p, isDrawn: true } : p
            )
        }));

        return selected;
    }, [state.productions]);

    const resetDraws = useCallback(() => {
        setState(prev => ({
            ...prev,
            currentDrawnId: null,
            productions: prev.productions.map(p => ({ ...p, isDrawn: false }))
        }));
    }, []);

    const voteCurrent = useCallback(() => {
        if (!state.currentDrawnId) return;
        setState(prev => ({
            ...prev,
            productions: prev.productions.map(p =>
                p.id === prev.currentDrawnId ? { ...p, votes: p.votes + 1 } : p
            )
        }));
    }, [state.currentDrawnId]);

    const stats = {
        total: state.productions.length,
        drawn: state.productions.filter(p => p.isDrawn).length,
        totalVotes: state.productions.reduce((acc, p) => acc + p.votes, 0)
    };

    return {
        state,
        addProduction,
        deleteProduction,
        toggleAnonymousMode,
        drawProduction,
        resetDraws,
        voteCurrent,
        stats
    };
};
