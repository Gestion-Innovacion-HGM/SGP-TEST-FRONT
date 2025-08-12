export interface IFloors {
  id: string;
  name: string;
  key: number;
  isActive: boolean;
}

export interface IFloorsTable {
  floors: IFloors[];
  rowsPerPage: number;
  totalFloors: number;
}

export interface IFloorsTableTopContent {
  columns: any[];
  visibleColumns: Set<string>;
  setVisibleColumns: (selection: Set<string>) => void;
  items: IFloors[];
  rowsPerPage: number;
}
