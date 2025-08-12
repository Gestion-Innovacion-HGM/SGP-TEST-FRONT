import { Skeleton } from '@nextui-org/react';

export default function TableSkeleton() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between space-x-2">
        <Skeleton className="w-96 h-10 rounded-xl" />
        <div className="flex space-x-2">
          <Skeleton className="w-24 h-10 rounded-xl" />
          <Skeleton className="w-24 h-10 rounded-xl" />
        </div>
      </div>
      <div className="flex justify-between items-center">
        <Skeleton className="w-32 h-4 rounded-xl" />
        <Skeleton className="w-32 h-4 rounded-xl" />
      </div>
      <div className="border rounded-xl border-default p-5">
        <div className="flex items-center justify-between p-2">
          <Skeleton className="w-16 h-4 rounded-xl" />
          <Skeleton className="w-16 h-4 rounded-xl" />
          <Skeleton className="w-16 h-4 rounded-xl" />
        </div>
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="flex justify-between p-2">
              <Skeleton className="w-48 h-4 rounded-xl" />
              <Skeleton className="w-48 h-4 rounded-xl" />
              <Skeleton className="w-48 h-4 rounded-xl" />
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-between">
        <Skeleton className="w-8 h-8 rounded-xl" />
        <div className="flex space-x-2">
          <Skeleton className="w-16 h-8 rounded-xl" />
          <Skeleton className="w-16 h-8 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
