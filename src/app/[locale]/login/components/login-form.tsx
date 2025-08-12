'use client';

import { useState } from 'react';

import { Input, Link } from '@nextui-org/react';
import { IconEye, IconEyeClosed, IconMail } from '@tabler/icons-react';
import { useLocale } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import { authenticate } from '@/app/[locale]/login/actions';
import { ILogin } from '@/app/[locale]/login/interfaces/login';
import SubmitButton from '@/components/ui/submit-button';

export default function LoginForm({
  loadingText,
  loginBtnText,
  email,
  password,
  forgotPassword,
}: ILogin) {
  const locale = useLocale();

  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);

  return (
    <form
      action={async (formData) => {
        const { type, message } = await authenticate(formData);

        if (!type) return;

        if (type === 'success') {
          toast.success(message ?? '');
          redirect('/' + locale);
        } else if (type === 'error') {
          toast.error(message ?? '');
        }
      }}
      className="flex flex-col gap-3"
    >
      <Input
        type="email"
        name="email"
        label={email}
        endContent={<IconMail className="text-gray-500" />}
        required
      />
      <Input
        name="password"
        label={password}
        type={isVisible ? 'text' : 'password'}
        endContent={
          <button
            className="focus:outline-none"
            type="button"
            onClick={toggleVisibility}
          >
            {isVisible ? (
              <IconEye className="text-2xl text-default-500 pointer-events-none" />
            ) : (
              <IconEyeClosed className="text-2xl text-default-500 pointer-events-none" />
            )}
          </button>
        }
        required
      />
      <Link href="#" className="text-sm">
        {forgotPassword}
      </Link>
      <SubmitButton defaultText={loginBtnText} loadingText={loadingText} />
    </form>
  );
}
