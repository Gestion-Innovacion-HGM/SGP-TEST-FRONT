import { IGroups } from '../../groups/interfaces/groups';
import { IFloors } from '../../locations/floors/interfaces/floors';
import { ITowers } from '../../locations/towers/interfaces/towers';
import { IProfiles } from '../../profiles/interfaces/profiles';
import { IRequisites } from '../../requisites/interfaces/requisites';

export enum Category {
  CARE = 'ASISTENCIAL',
  ADMINISTRATIVE = 'ADMINISTRATIVA',
}

export interface IServices {
  id: string;
  name: string;
  key: number;
  category: Category;
  code: number;
  costCenter: string;
  qualificationDistinctiveNumber: string;
  group: IGroups;
  profiles: IProfiles[];
  locations: {
    tower: string;
    floor: string;
  }[];
  requisites: IRequisites[];
  isActive: boolean;
}

export interface IServicesTable {
  services: IServices[];
  rowsPerPage: number;
  totalServices: number;
  groups: IGroups[];
  requisites: IRequisites[];
  profiles: IProfiles[];
  towers: ITowers[];
  floors: IFloors[];
}

export interface IServicesTableTopContent {
  columns: any[];
  visibleColumns: Set<string>;
  setVisibleColumns: (selection: Set<string>) => void;
  items: any[];
  rowsPerPage: number;
  groups: IGroups[];
  profiles: IProfiles[];
  requisites: IRequisites[];
  towers: ITowers[];
  floors: IFloors[];
}

export interface IServicesLocations {
  towers: string[];
  floors: string[];
  towerValue: string[];
  floorValue: string[];
  locations: {
    tower: string;
    floor: string;
  }[];
  setLocations: Dispatch<SetStateAction<Location[]>>;
  setTowerValue: Dispatch<SetStateAction<string[]>>;
  setFloorValue: Dispatch<SetStateAction<string[]>>;
  towerLabel: string;
  floorLabel: string;
  addBtn: string;
  removeBtn: string;
}
