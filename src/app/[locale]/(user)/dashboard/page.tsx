import { Suspense } from 'react';

import { getTranslations } from 'next-intl/server';

import DataConsentModal from '@/components/ui/data-consent-modal';
import TableSkeleton from '@/components/ui/table-skeleton';

import { getUserDocuments } from './api';
import TabsLayout from './components/tabs-layout';
import { IDocuments } from './interfaces/documents';
import { getUserSession } from '@/utils/user-session';

export default async function Page() {
  const session = await getUserSession();
  const documents: IDocuments[] = await getUserDocuments();

  const t = await getTranslations('Dashboard.documents');

  const approvedDocuments = documents?.filter(
    (document: IDocuments) => document?.state === 'APROBADO'
  );
  const pendingDocuments = documents?.filter(
    (document: IDocuments) => document?.state === 'PENDIENTE'
  );
  const rejectedDocuments = documents?.filter(
    (document: IDocuments) => document?.state === 'RECHAZADO'
  );

  return (
    <>
      <DataConsentModal />
      <div className="flex flex-col gap-10">
        <h2 className="text-3xl font-bold">{t('title')}</h2>
        <Suspense fallback={<TableSkeleton />}>
          <TabsLayout
            approvedDocuments={approvedDocuments}
            pendingDocuments={pendingDocuments}
            rejectedDocuments={rejectedDocuments}
            userId={session?.sub ?? ""}
          />
        </Suspense>
      </div>
    </>
  );
}
