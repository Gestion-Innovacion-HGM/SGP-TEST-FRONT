import { IDocuments } from './documents';

export interface ITabsLayout {
  approvedDocuments: IDocuments[];
  pendingDocuments: IDocuments[];
  rejectedDocuments: IDocuments[];
  reviewedDocuments: IDocuments[];
  user: {
    userDocumentId: string;
    userId: string;
    userEmail: string;
  };
}
