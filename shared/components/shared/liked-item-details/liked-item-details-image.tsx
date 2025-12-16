import { cn } from '@/shared/lib/utils';

interface Props {
  src: string;
  className?: string;
}

export const LikedItemDetailsImage: React.FC<Props> = ({ src, className }) => {
  return <img className={cn('w-[100px] h-[60px]', className)} src={src} />;
};
