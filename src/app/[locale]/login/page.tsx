import { Card, CardHeader } from '@nextui-org/react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

import LoginForm from './components/login-form';

export default function Page() {
  const t = useTranslations('Login');

  return (
    <main className="flex flex-col sm:flex-row gap-10 items-center justify-center min-h-screen p-10">
      <Card className="p-8 w-full lg:w-2/5 2xl:w-1/5 flex flex-col gap-5">
        <CardHeader className="p-0 flex justify-center">
          <h2 className="text-3xl font-semibold">{t('login')}</h2>
        </CardHeader>
        <LoginForm
          loginBtnText={t('login')}
          email={t('email')}
          password={t('password')}
          forgotPassword={t('forgot')}
          loadingText={t('loading')}
        />
      </Card>
      <div>
        <Image src="/LogoHGM.jpg" alt="Logo" width={500} height={500} />
      </div>
    </main>
  );
}
