'use client'
import { cn } from '@/shared/lib/utils';
import React from 'react';
import { Container } from './container';
import Image from 'next/image';
import Link from 'next/link';
import { SearchInput } from './search-input';
import { LikedButton } from './liked-button';
import { ProfileButton } from './profile-button';
import { AuthModal } from './modals';
import { useRouter, useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';

interface Props {
  hasSearch?: boolean;
  hasLiked?: boolean;
  className?: string;
}

export const Header: React.FC<Props> = ({ hasSearch = true, hasLiked = true, className }) => {
  const [openAuthModal, setOpenAuthModal] = React.useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  React.useEffect(() => {
    if (searchParams.has('verified')) {
      setTimeout(() => {
        router.replace('/');
        toast.success('Почта успешно подтверждена!', {
          icon: '✅',
          duration: 3000,
        });
      }, 1000)
    }
  }, []);

  return (
    <header className={cn('border-b', className)}>
      <Container className='flex items-center justify-between py-8'>

        {/* Левая часть */}
        <Link href="/">
          <div className='flex items-center gap-4'>
            <Image src={"/logo.png"} alt="Logo" width={35} height={35}></Image>
            <div>
              <h1 className='text-2xl font-black'>DealHome</h1>
              <p className='text-sm text-gray-400 leading-3'>Любая недвижимость</p>
            </div>
          </div>
        </Link>

        {/* Средняя часть */}
        {hasSearch &&
          <div className='mx-10 flex-1'>
            <SearchInput />
          </div>
        }

        {/* Правая часть */}
        <div className='flex items-center gap-3'>

          <AuthModal open={openAuthModal} onClose={() => setOpenAuthModal(false)} />

          <ProfileButton onClickSignIn={() => setOpenAuthModal(true)} />

          {hasLiked && <LikedButton />}

        </div>
      </Container>
    </header>
  );
};
