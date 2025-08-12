import { Dispatch, SetStateAction } from 'react';

import { Selection } from '@nextui-org/react';

import { IGroups } from '../../groups/interfaces/groups';
import { IHirings } from '../../hirings/interfaces/hirings';
import { IServices } from '../../services/interfaces/services';

interface IUserTable {
  users: IUsers[];
  totalUsers: number;
  rowsPerPage: number;
  hirings: IHirings[];
  groups: IGroups[];
  departments: string[];
  municipalities: string[];
}

interface IUsers {
  id: string;
  key: string;
  firstName: string;
  secondName?: string;
  surname: string;
  secondSurname?: string;
  email: string;
  birthdate: string;
  address: IAddress;
  sex: IUserSex;
  idDocument: IIdDocument;
  militaryCard?: IMilitaryCard;
  roles: IUserRole[];
  isActive: boolean;
}

export enum IUserRole {
  SUPERUSUARIO = 'SUPERUSUARIO',
  MODERADOR = 'MODERADOR',
  COORDINADOR = 'COORDINADOR',
  COLABORADOR = 'COLABORADOR',
}

export enum IUserSex {
  HOMBRE = 'Hombre',
  MUJER = 'Mujer',
  INDETERMINADO_INTERSEXUAL = 'Indeterminado o intersexual',
}

export enum IUserDocumentType {
  CC = 'CC',
  CE = 'CE',
  PA = 'PA',
}

interface IIdDocument {
  type: IUserDocumentType;
  number: string;
}

interface IMilitaryCard {
  class: string;
  number: string;
  district: string;
}

export interface IUsersTableTopContent {
  columns: any[];
  visibleColumns: Set<string>;
  setVisibleColumns: (selection: Set<string>) => void;
  items: IUsers[];
  rowsPerPage: number;
  hirings: IHirings[];
  groups: IGroups[];
  departments: string[];
  municipalities: string[];
}

export interface IUsersForm {
  hirings?: IHirings[];
  groups?: IGroups[];
  departments: any[];
  municipalities: any[];
}

export interface IUserInfoBlock {
  profiles?: any[];
  hirings?: IHirings[];
  groups?: IGroups[];
  services?: IServices[];
  servicesValues?: string[];
  setServicesValues?: Dispatch<SetStateAction<any[]>>;
  setRolesValues: (key: Selection) => void;
  hiringValue?: string[];
  setHiringValue?: Dispatch<SetStateAction<any[]>>;
  groupValue?: string;
  setGroupValue?: Dispatch<SetStateAction<any>>;
  profileValue?: string[];
  setProfileValue?: Dispatch<SetStateAction<any[]>>;
  rolesValues?: Selection;
}

export interface IUserUbicationBlock {
  departments: string[];
  municipalities: string[];
  onChangeDepartment: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export interface IAddress {
  state: string;
  municipality: string;
  neighborhood: string;
  typeOfRoad: string;
  firstAddressField: string;
  secondAddressField: string;
  thirdAddressField: string;
  propertyType: string;
  namePropertyType: string;
  blockOrInteriorName: string;
  blockOrInterior: string;
  observation: string;
}
