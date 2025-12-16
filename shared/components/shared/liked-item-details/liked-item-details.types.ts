export interface LikedItemProps {
  id: number;
  imageUrl: string;
  name: string;
  address: string;
  price: number;

  details?: string;
  // quantity: number;
  // disabled?: boolean;
  className?: string;

  disabled?: boolean;
}
