export interface IAttachments {
  filename: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface IDocuments {
  name: string;
  state: string;
  format: string;
  description: string;
  attachments: IAttachments[];
  hasExpiration: boolean;
  expirationDate: string;
  createdAt: string;
  updatedAt: string;
  rejectionMessage?: string;
}

export interface IDocumentsList {
  documents: IDocuments[];
  selectedTab: string;
  userId: string;
}
