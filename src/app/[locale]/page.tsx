import { redirect } from 'next/navigation';

import { getUserSession } from '@/utils/user-session';

export default async function page() {
  const session = await getUserSession();

  if (session) {
    if (
      session?.roles.some((role) =>
        ['SUPERUSUARIO', 'MODERADOR', 'COORDINADOR'].includes(role)
      )
    ) {
      return redirect('/admin');
    } else {
      return redirect('/dashboard');
    }
  }

  return redirect('/login');
}
