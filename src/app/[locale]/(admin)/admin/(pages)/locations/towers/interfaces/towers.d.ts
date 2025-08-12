export interface ITowers {
  id: string;
  name: string;
  key: number;
  isActive: boolean;
}

export interface ITowersTable {
  towers: ITowers[];
  rowsPerPage: number;
  totalTowers: number;
}

export interface ITowersTableTopContent {
  columns: any[];
  visibleColumns: Set<string>;
  setVisibleColumns: (selection: Set<string>) => void;
  items: ITowers[];
  rowsPerPage: number;
}
