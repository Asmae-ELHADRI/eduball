export interface Production {
  id: string;
  content: string;
  author: string;
  createdAt: number;
  votes: number;
  isDrawn: boolean;
}

export interface AppStats {
  totalProductions: number;
  totalDrawn: number;
  totalVotes: number;
}

export interface AppState {
  productions: Production[];
  anonymousMode: boolean;
  currentDrawnId: string | null;
}
