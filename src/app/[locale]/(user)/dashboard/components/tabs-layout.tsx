'use client';

import { Tab, Tabs } from '@nextui-org/react';
import { useTranslations } from 'next-intl';

import { ITabsLayout } from '../interfaces/tabs';
import DocumentsList from './documents-list';

export default function TabsLayout({
  approvedDocuments,
  pendingDocuments,
  rejectedDocuments,
  userId
}: ITabsLayout) {
  const t = useTranslations('Dashboard.documents.tabs');

  return (
    <Tabs color="primary">
      <Tab key="pending" title={t('pendings')}>
        <DocumentsList
          selectedTab="pending"
          documents={pendingDocuments ?? []}
          userId={userId}
        />
      </Tab>
      <Tab key="approved" title={t('approved')}>
        <DocumentsList
          selectedTab="approved"
          documents={approvedDocuments ?? []}
          userId={userId}
        />
      </Tab>
      <Tab key="rejected" title={t('rejected')}>
        <DocumentsList
          selectedTab="rejected"
          documents={rejectedDocuments ?? []}
          userId={userId}
        />
      </Tab>
    </Tabs>
  );
}
