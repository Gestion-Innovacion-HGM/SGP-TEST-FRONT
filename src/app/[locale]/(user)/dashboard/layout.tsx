import { auth } from '@/auth';
import NavBar from '@/components/ui/nav-bar';

import UserSidebar from '../components/user-sidebar';

export default async function layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <main className="flex">
      <UserSidebar />
      <div className="flex flex-col w-full">
        <NavBar session={session} />
        <section className="p-10 sm:px-20 flex flex-col gap-10">
          {children}
        </section>
      </div>
    </main>
  );
}
