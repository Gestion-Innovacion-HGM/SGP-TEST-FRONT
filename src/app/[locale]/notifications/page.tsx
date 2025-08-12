import { Button } from '@nextui-org/react';
import { getTranslations } from 'next-intl/server';

import NotificationsCard from '@/components/notifications/notifications-card';

export default async function Page() {
  const t = await getTranslations('Notifications');

  return (
    <div className="p-10 md:p-20">
      <div className="flex flex-col h-full w-full max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">{t('title')}</h1>
          <div className="flex gap-2 flex-wrap">
            <Button className="text-sm" variant="bordered">
              {t('markAllAsRead')}
            </Button>
            {/* {(sessionName === "admin" ||
              sessionName === "moderator" ||
              sessionName === "superuser") && (
              <SendNotificationModal title={t("sendNotification")}>
                <SendNotificationForm />
              </SendNotificationModal>
            )} */}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <NotificationsCard />
        </div>
      </div>
    </div>
  );
}
