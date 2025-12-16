import { cn } from '@/shared/lib/utils';
// import { Facility } from '@prisma/client';

interface Props {
  name: string;
  address: string;
  // details: string;
  // description: string;
  // facilities: Facility[];
  nameClassName?: string;
  addressClassName?: string;
  className?: string;
}

export const LikedItemInfo: React.FC<Props> = ({ name, address, nameClassName, addressClassName, className }) => {

  return (
    <div className='w-full'>
      <div className={cn('flex items-center justify-between', className)}>
        <h2 className={cn("text-lg font-bold flex-1 leading-6", nameClassName)}>{name}</h2>
      </div>
      <p className={cn("text-sm text-gray-400 mt-1 w-[90%]", addressClassName)}>{address}</p>
    </div>
  );
};
