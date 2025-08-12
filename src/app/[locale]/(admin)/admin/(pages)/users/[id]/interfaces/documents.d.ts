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
}

export interface IDocumentsList {
  documents: IDocuments[];
  user: {
    userDocumentId: string;
    userId: string;
    userEmail: string;
  };
  selectedTab: string;
}

export interface IDocumentAttachment {
  t: any;
  attachments: { filename: string; status: string }[];
  handleAttachmentStatus: (
    userDocumentId: string,
    filename: string,
    status: string
  ) => Promise<any>;
  user: { userDocumentId: string };
}
