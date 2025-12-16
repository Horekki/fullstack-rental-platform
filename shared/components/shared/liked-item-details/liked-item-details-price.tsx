import { cn } from '@/shared/lib/utils';

interface Props {
  value: number;
  className?: string;
}

export const LikedItemDetailsPrice: React.FC<Props> = ({ value, className }) => {
  return <h2 className={cn('font-bold', className)}>от {value} BYN</h2>;
};
