import { cn } from '@/shared/lib/utils';
import React from 'react';

interface Props {
  className?: string;
}

export const CheckoutItemSkeleton: React.FC<Props> = ({ className }) => {
  return (
    <div className={cn('flex items-center justify-between', className)}>
      <div className="flex items-center gap-5">
        <div className="w-[215px] h-[140px] bg-gray-200 rounded-xl animate-pulse" />
        <div className='flex flex-col gap-3'>


          <h2 className="w-80 h-8 bg-gray-200 rounded animate-pulse" />
          <p className="w-[80%] h-5 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
      {/* <div className="h-5 w-10 bg-gray-200 rounded animate-pulse" /> */}
      <div className="flex items-center">
        <div className="h-7 w-[133px] bg-gray-200 rounded animate-pulse mr-[70px]" />
        <div className='h-6 w-6 bg-gray-200 rounded' />
      </div>

    </div>
  );
};
