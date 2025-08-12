import { IDocuments } from './documents';

export interface ITabsLayout {
  approvedDocuments: IDocuments[];
  pendingDocuments: IDocuments[];
  rejectedDocuments: IDocuments[];
  userId: string;
}
