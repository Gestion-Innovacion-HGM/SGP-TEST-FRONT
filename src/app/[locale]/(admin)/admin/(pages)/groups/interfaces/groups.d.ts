export interface IGroups {
  id: string;
  name: string;
  key: number;
  isActive: boolean;
}

export interface IGroupsTable {
  groups: IGroups[];
  rowsPerPage: number;
  totalGroups: number;
}

export interface IGroupsTableTopContent {
  columns: any[];
  visibleColumns: Set<string>;
  setVisibleColumns: (selection: Set<string>) => void;
  items: IGroups[];
  rowsPerPage: number;
}
