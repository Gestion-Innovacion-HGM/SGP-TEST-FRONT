export interface IRequisites {
  id: string;
  name: string;
  description: string;
  format: string;
  key: number;
  isActive: boolean;
}

export interface IRequisitesTable {
  requirements: IRequisites[];
  rowsPerPage: number;
  totalRequirements: number;
}

export interface IRequisitesTableTopContent {
  columns: any[];
  visibleColumns: Set<string>;
  setVisibleColumns: (selection: Set<string>) => void;
  items: IRequisites[];
  rowsPerPage: number;
}
