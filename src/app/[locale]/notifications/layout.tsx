import { Session } from 'next-auth';

import { auth } from '@/auth';
import NavBar from '@/components/ui/nav-bar';

export default async function layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session: Session | null = await auth();

  return (
    <main>
      <NavBar session={session} />
      {children}
    </main>
  );
}
