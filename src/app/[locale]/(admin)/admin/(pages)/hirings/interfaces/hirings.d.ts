import { IRequisites } from '../../requisites/interfaces/requisites';

export interface IHirings {
  id: string;
  type: string;
  key: number;
  requisites: IRequisites[];
  isActive: boolean;
}

export interface IHiringsTable {
  hirings: IHirings[];
  requisites: IRequisites[];
  rowsPerPage: number;
  totalHirings: number;
}

export interface IHiringsTableTopContent {
  columns: any[];
  visibleColumns: Set<string>;
  setVisibleColumns: (selection: Set<string>) => void;
  items: IHirings[];
  rowsPerPage: number;
  requisites: IRequisites[];
}
