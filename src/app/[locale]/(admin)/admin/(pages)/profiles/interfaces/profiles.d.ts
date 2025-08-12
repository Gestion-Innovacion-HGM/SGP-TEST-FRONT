import { IRequisites } from '../../requisites/interfaces/requisites';

export interface IProfiles {
  id: string;
  name: string;
  key: number;
  requisites: IRequisites[];
  isActive: boolean;
}

export interface IProfilesTable {
  profiles: IProfiles[];
  requisites: IRequisites[];
  rowsPerPage: number;
  totalProfiles: number;
}

export interface IProfilesTableTopContent {
  columns: any[];
  visibleColumns: Set<string>;
  setVisibleColumns: (selection: Set<string>) => void;
  items: IProfiles[];
  rowsPerPage: number;
  requisites: IRequisites[];
}
