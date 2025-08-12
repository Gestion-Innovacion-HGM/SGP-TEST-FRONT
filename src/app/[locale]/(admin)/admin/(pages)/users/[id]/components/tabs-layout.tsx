'use client';

import { Tab, Tabs } from '@nextui-org/react';
import { useTranslations } from 'next-intl';

import { ITabsLayout } from '../interfaces/tabs';
import DocumentsList from './documents-list';

export default function TabsLayout({
  approvedDocuments,
  pendingDocuments,
  rejectedDocuments,
  reviewedDocuments,
  user,
}: ITabsLayout) {
  const t = useTranslations('Admin.UsersPage.documents.tabs');

  return (
    <Tabs color="primary">
      <Tab key="pending" title={t('pendings')}>
        <DocumentsList
          selectedTab="pending"
          documents={pendingDocuments ?? []}
          user={user}
        />
      </Tab>
      <Tab key="approved" title={t('approved')}>
        <DocumentsList
          selectedTab="approved"
          documents={approvedDocuments ?? []}
          user={user}
        />
      </Tab>
      <Tab key="rejected" title={t('rejected')}>
        <DocumentsList
          selectedTab="rejected"
          documents={rejectedDocuments ?? []}
          user={user}
        />
      </Tab>
      <Tab key="reviewed" title={t('reviewed')}>
        <DocumentsList
          selectedTab="reviewed"
          documents={reviewedDocuments ?? []}
          user={user}
        />
      </Tab>
    </Tabs>
  );
}
