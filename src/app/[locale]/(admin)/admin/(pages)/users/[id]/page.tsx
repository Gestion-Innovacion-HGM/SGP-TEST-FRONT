import { Suspense } from 'react';

import { getTranslations } from 'next-intl/server';

import TableSkeleton from '@/components/ui/table-skeleton';
import { getUserProfile } from '@/utils/user-session';

import { getUserDocuments } from './api';
import TabsLayout from './components/tabs-layout';
import { IDocuments } from './interfaces/documents';
import { email } from 'valibot';

export default async function Page({ params }: { params: { id: string } }) {
  const userProfile = await getUserProfile(params?.id);

  const documents: IDocuments[] = await getUserDocuments(params?.id);

  const t = await getTranslations('Admin.UsersPage.documents');

  const approvedDocuments = documents?.filter(
    (document: IDocuments) => document?.state === 'APROBADO'
  );
  const pendingDocuments = documents?.filter(
    (document: IDocuments) => document?.state === 'PENDIENTE'
  );
  const rejectedDocuments = documents?.filter(
    (document: IDocuments) => document?.state === 'RECHAZADO'
  );
  const reviewedDocuments = documents?.filter(
    (document: IDocuments) => document?.state === 'REVISADO'
  );

  return (
    <Suspense fallback={<TableSkeleton />}>
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-semibold">
            {userProfile?.items[0].firstName +
              ' ' +
              userProfile?.items[0].surname}
          </h3>
          <h2 className="text-3xl font-bold">{t('title')}</h2>
        </div>
        <TabsLayout
          approvedDocuments={approvedDocuments}
          pendingDocuments={pendingDocuments}
          rejectedDocuments={rejectedDocuments}
          reviewedDocuments={reviewedDocuments}
          user={{
            userDocumentId: userProfile?.items[0]?.idDocument?.number,
            userId: params?.id,
            userEmail: userProfile?.items[0].email,
          }}
        />
      </div>
    </Suspense>
  );
}
