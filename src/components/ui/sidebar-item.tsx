import { Tooltip } from '@nextui-org/react';
import Link from 'next/link';

interface Props {
  title: string;
  icon: React.ReactNode;
  isActive?: boolean;
  href?: string;
  collapsed?: boolean;
  setCollapsed: () => void;
}

export const SidebarItem = ({
  icon,
  title,
  isActive,
  href = '',
  collapsed,
  setCollapsed,
}: Props) => {
  const handleClick = () => {
    if (window.innerWidth < 768) {
      setCollapsed();
    }
  };

  return (
    <Tooltip content={title} placement="right">
      <Link
        href={href}
        className={`${!collapsed && 'h-9 w-9 md:h-8 md:w-8'} ${
          isActive ? 'bg-foreground-200 dark:bg-white text-black' : ''
        } w-full flex gap-5 items-center justify-start md:justify-center max-md:px-5 rounded-md`}
        prefetch={false}
        onClick={handleClick}
      >
        {icon}
        <span className="sr-only">{title}</span>
        {collapsed && <span className="md:hidden">{title}</span>}
      </Link>
    </Tooltip>
  );
};
