import { createContext, useContext, useState, useEffect, useMemo, useCallback, type ReactNode } from 'react';
import type { Contraction, Severity } from '../types';
import { storage } from '../utils/storage';
import { generateId } from '../utils/helpers';

interface ContractionsContextType {
  contractions: Contraction[];
  addContraction: (startTime: number, endTime: number, severity: Severity) => void;
  deleteContraction: (id: string) => void;
  clearAll: () => void;
}

const ContractionsContext = createContext<ContractionsContextType | null>(null);

export function ContractionsProvider({ children }: { children: ReactNode }) {
  const [contractions, setContractions] = useState<Contraction[]>(() =>
    storage.getContractions()
  );

  useEffect(() => {
    storage.saveContractions(contractions);
  }, [contractions]);

  const addContraction = useCallback((startTime: number, endTime: number, severity: Severity) => {
    const durationMs = endTime - startTime;

    // Validate duration is positive
    if (durationMs <= 0) {
      console.error('Invalid contraction: duration must be positive');
      return;
    }

    setContractions(prev => {
      // Calculate interval from previous contraction (start to start)
      const sorted = [...prev].sort((a, b) => b.startTime - a.startTime);
      const previous = sorted[0];

      // Only set interval if previous exists and interval is positive
      let intervalMs: number | null = null;
      if (previous && startTime > previous.startTime) {
        intervalMs = startTime - previous.startTime;
      }

      const newContraction: Contraction = {
        id: generateId(),
        startTime,
        endTime,
        severity,
        durationMs,
        intervalMs,
      };

      return [newContraction, ...prev];
    });
  }, []);

  const deleteContraction = useCallback((id: string) => {
    setContractions(prev => prev.filter(c => c.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setContractions([]);
  }, []);

  const value = useMemo(() => ({
    contractions,
    addContraction,
    deleteContraction,
    clearAll
  }), [contractions, addContraction, deleteContraction, clearAll]);

  return (
    <ContractionsContext.Provider value={value}>
      {children}
    </ContractionsContext.Provider>
  );
}

export function useContractions() {
  const context = useContext(ContractionsContext);
  if (!context) {
    throw new Error('useContractions must be used within ContractionsProvider');
  }
  return context;
}
